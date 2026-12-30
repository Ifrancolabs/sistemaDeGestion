
# Gestión Académica — Demo Interactiva de Consola C#

Aplicación web que emula en el navegador un sistema de gestión académica desarrollado originalmente en **C# (.NET)** para consola, acompañado de un **Inspector de Memoria en vivo** para visualizar en tiempo real el estado de las estructuras (`struct`) y arreglos de tamaño fijo.

> 🔗 **Demo en vivo:** [Ver proyecto en Vercel](https://sistemadegestion-bice.vercel.app/)

---

## ✨ Características principales

* **Emulador de consola interactivo:** Reproduce paso a paso el flujo de `Program.cs`, incluyendo validaciones de DNI duplicado, cupo máximo por comisión (30 alumnos) y pausas de lectura (`Console.ReadKey()`).
* **Menú completo de operaciones (0–6):**
  1. Cargar datos de un nuevo alumno (límite de 100 registros).
  2. Modificar datos personales de un alumno existente.
  3. Consultar datos personales por DNI.
  4. Inscribir un alumno a un curso y comisión (límite de 300 inscripciones).
  5. Consultar cursos dictados por profesor (`Martin Suarez` y `Maria Garcia`).
  6. Obtener la cantidad de alumnos inscriptos por curso.
* **Inspector de memoria en tiempo real:** Panel lateral con pestañas para inspeccionar `Alumnos[]`, `Inscripciones[]` y `Cursos[]`, con contadores de capacidad y botón rápido para copiar el DNI directo a la terminal.
* **Atajos y datos de prueba:** Chips contextuales para navegar el menú sin escribir y botón de precarga de alumnos e inscripciones de ejemplo.
* **Interfaz estilo IDE:** Diseño oscuro minimalista, responsive y sin dependencias externas ni pasos de compilación.

---

## 🛠️ Tecnologías utilizadas

* **HTML5** (semántico y accesible)
* **CSS3** (Custom Properties, Grid, Flexbox, diseño responsive)
* **JavaScript (ES Modules)** (arquitectura modular sin frameworks)
* **C# (.NET)** (código fuente original emulado)

---

## 📁 Estructura del proyecto

```text
├── index.html          # Estructura principal del workbench
├── css/
│   └── styles.css      # Estilos y tokens visuales estilo IDE
├── js/
│   ├── state.js        # Constantes, cursos precargados, estado y datos de prueba
│   ├── inspector.js    # Renderizado del inspector de memoria y notificaciones
│   ├── terminal.js     # Máquina de estados de la consola y flujos del menú
│   └── main.js         # Event listeners e inicialización de la aplicación
└── Program.cs          # (Opcional) Código fuente original en C#
```

---

## 🚀 Cómo ejecutarlo en local

Al utilizar módulos ES (`type="module"`), el navegador requiere servir los archivos desde un servidor local (no abrir `index.html` con doble clic):

1. Cloná el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/tu-repositorio.git
   cd tu-repositorio
   ```
2. Iniciá un servidor local con cualquiera de estas opciones:
   * **VS Code / Antigravity:** Abrí `index.html` con la extensión **Live Server**.
   * **Node.js:** Ejecutá en la terminal:
     ```bash
     npx serve .
     ```
3. Abrí la dirección local que te indique la terminal en tu navegador.

---

## 👤 Autor

**Franco Gimenez** — Trabajo Final Integrador (Comisión 9)
