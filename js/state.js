/**
 * Constantes, cursos precargados, datos de prueba y estado global en memoria
 * equivalente a las estructuras (Alumnos, Incripciones, Cursos) de Program.cs
 */

export const MAX_ALUMNOS = 100;
export const MAX_INSCRIPCIONES = 300;
export const MAX_CUPO_COMISION = 30;

// Cursos precargados idénticos a Cursos_Precargado(Cursos[] cursos)
export const CURSOS_PRECARGADOS = [
    {
        Descripcion: "Curso de Python",
        Codigo: "P001",
        Profesor: "Martin Suarez",
        CostoCurso: "$50.000"
    },
    {
        Descripcion: "Curso de C#",
        Codigo: "C001",
        Profesor: "Maria Garcia",
        CostoCurso: "$40.000"
    },
    {
        Descripcion: "Curso de Java Script",
        Codigo: "J001",
        Profesor: "Martin Suarez",
        CostoCurso: "$55.000"
    }
];

export const COMISIONES_LABEL = {
    "1": "Comisión 1 (Turno Mañana)",
    "2": "Comisión 2 (Turno Tarde)",
    "3": "Comisión 3 (Turno Noche)"
};

export const SAMPLE_ALUMNOS = [
    {
        Nombre: "Franco",
        Apellido: "Gimenez",
        DNI: "42150890",
        FechaNacimiento: "14/03/2000",
        Telefono: "11-4582-9012",
        CorreoElectronico: "franco.gimenez@utn.edu.ar"
    },
    {
        Nombre: "Lucia",
        Apellido: "Fernandez",
        DNI: "39844120",
        FechaNacimiento: "22/09/1997",
        Telefono: "11-6230-4411",
        CorreoElectronico: "lucia.fernandez@mail.com"
    },
    {
        Nombre: "Mateo",
        Apellido: "Sosa",
        DNI: "44512309",
        FechaNacimiento: "05/11/2002",
        Telefono: "2954-512033",
        CorreoElectronico: "mateo.sosa@mail.com"
    }
];

export const SAMPLE_INSCRIPCIONES = [
    { DNI: "42150890", CodigoCurso: "C001", Comision: "1" },
    { DNI: "39844120", CodigoCurso: "P001", Comision: "2" },
    { DNI: "44512309", CodigoCurso: "J001", Comision: "3" }
];

// Estado en memoria (equivalente a los arrays y contadores de MostrarMenu)
export const state = {
    alumnos: [],
    inscripciones: [],
    cursos: CURSOS_PRECARGADOS.map(c => ({ ...c })),
    activeTab: "alumnos",
    lastHighlighted: { type: null, index: -1 },

    // Máquina de estados de la consola
    step: "MENU",
    temp: {},
    nextStepAfterPause: "MENU"
};