import {
    state,
    MAX_ALUMNOS,
    MAX_INSCRIPCIONES,
    COMISIONES_LABEL
} from "./state.js";

const elStatAlumnos = document.getElementById("statAlumnos");
const elStatInscripciones = document.getElementById("statInscripciones");
const elStatAlumnosCard = document.getElementById("statAlumnosCard");
const elStatInscripcionesCard = document.getElementById("statInscripcionesCard");
const elInspectorList = document.getElementById("inspectorList");
const elToastContainer = document.getElementById("toastContainer");
const elInput = document.getElementById("terminalInput");

export function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = "toast" + (type === "info" ? " info" : "");
    toast.textContent = message;
    elToastContainer.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transition = "opacity 0.25s ease";
        setTimeout(() => toast.remove(), 260);
    }, 3000);
}

function pulseStat(cardEl) {
    cardEl.classList.remove("pulse");
    void cardEl.offsetWidth; // Reflow para reiniciar animación
    cardEl.classList.add("pulse");
}

export function pulseAlumnosStat() {
    pulseStat(elStatAlumnosCard);
}

export function pulseInscripcionesStat() {
    pulseStat(elStatInscripcionesCard);
}

function escapeHtml(str) {
    return String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

export function renderInspector() {
    // Actualizar contadores
    elStatAlumnos.innerHTML = `${state.alumnos.length} <span>/ ${MAX_ALUMNOS}</span>`;
    elStatInscripciones.innerHTML = `${state.inscripciones.length} <span>/ ${MAX_INSCRIPCIONES}</span>`;

    elInspectorList.innerHTML = "";

    if (state.activeTab === "alumnos") {
        if (state.alumnos.length === 0) {
            elInspectorList.innerHTML = `
        <div class="empty-state">
          <strong>alumnos[] está vacío</strong>
          Cargá un alumno desde la terminal (opción 1) o usá el botón <em>"Cargar datos de prueba"</em>.
        </div>`;
            return;
        }

        state.alumnos.forEach((al, idx) => {
            const card = document.createElement("div");
            const isNew = state.lastHighlighted.type === "alumnos" && state.lastHighlighted.index === idx;
            card.className = "record-card" + (isNew ? " highlight" : "");
            card.innerHTML = `
        <div class="record-header">
          <div class="record-title">${escapeHtml(al.Nombre)} ${escapeHtml(al.Apellido)}</div>
          <span class="record-index">alumnos[${idx}]</span>
        </div>
        <div class="dni-row">
          <span class="dni-text">DNI: ${escapeHtml(al.DNI)}</span>
          <button class="btn-mini" type="button" data-dni="${escapeHtml(al.DNI)}">Usar DNI</button>
        </div>
        <div class="record-meta">
          <div>Nac.: <span>${escapeHtml(al.FechaNacimiento || "-")}</span></div>
          <div>Tel.: <span>${escapeHtml(al.Telefono || "-")}</span></div>
          <div class="record-meta-full">Email: <span>${escapeHtml(al.CorreoElectronico || "-")}</span></div>
        </div>
      `;
            elInspectorList.appendChild(card);
        });

        // Botón rápido para copiar el DNI directo al input de la terminal
        elInspectorList.querySelectorAll("[data-dni]").forEach(btn => {
            btn.addEventListener("click", () => {
                const dni = btn.getAttribute("data-dni");
                elInput.value = dni;
                elInput.focus();
                showToast(`DNI ${dni} copiado al input de la terminal`, "info");
            });
        });
    } else if (state.activeTab === "inscripciones") {
        // Resumen de cupo por curso
        const summary = document.createElement("div");
        summary.className = "quota-summary";
        let summaryHtml = `<div class="quota-title">Resumen de inscriptos por curso</div>`;
        state.cursos.forEach(c => {
            const total = state.inscripciones.filter(i => i.CodigoCurso === c.Codigo).length;
            summaryHtml += `
        <div class="quota-row">
          <span>${escapeHtml(c.Descripcion)} (${c.Codigo})</span>
          <span class="quota-badge">${total} / 90</span>
        </div>`;
        });
        summary.innerHTML = summaryHtml;
        elInspectorList.appendChild(summary);

        if (state.inscripciones.length === 0) {
            const empty = document.createElement("div");
            empty.className = "empty-state";
            empty.innerHTML = `
        <strong>inscripciones[] está vacío</strong>
        Inscribí un alumno desde la terminal (opción 4) para ver los registros en tiempo real.`;
            elInspectorList.appendChild(empty);
            return;
        }

        state.inscripciones.forEach((ins, idx) => {
            const alumno = state.alumnos.find(a => a.DNI === ins.DNI);
            const curso = state.cursos.find(c => c.Codigo === ins.CodigoCurso);
            const nombreCompleto = alumno ? `${alumno.Nombre} ${alumno.Apellido}` : "Alumno no encontrado";
            const isNew = state.lastHighlighted.type === "inscripciones" && state.lastHighlighted.index === idx;

            const card = document.createElement("div");
            card.className = "record-card" + (isNew ? " highlight" : "");
            card.innerHTML = `
        <div class="record-header">
          <div class="record-title">${escapeHtml(nombreCompleto)}</div>
          <span class="record-index">incripciones[${idx}]</span>
        </div>
        <div class="record-meta">
          <div>DNI: <span>${escapeHtml(ins.DNI)}</span></div>
          <div>Curso: <span>${escapeHtml(ins.CodigoCurso)}</span></div>
          <div class="record-meta-full">Materia: <span>${escapeHtml(curso ? curso.Descripcion : ins.CodigoCurso)}</span></div>
          <div class="record-meta-full">Comisión: <span>${escapeHtml(COMISIONES_LABEL[ins.Comision] || ins.Comision)}</span></div>
        </div>
      `;
            elInspectorList.appendChild(card);
        });
    } else if (state.activeTab === "cursos") {
        state.cursos.forEach((c, idx) => {
            const card = document.createElement("div");
            card.className = "record-card";
            card.innerHTML = `
        <div class="record-header">
          <div class="record-title">${escapeHtml(c.Descripcion)}</div>
          <span class="course-price">${escapeHtml(c.CostoCurso)}</span>
        </div>
        <div class="record-meta">
          <div>Código: <span>${escapeHtml(c.Codigo)}</span></div>
          <div>Índice: <span>cursos[${idx}]</span></div>
          <div class="record-meta-full">Profesor: <span>${escapeHtml(c.Profesor)}</span></div>
        </div>
      `;
            elInspectorList.appendChild(card);
        });
    }

    // Resetear marca de resaltado para la próxima renderización
    state.lastHighlighted = { type: null, index: -1 };
}