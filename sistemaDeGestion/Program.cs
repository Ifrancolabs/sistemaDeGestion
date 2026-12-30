using System;
struct Alumnos //estructura de dato de los alumnos
{
    public string Nombre;
    public string Apellido;
    public string DNI;
    public string FechaNacimiento;
    public string Telefono;
    public string CorreoElectronico;
}
struct Incripciones
{
    public string DNI;
    public string CodigoCurso;
    public string Comision;

}
struct Cursos //estructura de dato de los cursos
{
    public string Descripcion;
    public string Codigo;
    public string Profesor;
    public string CostoCurso;
}

public class TFI_COM9_Gimenez_Franco_Legajo_Codigo
{
    static void Cursos_Precargado(Cursos[] cursos) //Cursos precargardos 
    {
        cursos[0].Descripcion = "Curso de Python";
        cursos[0].Codigo = "P001";
        cursos[0].Profesor = "Martin Suarez";
        cursos[0].CostoCurso = "$50.000";

        cursos[1].Descripcion = "Curso de C#";
        cursos[1].Codigo = "C001";
        cursos[1].Profesor = "Maria Garcia";
        cursos[1].CostoCurso = "$40.000";

        cursos[2].Descripcion = "Curso de Java Script";
        cursos[2].Codigo = "J001";
        cursos[2].Profesor = "Martin Suarez";
        cursos[2].CostoCurso = "$55.000";

    }
    static void MostrarMenu()
    {
        Alumnos[] alumnos = new Alumnos[100];
        Incripciones[] incripciones = new Incripciones[300];
        Cursos[] cursos = new Cursos[3];
        Cursos_Precargado(cursos);
        int CantidadAlumnos = 0;
        int CantidadIncripciones = 0;
        string opcion;

        do
        {
            Console.Clear();
            Console.WriteLine("=====Eliga una opcion=====");
            Console.WriteLine("1. Cagar datos de un nuevo Alumno");
            Console.WriteLine("2. Modificar datos personales de un Alumno");
            Console.WriteLine("3. Mostrar datos personales de un Alumno");
            Console.WriteLine("4. Inscribir un alumno a un nuevo curso");
            Console.WriteLine("5. Obtener informacion de los cursos dictados por un determinado profesor");
            Console.WriteLine("6. Obtener la cantidad de alumnos inscriptos en un curso");
            Console.WriteLine("0. Salir del programa");
            opcion = (Console.ReadLine());

            if (opcion == "1")
            {
                CargarDatos(alumnos, ref CantidadAlumnos);
            }
            else if (opcion == "2")
            {
                ActualizarDatos(alumnos, ref CantidadAlumnos);
            }
            else if (opcion == "3")
            {
                ConsultarDatos(alumnos, ref CantidadAlumnos);
            }
            else if (opcion == "4")
            {
                GestionarInscripciones(alumnos, CantidadAlumnos, cursos, incripciones, ref CantidadIncripciones);
            }
            else if (opcion == "5")
            {
                CursosDisponibles(cursos);
            }
            else if (opcion == "6")
            {
                AlumnosInscriptosEnCurso(incripciones, CantidadIncripciones, cursos);
            }
            else if (opcion == "0")
            {
                Console.WriteLine("Adios...");
            }

        } while (opcion != "0");
    }
    static void CargarDatos(Alumnos[] alumnos, ref int CantidadAlumnos) //funcion para cargar los datos de los alumnos//
    {
        Console.Clear();
        string nombre_dato;
        string apellido_dato;
        string dni_dato;
        string fechaNacimiento_dato;
        string telefono_dato;
        string correoElectronico_dato;

        if (CantidadAlumnos >= 100)
        {
            Console.WriteLine("No se pueden cargar mas alumnos. Se ha alcanzado el límite de 100 alumnos.");
            Console.WriteLine("Presione una tecla para volver al Menú...");
            Console.ReadKey();
            return;
        }

        Console.Write("Ingrese DNI: ");
        dni_dato = Console.ReadLine();
        bool yaregistrado = false;
        for (int i = 0; i < CantidadAlumnos; i++)
        {
            if (alumnos[i].DNI == dni_dato)
            {
                Console.WriteLine("El alumno con el DNI {0} ya esta registrado", dni_dato);
                yaregistrado = true;
                Console.WriteLine("Presione una Tecla Para volver al Menú...");
                Console.ReadKey();
                return;
            }
        }
        if (yaregistrado == false)
        {
            Console.Write("Ingrese Nombre: ");
            nombre_dato = Console.ReadLine();
            Console.Write("Ingrese Apellido: ");
            apellido_dato = Console.ReadLine();
            Console.Write("Ingrese Fecha de Nacimiento(dd/mm/yyyy): ");
            fechaNacimiento_dato = Console.ReadLine();
            Console.Write("Ingrese Teléfono: ");
            telefono_dato = Console.ReadLine();
            Console.Write("Ingrese Correo Electrónico: ");
            correoElectronico_dato = Console.ReadLine();
            alumnos[CantidadAlumnos].Nombre = nombre_dato;
            alumnos[CantidadAlumnos].Apellido = apellido_dato;
            alumnos[CantidadAlumnos].DNI = dni_dato;
            alumnos[CantidadAlumnos].FechaNacimiento = fechaNacimiento_dato;
            alumnos[CantidadAlumnos].Telefono = telefono_dato;
            alumnos[CantidadAlumnos].CorreoElectronico = correoElectronico_dato;
            CantidadAlumnos++;
            Console.WriteLine("¡Alumno cargado correctamente!");
        }
        Console.WriteLine("Presione una tecla para volver al Menú...");
        Console.ReadKey();
    }



    static void ActualizarDatos(Alumnos[] alumnos, ref int posicion) //funcion para actualizar los datos de los alumnos//
    {
        Console.Clear();
        string idalumno;
        bool alumnoEncontrado = false;
        Console.Write("Ingrese el dni del alumno a actualizar: ");
        idalumno = Console.ReadLine();
        for (int i = 0; i < posicion; i++)
        {
            if (alumnos[i].DNI == idalumno)
            {
                alumnoEncontrado = true;
                string op1;
                Console.WriteLine("====Eliga el dato a actualizar====");
                Console.WriteLine("1.Nombre");
                Console.WriteLine("2.Apellido");
                Console.WriteLine("3.DNI");
                Console.WriteLine("4.Fecha de nacimiento");
                Console.WriteLine("5.Telefono");
                Console.WriteLine("6.Correo Electronico");
                op1 = Console.ReadLine();
                if (op1 == "1")
                {
                    string Actnombre;
                    Console.Write("Dato a Actualizar: ");
                    Actnombre = Console.ReadLine();
                    alumnos[i].Nombre = Actnombre;
                    Console.WriteLine("¡Nombre actulizado!");
                }
                else if (op1 == "2")
                {
                    string Actapellido;
                    Console.Write("Dato a Actualizar: ");
                    Actapellido = Console.ReadLine();
                    alumnos[i].Apellido = Actapellido;
                    Console.WriteLine("¡Apellido actualizado!");

                }
                else if (op1 == "3")
                {
                    string Actdni;
                    Console.Write("Dato a Actualizar: ");
                    Actdni = Console.ReadLine();
                    alumnos[i].DNI = Actdni;
                    Console.WriteLine("¡DNI actualizado!");

                }
                else if (op1 == "4")
                {
                    string Actfecha;
                    Console.Write("Dato a Actualizar: ");
                    Actfecha = Console.ReadLine();
                    alumnos[i].FechaNacimiento = Actfecha;
                    Console.WriteLine("¡Fecha de nacimiento actualizada!");

                }
                else if (op1 == "5")
                {
                    string Acttelefono;
                    Console.Write("Dato a Actualizar: ");
                    Acttelefono = Console.ReadLine();
                    alumnos[i].Telefono = Acttelefono;
                    Console.WriteLine("¡Teléfono actualizado!");

                }
                else if (op1 == "6")
                {
                    string Actcorreo;
                    Console.Write("Dato a Actualizar: ");
                    Actcorreo = Console.ReadLine();
                    alumnos[i].CorreoElectronico = Actcorreo;
                    Console.WriteLine("¡Correo electrónico actualizado!");

                }
                else
                {
                    Console.WriteLine("Opción inválida.");
                }
            }
        }
        if (alumnoEncontrado == false)
        {
            Console.WriteLine("Alumno no encontrado.");
        }
        Console.WriteLine("Presione una Tecla Para volver al Menú...");
        Console.ReadKey();

    }
    static void ConsultarDatos(Alumnos[] alumnos, ref int posicion) //Funcion para Consultar datos de un alumno en particular
    {
        Console.Clear();
        string dnibuscar;
        Console.WriteLine("====Consultar datos de un alumno====");
        Console.Write("DNI del alumno a buscar: ");
        dnibuscar = Console.ReadLine();
        bool alumnoEncontrado = false;
        for (int i = 0; i < posicion; i++)
        {
            if (alumnos[i].DNI == dnibuscar)
            {
                Console.WriteLine("==== Datos del alumno ====");
                Console.WriteLine("Nombre: {0}", alumnos[i].Nombre);
                Console.WriteLine("Apellido: {0}", alumnos[i].Apellido);
                Console.WriteLine("DNI: {0}", alumnos[i].DNI);
                Console.WriteLine("Fecha de Nacimiento: {0}", alumnos[i].FechaNacimiento);
                Console.WriteLine("Teléfono: {0}", alumnos[i].Telefono);
                Console.WriteLine("Correo Electrónico: {0}", alumnos[i].CorreoElectronico);
                Console.WriteLine("================================");
                alumnoEncontrado = true;
            }

        }
        if (alumnoEncontrado == false)
        {
            Console.WriteLine("Alumno no encontrado.");
        }
        Console.WriteLine("Presione cualquier tecla para volver al Menú...");
        Console.ReadKey();
    }



    static int SeleccionarCurso()
    {
        string cursoSeleccionado;
        int PosicionCurso = -1;
        do
        {
            Console.WriteLine("====Cursos Disponibles====");
            Console.WriteLine("1. Curso de Python (Código: P001)");
            Console.WriteLine("2. Curso de C# (Código: C001)");
            Console.WriteLine("3. Curso de Java (Código: J001)");
            Console.Write("Seleccione el curso al que desea inscribirse: ");
            cursoSeleccionado = Console.ReadLine();

            if (cursoSeleccionado == "1")
            {
                PosicionCurso = 0;
            }
            else if (cursoSeleccionado == "2")
            {
                PosicionCurso = 1;
            }
            else if (cursoSeleccionado == "3")
            {
                PosicionCurso = 2;
            }
            else
            {
                Console.WriteLine("Opción inválida.");
            }
        } while (cursoSeleccionado != "1" && cursoSeleccionado != "2" && cursoSeleccionado != "3");

        return PosicionCurso;
    }

    static string SeleccionarComision()
    {
        string ComisionSeleccionada;
        do
        {
            Console.WriteLine("====Comisiones Disponibles====");
            Console.WriteLine("1. Comisión 1, Turno Mañana");
            Console.WriteLine("2. Comisión 2, Turno Tarde");
            Console.WriteLine("3. Comisión 3, Turno Noche");
            Console.Write("Seleccione la comisión: ");
            ComisionSeleccionada = Console.ReadLine();

            if (ComisionSeleccionada != "1" && ComisionSeleccionada != "2" && ComisionSeleccionada != "3")
            {
                Console.WriteLine("Opción inválida.");
            }
        } while (ComisionSeleccionada != "1" && ComisionSeleccionada != "2" && ComisionSeleccionada != "3");

        return ComisionSeleccionada;
    }
    static void GestionarInscripciones(Alumnos[] alumnos, int CantidadAlumnos, Cursos[] cursos, Incripciones[] incripciones, ref int CantidadInscripciones)
    {
        Console.Clear();
        // Condiciones Iniciales
        if (CantidadAlumnos == 0)
        {
            Console.WriteLine("No hay alumnos registrados. Por favor, cargue los datos de un alumno antes de inscribirlo a un curso.");
            Console.WriteLine("Presione cualquier tecla para volver al Menú...");
            Console.ReadKey();
            return;
        }
        else if (CantidadInscripciones >= 300)
        {
            Console.WriteLine("No se pueden realizar más inscripciones. Se ha alcanzado el límite de 300 inscripciones.");
            Console.WriteLine("Presione cualquier tecla para volver al Menú...");
            Console.ReadKey();
            return;
        }

        Console.WriteLine("====Inscripcion de alumnos a cursos====");
        string DNIingresar;
        Console.Write("Ingrese el DNI del alumno a inscribir: ");
        DNIingresar = Console.ReadLine();
        bool AlumnoEncontrado = false;
        int PoscionAlumno = -1;

        do
        {
            for (int i = 0; i < CantidadAlumnos; i++)
            {
                if (alumnos[i].DNI == DNIingresar)
                {
                    PoscionAlumno = i;
                    AlumnoEncontrado = true;
                    continue;
                }
            }
            if (AlumnoEncontrado == false)
            {
                Console.WriteLine("Alumno no encontrado o DNI inválido.");
                Console.WriteLine("Presione cualquier tecla para volver al Menú...");
                Console.ReadKey();
                return;
            }

        } while (AlumnoEncontrado == false);

        int PosicionCurso = SeleccionarCurso();
        string ComisionSeleccionada = SeleccionarComision();

        string Curso_elegido = cursos[PosicionCurso].Codigo; //guardamos el codigo del curso elegido para compararlo con las inscripciones ya realizadas
        bool yaInscripto = false;

        int contadorInscripciones = 0;
        // Contamos cuántas inscripciones hay en el curso elegido y la comisión seleccionada

        for (int i = 0; i < CantidadInscripciones; i++)
        {
            if (incripciones[i].CodigoCurso == Curso_elegido && incripciones[i].Comision == ComisionSeleccionada)
            {
                contadorInscripciones++;
            }
        }

        if (contadorInscripciones >= 30)
        {
            Console.WriteLine("No se pueden realizar mas inscripciones en el curso {0} con la comisión {1}. Se ha alcanzado el límite de 30 inscripciones.", cursos[PosicionCurso].Descripcion, ComisionSeleccionada);
            Console.WriteLine("Presione cualquier tecla para volver al Menú...");
            Console.ReadKey();
            return;
        }
        // Verificamos si el alumno ya está inscripto en el curso elegido
        for (int i = 0; i < CantidadInscripciones; i++)
        {
            if (incripciones[i].DNI == DNIingresar && incripciones[i].CodigoCurso == Curso_elegido && incripciones[i].Comision == ComisionSeleccionada)
            {
                yaInscripto = true;
                break;
            }
        }

        if (yaInscripto == true) // Si el alumno ya está inscripto en el curso elegido, mostramos un mensaje y salimos de la función
        {
            Console.WriteLine("El alumno ya está inscripto en el curso {0} con la comisión {1}.", Curso_elegido, ComisionSeleccionada);
            Console.WriteLine("Presione cualquier tecla para volver al Menú...");
            Console.ReadKey();
            return;
        }
        else // Si el alumno no está inscripto en el curso elegido, realizamos la inscripción
        {
            incripciones[CantidadInscripciones].DNI = DNIingresar;
            incripciones[CantidadInscripciones].CodigoCurso = Curso_elegido;
            incripciones[CantidadInscripciones].Comision = ComisionSeleccionada;
            CantidadInscripciones++;
            Console.WriteLine("Alumno inscrito correctamente al curso {0} en la comisión {1}.", cursos[PosicionCurso].Descripcion, ComisionSeleccionada);
        }

        Console.WriteLine("Presione cualquier tecla para volver al Menú...");
        Console.ReadKey();
    }
    static void CursosDisponibles(Cursos[] cursos)
    {
        string opcion;
        do
        {
            Console.Clear();
            Console.WriteLine("====Profesores====");
            Console.WriteLine("1. Martin Suarez");
            Console.WriteLine("2. Maria Garcia");
            Console.WriteLine("0. Volver al Menú");
            Console.Write("Ingrese una opción: ");
            opcion = Console.ReadLine();
            if (opcion == "1")
            {
                Console.Clear();
                Console.WriteLine("====El profesor dicta los cursos====");
                Console.WriteLine("1.{0} con el valor de: {1}", cursos[0].Descripcion, cursos[0].CostoCurso);
                Console.WriteLine("2.{0} con el valor de: {1}", cursos[2].Descripcion, cursos[2].CostoCurso);
                Console.WriteLine("Presione cualquier tecla para volver atras...");
                Console.ReadKey();
            }
            else if (opcion == "2")
            {
                Console.Clear();
                Console.WriteLine("====El profesor dicta los cursos====");
                Console.WriteLine("1.{0} con el valor de: {1}", cursos[1].Descripcion, cursos[1].CostoCurso);
                Console.WriteLine("Presione cualquier tecla para volver atras...");
                Console.ReadKey();
            }
            else if (opcion == "0")
            {
                return;
            }
        } while (true);
    }

    static void AlumnosInscriptosEnCurso(Incripciones[] incripciones, int CantidadIncripciones, Cursos[] cursos)
    {
        Console.Clear();
        string cursoSeleccionado;
        Console.WriteLine("====Cursos Disponibles====");
        Console.WriteLine("1. Curso de Python (Código: P001)");
        Console.WriteLine("2. Curso de C# (Código: C001)");
        Console.WriteLine("3. Curso de Java Script (Código: J001)");
        Console.Write("Ingrese el código del curso para ver la cantidad de alumnos inscriptos: ");
        cursoSeleccionado = Console.ReadLine();

        string CodigoSeleccionado = "";
        do
        {
            if (cursoSeleccionado == "1")
            {
                CodigoSeleccionado = "P001";
            }
            else if (cursoSeleccionado == "2")
            {
                CodigoSeleccionado = "C001";
            }
            else if (cursoSeleccionado == "3")
            {
                CodigoSeleccionado = "J001";
            }
            else
            {
                Console.WriteLine("Opción inválida.");
                Console.Write("Ingrese el código del curso para ver la cantidad de alumnos inscriptos: ");
                cursoSeleccionado = Console.ReadLine();
            }
        } while (cursoSeleccionado != "1" && cursoSeleccionado != "2" && cursoSeleccionado != "3");

        int contador = 0;

        for (int i = 0; i < CantidadIncripciones; i++) // Recorremos todas las inscripciones y contamos cuántos alumnos están inscriptos en el curso seleccionado
        {
            if (incripciones[i].CodigoCurso == CodigoSeleccionado)
            {
                contador++;
            }

        }

        Console.WriteLine("Cantidad de alumnos inscriptos en el curso {0}: {1}", cursoSeleccionado, contador);
        Console.WriteLine("Presione cualquier tecla para volver al Menú...");
        Console.ReadKey();
    }

    public static void Main()
    {
        {

            MostrarMenu();

        }
    }
}





