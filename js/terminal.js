import {
    state,
    MAX_ALUMNOS,
    MAX_INSCRIPCIONES,
    MAX_CUPO_COMISION
} from "./state.js";
import {
    renderInspector,
    pulseAlumnosStat,
    pulseInscripcionesStat
} from "./inspector.js";

const elOutput = document.getElementById("terminalOutput");
const elInput = document.getElementById("terminalInput");
const elQuickChips = document.getElementById("quickChips");
const elStatus = document.getElementById("terminalStatus");

/* =========================================================================
   UTILIDADES DE TERMINAL
   ========================================================================= */
function clearConsole() {
    elOutput.innerHTML = "";
}

function writeLine(text = "", className = "") {
    const div = document.createElement("div");
    div.className = "term-line" + (className ? " " + className : "");
    div.textContent = text;
    elOutput.appendChild(div);
    elOutput.scrollTop = elOutput.scrollHeight;
}

function echoInput(value) {
    writeLine(`> ${value}`, "term-user");
}

function setQuickChips(chips = []) {
    elQuickChips.innerHTML = "";
    if (!chips.length) return;

    const label = document.createElement("span");
    label.className = "quick-chips-label";
    label.textContent = "Atajos:";
    elQuickChips.appendChild(label);

    chips.forEach(chip => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chip-btn" + (chip.accent ? " chip-btn-accent" : "");
        btn.textContent = chip.label;
        btn.addEventListener("click", () => {
            handleCommand(chip.value);
        });
        elQuickChips.appendChild(btn);
    });
}

function setInputPlaceholder(text) {
    elInput.placeholder = text;
}

export function focusInput() {
    elInput.focus();
}

/* =========================================================================
   FLUJO PRINCIPAL DEL PROGRAMA C#
   ========================================================================= */
export function startProgram() {
    elStatus.textContent = "En ejecución";
    elStatus.classList.remove("stopped");
    showMainMenu();
}

function showMainMenu() {
    state.step = "MENU";
    state.temp = {};
    clearConsole();
    writeLine("===== Elija una opción =====", "term-heading");
    writeLine("1. Cargar datos de un nuevo Alumno");
    writeLine("2. Modificar datos personales de un Alumno");
    writeLine("3. Mostrar datos personales de un Alumno");
    writeLine("4. Inscribir un alumno a un nuevo curso");
    writeLine("5. Obtener información de los cursos dictados por un determinado profesor");
    writeLine("6. Obtener la cantidad de alumnos inscriptos en un curso");
    writeLine("0. Salir del programa");
    setInputPlaceholder("Ingrese una opción (0-6)...");
    setQuickChips([
        { label: "1. Cargar", value: "1" },
        { label: "2. Modificar", value: "2" },
        { label: "3. Consultar", value: "3" },
        { label: "4. Inscribir", value: "4" },
        { label: "5. Profesores", value: "5" },
        { label: "6. Inscriptos", value: "6" },
        { label: "0. Salir", value: "0" }
    ]);
    focusInput();
}

function pauseAndReturn(
    nextStep = "MENU",
    message = "Presione Enter o cualquier tecla para volver al Menú..."
) {
    state.step = "PAUSE";
    state.nextStepAfterPause = nextStep;
    writeLine("");
    writeLine(message, "term-muted");
    setInputPlaceholder("Presione Enter o clic en Continuar...");
    setQuickChips([{ label: "Continuar ↵", value: "", accent: true }]);
    focusInput();
}

/* --- OPCIÓN 1: CargarDatos --- */
function startCargarDatos() {
    clearConsole();
    if (state.alumnos.length >= MAX_ALUMNOS) {
        writeLine("No se pueden cargar mas alumnos. Se ha alcanzado el límite de 100 alumnos.", "term-error");
        pauseAndReturn("MENU");
        return;
    }
    state.step = "CARGAR_DNI";
    state.temp = {};
    writeLine("==== Cargar datos de un nuevo Alumno ====", "term-heading");
    writeLine("Ingrese DNI: ", "term-prompt-line");
    setInputPlaceholder("Ej: 40123456");
    setQuickChips([]);
    focusInput();
}

/* --- OPCIÓN 2: ActualizarDatos --- */
function startActualizarDatos() {
    clearConsole();
    state.step = "ACT_DNI";
    state.temp = {};
    writeLine("==== Modificar datos personales de un Alumno ====", "term-heading");
    writeLine("Ingrese el dni del alumno a actualizar: ", "term-prompt-line");
    setInputPlaceholder("Ingrese DNI del alumno...");
    setQuickChips([]);
    focusInput();
}

/* --- OPCIÓN 3: ConsultarDatos --- */
function startConsultarDatos() {
    clearConsole();
    state.step = "CONS_DNI";
    state.temp = {};
    writeLine("==== Consultar datos de un alumno ====", "term-heading");
    writeLine("DNI del alumno a buscar: ", "term-prompt-line");
    setInputPlaceholder("Ingrese DNI del alumno...");
    setQuickChips([]);
    focusInput();
}

/* --- OPCIÓN 4: GestionarInscripciones --- */
function startGestionarInscripciones() {
    clearConsole();
    if (state.alumnos.length === 0) {
        writeLine("No hay alumnos registrados. Por favor, cargue los datos de un alumno antes de inscribirlo a un curso.", "term-error");
        pauseAndReturn("MENU");
        return;
    }
    if (state.inscripciones.length >= MAX_INSCRIPCIONES) {
        writeLine("No se pueden realizar más inscripciones. Se ha alcanzado el límite de 300 inscripciones.", "term-error");
        pauseAndReturn("MENU");
        return;
    }
    state.step = "INSC_DNI";
    state.temp = {};
    writeLine("==== Inscripción de alumnos a cursos ====", "term-heading");
    writeLine("Ingrese el DNI del alumno a inscribir: ", "term-prompt-line");
    setInputPlaceholder("Ingrese DNI del alumno...");
    setQuickChips([]);
    focusInput();
}

function promptSeleccionarCurso() {
    state.step = "INSC_CURSO";
    writeLine("");
    writeLine("==== Cursos Disponibles ====", "term-heading");
    writeLine("1. Curso de Python (Código: P001)");
    writeLine("2. Curso de C# (Código: C001)");
    writeLine("3. Curso de JavaScript (Código: J001)");
    writeLine("Seleccione el curso al que desea inscribirse: ", "term-prompt-line");
    setInputPlaceholder("Seleccione curso (1, 2 o 3)...");
    setQuickChips([
        { label: "1. Python (P001)", value: "1" },
        { label: "2. C# (C001)", value: "2" },
        { label: "3. JavaScript (J001)", value: "3" }
    ]);
}

function promptSeleccionarComision() {
    state.step = "INSC_COMISION";
    writeLine("");
    writeLine("==== Comisiones Disponibles ====", "term-heading");
    writeLine("1. Comisión 1, Turno Mañana");
    writeLine("2. Comisión 2, Turno Tarde");
    writeLine("3. Comisión 3, Turno Noche");
    writeLine("Seleccione la comisión: ", "term-prompt-line");
    setInputPlaceholder("Seleccione comisión (1, 2 o 3)...");
    setQuickChips([
        { label: "1. Mañana", value: "1" },
        { label: "2. Tarde", value: "2" },
        { label: "3. Noche", value: "3" }
    ]);
}

/* --- OPCIÓN 5: CursosDisponibles --- */
function startCursosDisponibles() {
    clearConsole();
    state.step = "PROF_MENU";
    writeLine("==== Profesores ====", "term-heading");
    writeLine("1. Martin Suarez");
    writeLine("2. Maria Garcia");
    writeLine("0. Volver al Menú");
    writeLine("Ingrese una opción: ", "term-prompt-line");
    setInputPlaceholder("Ingrese 1, 2 o 0...");
    setQuickChips([
        { label: "1. Martin Suarez", value: "1" },
        { label: "2. Maria Garcia", value: "2" },
        { label: "0. Volver al Menú", value: "0" }
    ]);
    focusInput();
}

/* --- OPCIÓN 6: AlumnosInscriptosEnCurso --- */
function startAlumnosInscriptosEnCurso() {
    clearConsole();
    state.step = "CANT_INSC_CURSO";
    writeLine("==== Cursos Disponibles ====", "term-heading");
    writeLine("1. Curso de Python (Código: P001)");
    writeLine("2. Curso de C# (Código: C001)");
    writeLine("3. Curso de Java Script (Código: J001)");
    writeLine("Ingrese el código del curso para ver la cantidad de alumnos inscriptos: ", "term-prompt-line");
    setInputPlaceholder("Ingrese 1, 2 o 3...");
    setQuickChips([
        { label: "1. Python (P001)", value: "1" },
        { label: "2. C# (C001)", value: "2" },
        { label: "3. Java Script (J001)", value: "3" }
    ]);
    focusInput();
}

/* =========================================================================
   PROCESADOR DE ENTRADAS DE LA TERMINAL
   ========================================================================= */
export function handleCommand(rawInput) {
    const input = rawInput.trim();

    // Si estamos en pausa, cualquier entrada o Enter continúa
    if (state.step === "PAUSE") {
        const next = state.nextStepAfterPause;
        if (next === "MENU") showMainMenu();
        else if (next === "PROF_MENU") startCursosDisponibles();
        return;
    }

    // Si el programa finalizó, Enter o botón reinicia Main()
    if (state.step === "EXITED") {
        startProgram();
        return;
    }

    // Mostrar eco del comando ingresado
    echoInput(input);

    switch (state.step) {
        case "MENU":
            if (input === "1") startCargarDatos();
            else if (input === "2") startActualizarDatos();
            else if (input === "3") startConsultarDatos();
            else if (input === "4") startGestionarInscripciones();
            else if (input === "5") startCursosDisponibles();
            else if (input === "6") startAlumnosInscriptosEnCurso();
            else if (input === "0") {
                writeLine("");
                writeLine("Adios... Programa finalizado.", "term-muted");
                elStatus.textContent = "Finalizado";
                elStatus.classList.add("stopped");
                state.step = "EXITED";
                setInputPlaceholder("Presione Enter para ejecutar Main() nuevamente...");
                setQuickChips([{ label: "▶ Iniciar Main()", value: "", accent: true }]);
            } else {
                showMainMenu();
            }
            break;

        /* ---------- FLUJO 1: CARGAR ALUMNO ---------- */
        case "CARGAR_DNI": {
            if (!input) {
                writeLine("El DNI no puede estar vacío. Ingrese DNI:", "term-error");
                return;
            }
            const existe = state.alumnos.some(a => a.DNI === input);
            if (existe) {
                writeLine(`El alumno con el DNI ${input} ya esta registrado`, "term-error");
                pauseAndReturn("MENU");
                return;
            }
            state.temp.DNI = input;
            state.step = "CARGAR_NOMBRE";
            writeLine("Ingrese Nombre: ", "term-prompt-line");
            setInputPlaceholder("Ej: Franco");
            break;
        }

        case "CARGAR_NOMBRE":
            state.temp.Nombre = input;
            state.step = "CARGAR_APELLIDO";
            writeLine("Ingrese Apellido: ", "term-prompt-line");
            setInputPlaceholder("Ej: Gimenez");
            break;

        case "CARGAR_APELLIDO":
            state.temp.Apellido = input;
            state.step = "CARGAR_FECHA";
            writeLine("Ingrese Fecha de Nacimiento(dd/mm/yyyy): ", "term-prompt-line");
            setInputPlaceholder("Ej: 15/05/2001");
            break;

        case "CARGAR_FECHA":
            state.temp.FechaNacimiento = input;
            state.step = "CARGAR_TEL";
            writeLine("Ingrese Teléfono: ", "term-prompt-line");
            setInputPlaceholder("Ej: 11-5555-1234");
            break;

        case "CARGAR_TEL":
            state.temp.Telefono = input;
            state.step = "CARGAR_CORREO";
            writeLine("Ingrese Correo Electrónico: ", "term-prompt-line");
            setInputPlaceholder("Ej: franco@correo.com");
            break;

        case "CARGAR_CORREO":
            state.temp.CorreoElectronico = input;
            state.alumnos.push({ ...state.temp });
            state.lastHighlighted = { type: "alumnos", index: state.alumnos.length - 1 };
            writeLine("¡Alumno cargado correctamente!", "term-success");
            pulseAlumnosStat();
            renderInspector();
            pauseAndReturn("MENU");
            break;

        /* ---------- FLUJO 2: ACTUALIZAR ALUMNO ---------- */
        case "ACT_DNI": {
            const idx = state.alumnos.findIndex(a => a.DNI === input);
            if (idx === -1) {
                writeLine("Alumno no encontrado.", "term-error");
                pauseAndReturn("MENU");
                return;
            }
            state.temp.alumnoIndex = idx;
            state.step = "ACT_CAMPO";
            writeLine("==== Elija el dato a actualizar ====", "term-heading");
            writeLine("1. Nombre");
            writeLine("2. Apellido");
            writeLine("3. DNI");
            writeLine("4. Fecha de nacimiento");
            writeLine("5. Teléfono");
            writeLine("6. Correo Electrónico");
            setInputPlaceholder("Seleccione campo (1-6)...");
            setQuickChips([
                { label: "1. Nombre", value: "1" },
                { label: "2. Apellido", value: "2" },
                { label: "3. DNI", value: "3" },
                { label: "4. Fecha", value: "4" },
                { label: "5. Teléfono", value: "5" },
                { label: "6. Correo", value: "6" }
            ]);
            break;
        }

        case "ACT_CAMPO": {
            const campos = {
                "1": { key: "Nombre", msg: "¡Nombre actualizado!" },
                "2": { key: "Apellido", msg: "¡Apellido actualizado!" },
                "3": { key: "DNI", msg: "¡DNI actualizado!" },
                "4": { key: "FechaNacimiento", msg: "¡Fecha de nacimiento actualizada!" },
                "5": { key: "Telefono", msg: "¡Teléfono actualizado!" },
                "6": { key: "CorreoElectronico", msg: "¡Correo electrónico actualizado!" }
            };
            if (!campos[input]) {
                writeLine("Opción inválida.", "term-error");
                pauseAndReturn("MENU");
                return;
            }
            state.temp.campo = campos[input];
            state.step = "ACT_VALOR";
            writeLine("Dato a Actualizar: ", "term-prompt-line");
            setInputPlaceholder("Ingrese el nuevo valor...");
            setQuickChips([]);
            break;
        }

        case "ACT_VALOR": {
            const idx = state.temp.alumnoIndex;
            const { key, msg } = state.temp.campo;
            state.alumnos[idx][key] = input;
            state.lastHighlighted = { type: "alumnos", index: idx };
            writeLine(msg, "term-success");
            pulseAlumnosStat();
            renderInspector();
            pauseAndReturn("MENU");
            break;
        }

        /* ---------- FLUJO 3: CONSULTAR ALUMNO ---------- */
        case "CONS_DNI": {
            const alumno = state.alumnos.find(a => a.DNI === input);
            if (!alumno) {
                writeLine("Alumno no encontrado.", "term-error");
            } else {
                writeLine("==== Datos del alumno ====", "term-heading");
                writeLine(`Nombre: ${alumno.Nombre}`);
                writeLine(`Apellido: ${alumno.Apellido}`);
                writeLine(`DNI: ${alumno.DNI}`);
                writeLine(`Fecha de Nacimiento: ${alumno.FechaNacimiento}`);
                writeLine(`Teléfono: ${alumno.Telefono}`);
                writeLine(`Correo Electrónico: ${alumno.CorreoElectronico}`);
                writeLine("================================", "term-heading");
            }
            pauseAndReturn("MENU");
            break;
        }

        /* ---------- FLUJO 4: GESTIONAR INSCRIPCIONES ---------- */
        case "INSC_DNI": {
            const idx = state.alumnos.findIndex(a => a.DNI === input);
            if (idx === -1) {
                writeLine("Alumno no encontrado o DNI inválido.", "term-error");
                pauseAndReturn("MENU");
                return;
            }
            state.temp.DNI = input;
            promptSeleccionarCurso();
            break;
        }

        case "INSC_CURSO": {
            if (input !== "1" && input !== "2" && input !== "3") {
                writeLine("Opción inválida.", "term-error");
                promptSeleccionarCurso();
                return;
            }
            state.temp.posicionCurso = parseInt(input, 10) - 1;
            promptSeleccionarComision();
            break;
        }

        case "INSC_COMISION": {
            if (input !== "1" && input !== "2" && input !== "3") {
                writeLine("Opción inválida.", "term-error");
                promptSeleccionarComision();
                return;
            }
            const comision = input;
            const curso = state.cursos[state.temp.posicionCurso];
            const dni = state.temp.DNI;

            // Validar cupo máximo de 30 inscriptos por curso y comisión
            const countComision = state.inscripciones.filter(
                ins => ins.CodigoCurso === curso.Codigo && ins.Comision === comision
            ).length;

            if (countComision >= MAX_CUPO_COMISION) {
                writeLine(
                    `No se pueden realizar mas inscripciones en el curso ${curso.Descripcion} con la comisión ${comision}. Se ha alcanzado el límite de 30 inscripciones.`,
                    "term-error"
                );
                pauseAndReturn("MENU");
                return;
            }

            // Validar si ya está inscripto en el mismo curso y comisión
            const yaInscripto = state.inscripciones.some(
                ins => ins.DNI === dni && ins.CodigoCurso === curso.Codigo && ins.Comision === comision
            );

            if (yaInscripto) {
                writeLine(
                    `El alumno ya está inscripto en el curso ${curso.Codigo} con la comisión ${comision}.`,
                    "term-error"
                );
                pauseAndReturn("MENU");
                return;
            }

            // Registrar inscripción
            state.inscripciones.push({
                DNI: dni,
                CodigoCurso: curso.Codigo,
                Comision: comision
            });
            state.lastHighlighted = { type: "inscripciones", index: state.inscripciones.length - 1 };
            writeLine(
                `Alumno inscrito correctamente al curso ${curso.Descripcion} en la comisión ${comision}.`,
                "term-success"
            );
            pulseInscripcionesStat();
            renderInspector();
            pauseAndReturn("MENU");
            break;
        }

        /* ---------- FLUJO 5: CURSOS DISPONIBLES POR PROFESOR ---------- */
        case "PROF_MENU":
            if (input === "1") {
                clearConsole();
                writeLine("==== El profesor dicta los cursos ====", "term-heading");
                writeLine(`1. ${state.cursos[0].Descripcion} con el valor de: ${state.cursos[0].CostoCurso}`);
                writeLine(`2. ${state.cursos[2].Descripcion} con el valor de: ${state.cursos[2].CostoCurso}`);
                pauseAndReturn("PROF_MENU", "Presione Enter o cualquier tecla para volver atrás...");
            } else if (input === "2") {
                clearConsole();
                writeLine("==== El profesor dicta los cursos ====", "term-heading");
                writeLine(`1. ${state.cursos[1].Descripcion} con el valor de: ${state.cursos[1].CostoCurso}`);
                pauseAndReturn("PROF_MENU", "Presione Enter o cualquier tecla para volver atrás...");
            } else if (input === "0") {
                showMainMenu();
            } else {
                startCursosDisponibles();
            }
            break;

        /* ---------- FLUJO 6: CANTIDAD DE ALUMNOS INSCRIPTOS ---------- */
        case "CANT_INSC_CURSO": {
            const mapa = { "1": "P001", "2": "C001", "3": "J001" };
            if (!mapa[input]) {
                writeLine("Opción inválida.", "term-error");
                writeLine("Ingrese el código del curso para ver la cantidad de alumnos inscriptos: ", "term-prompt-line");
                return;
            }
            const codigo = mapa[input];
            const contador = state.inscripciones.filter(i => i.CodigoCurso === codigo).length;
            writeLine(`Cantidad de alumnos inscriptos en el curso ${input} (${codigo}): ${contador}`, "term-success");
            pauseAndReturn("MENU");
            break;
        }
    }
}