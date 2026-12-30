import {
    state,
    MAX_ALUMNOS,
    MAX_INSCRIPCIONES,
    SAMPLE_ALUMNOS,
    SAMPLE_INSCRIPCIONES
} from "./state.js";
import {
    renderInspector,
    pulseAlumnosStat,
    pulseInscripcionesStat,
    showToast
} from "./inspector.js";
import {
    startProgram,
    handleCommand,
    focusInput
} from "./terminal.js";

const elForm = document.getElementById("terminalForm");
const elInput = document.getElementById("terminalInput");

function loadSampleData() {
    let addedAlumnos = 0;
    SAMPLE_ALUMNOS.forEach(sa => {
        if (state.alumnos.length < MAX_ALUMNOS && !state.alumnos.some(a => a.DNI === sa.DNI)) {
            state.alumnos.push({ ...sa });
            addedAlumnos++;
        }
    });

    let addedInsc = 0;
    SAMPLE_INSCRIPCIONES.forEach(si => {
        const exists = state.inscripciones.some(
            i => i.DNI === si.DNI && i.CodigoCurso === si.CodigoCurso && i.Comision === si.Comision
        );
        if (state.inscripciones.length < MAX_INSCRIPCIONES && !exists) {
            state.inscripciones.push({ ...si });
            addedInsc++;
        }
    });

    renderInspector();
    if (addedAlumnos > 0) pulseAlumnosStat();
    if (addedInsc > 0) pulseInscripcionesStat();

    if (addedAlumnos === 0 && addedInsc === 0) {
        showToast("Los datos de prueba ya estaban cargados en memoria.", "info");
    } else {
        showToast(`Se cargaron ${addedAlumnos} alumnos y ${addedInsc} inscripciones de prueba.`);
    }
    focusInput();
}

function resetConsole() {
    state.alumnos = [];
    state.inscripciones = [];
    state.temp = {};
    state.lastHighlighted = { type: null, index: -1 };
    renderInspector();
    startProgram();
    showToast("Memoria limpiada y consola reiniciada.", "info");
}

/* =========================================================================
   EVENT LISTENERS
   ========================================================================= */
elForm.addEventListener("submit", e => {
    e.preventDefault();
    const value = elInput.value;
    elInput.value = "";
    handleCommand(value);
});

// Permitir "cualquier tecla" en pantallas de pausa (como Console.ReadKey())
document.addEventListener("keydown", e => {
    if (state.step === "PAUSE" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (["Shift", "Control", "Alt", "Meta", "Tab"].includes(e.key)) return;
        e.preventDefault();
        elInput.value = "";
        handleCommand("");
    }
});

// Cambio de pestañas del Inspector
document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach(b => {
            b.classList.remove("active");
            b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        state.activeTab = btn.getAttribute("data-tab");
        renderInspector();
    });
});

document.getElementById("btnSeedData").addEventListener("click", loadSampleData);
document.getElementById("btnReset").addEventListener("click", resetConsole);

// Inicializar al cargar la página
window.addEventListener("DOMContentLoaded", () => {
    renderInspector();
    startProgram();
});