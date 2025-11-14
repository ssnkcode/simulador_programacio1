// Menú hamburguesa
const hamburgerMenu = document.getElementById('hamburger-menu');
const navLinks = document.querySelector('.nav-links');
const menuOverlay = document.getElementById('menu-overlay');

hamburgerMenu.addEventListener('click', function() {
    this.classList.toggle('active');
    navLinks.classList.toggle('active');
    menuOverlay.classList.toggle('active');
});

menuOverlay.addEventListener('click', function() {
    hamburgerMenu.classList.remove('active');
    navLinks.classList.remove('active');
    this.classList.remove('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function() {
        hamburgerMenu.classList.remove('active');
        navLinks.classList.remove('active');
        menuOverlay.classList.remove('active');
    });
});

// Datos de la aplicación
        const theoryData = [
            {
                title: "Variables y Tipo de Datos",
                content: `Una variable es un espacio de memoria con un nombre simbólico que almacena un valor. El tipo de dato es el atributo que especifica la naturaleza de la información que la variable puede contener (ej. número entero, texto, valor booleano), determinando las operaciones que se pueden realizar sobre ella.`,
                example: `// Ejemplo:\n// Variable 'edad' de tipo de dato numérico (Number)\nlet edad = 30;\n\n// Variable 'nombre' de tipo de dato cadena de texto (String)\nlet nombre = "Ana";`
            },
            {
                title: "Operadores",
                content: `Un operador es un símbolo o palabra clave que realiza una operación específica (matemática, lógica o de asignación) sobre uno o más valores o variables (operandos) y produce un resultado.`,
                example: `// Ejemplo:\n// Operador aritmético (+) y de asignación (=)\nlet suma = 5 + 3; // suma es 8\n\n// Operador de comparación (===)\nlet esIgual = (10 === 10); // esIgual es true`
            },
            {
                title: "Operadores Ternarios",
                content: `Los operadores ternarios son una forma concisa de escribir condicionales if-else en una sola línea.`,
                example: `// Ejemplo:\nlet edad = 18;\nlet puedeVotar = edad >= 18 ? "Sí" : "No";\nconsole.log(puedeVotar); // "Sí"`
            },
            {
                title: "Condicionales",
                content: `Las estructuras condicionales (o estructuras de control de flujo) permiten que un programa ejecute diferentes bloques de código basándose en si una o más condiciones booleanas (verdadero o falso) son cumplidas o no. Osea permite al programa tomar decisiones creando difirentes caminos de ejecucion.`,
                example: `// Ejemplo:\nlet temperatura = 25;\n\n// La condición (temperatura > 30) es evaluada.\nif (temperatura > 30) {\n    console.log("Hace mucho calor.");\n} else {\n    console.log("Temperatura agradable.");\n}`
            },
            {
                title: "Funciones",
                content: `Una función es un bloque de código reusable, diseñado para realizar una tarea específica. Puede aceptar datos de entrada (parámetros) y puede devolver un valor de salida.`,
                example: `// Ejemplo:\n// Definición de una función que acepta dos parámetros (a, b)\nfunction multiplicar(a, b) {\n    return a * b; // Devuelve el resultado de la multiplicación\n}\n\nlet resultado = multiplicar(4, 5); // resultado es 20`
            },
            {
                title: "Arrays (Arreglos)",
                content: `Un Array es una estructura de datos que permite almacenar una colección ordenada de elementos bajo un único nombre de variable, donde cada elemento se identifica mediante un índice numérico (generalmente comenzando en 0).`,
                example: `// Ejemplo:\nlet frutas = ["Manzana", "Pera", "Uva"];\n\n// Recorrer (iterar) el array\nfor (let i = 0; i < frutas.length; i++) {\n    console.log(frutas[i]); // Muestra cada fruta\n}`
            },
            {
                title: "Objetos",
                content: `Un Objeto es una colección de datos (propiedades) y funcionalidades relacionadas (métodos) agrupados bajo un único nombre. Proporciona una forma de modelar entidades del mundo real.`,
                example: `// Ejemplo:\n// Definición de un objeto 'coche' con dos propiedades\nlet coche = {\n    // Propiedades: Describen el objeto (estáticas)\n    marca: "Toyota",\n    modelo: "Corolla",\n    \n    // Método: Es una función, define una acción o comportamiento\n    encender: function() {\n        console.log("El motor se encendió.");\n    }\n};\n\nconsole.log(coche.marca); // Acceso a la propiedad: "Toyota"\ncoche.encender();         // Ejecución del método`
            },
            {
                title: "Clases",
                content: `Una Clase es una plantilla o plano (blueprint) para crear objetos. Define la estructura (propiedades) y el comportamiento (métodos) comunes que tendrán todos los objetos instanciados a partir de ella.`,
                example: `// Ejemplo:\n// Definición de la Clase 'Persona'\nclass Persona {\n    constructor(nombre) {\n        this.nombre = nombre; // Propiedad\n    }\n    saludar() {\n        console.log(\`Hola, soy \${this.nombre}\`); // Método\n    }\n}\n\n// Creación (instanciación) de un objeto a partir de la Clase\nlet persona1 = new Persona("Carlos");\npersona1.saludar(); // "Hola, soy Carlos"`
            },
            {
                title: "Proyecto Carrito",
                content: `El Proyecto Carrito (de compras) es un ejercicio de programación que simula la funcionalidad de un carrito de compras en una tienda en línea. Requiere la aplicación de la mayoría de los conceptos anteriores (Objetos, Arrays, Funciones, Clases) para gestionar una colección de productos (añadir, eliminar, actualizar cantidades y calcular el total).`,
                example: `// Esta clase simula un carrito de compras con todas las funcionalidades básicas necesarias\nclass Carrito {\n    constructor() {\n        this.productos = []; // Array para almacenar los productos como objetos\n    }\n    \n    // Método para agregar productos\n    agregarProducto(producto) {\n        this.productos.push(producto);\n    }\n    \n    // Método para calcular el total\n    calcularTotal() {\n        let total = 0;\n        this.productos.forEach(p => {\n            total += p.precio * p.cantidad;\n        });\n        return total;\n    }\n}`
            },
            // agregado de teoria
            {
                title: "Estructura switch",
                content: `La estructura switch es una alternativa a los condicionales if-else cuando necesitas comparar una misma variable contra múltiples valores. Permite ejecutar diferentes bloques de código dependiendo del valor de una expresión.`,
                example: `// Ejemplo:\nlet dia = "Lunes";\nlet mensaje;\n\nswitch (dia) {\n    case "Lunes":\n        mensaje = "¡Inicio de semana!";\n        break;\n    case "Viernes":\n        mensaje = "¡Viernes de fin de semana!";\n        break;\n    default:\n        mensaje = "Día normal";\n}`
            },
            {
                title: "Manejo de errores: try-catch",
                content: `El manejo de errores con try-catch permite controlar y gestionar errores que pueden ocurrir durante la ejecución del código. El bloque 'try' contiene el código a ejecutar y el bloque 'catch' captura y maneja cualquier error que ocurra.`,
                example: `// Ejemplo:\ntry {\n    // Código que puede generar un error\n    let resultado = 10 / 0;\n    console.log(resultado);\n} catch (error) {\n    // Manejo del error\n    console.log("Ocurrió un error:", error.message);\n} finally {\n    // Código que siempre se ejecuta\n    console.log("Este código siempre se ejecuta");\n}`
            },
            {
                title: "Método forEach",
                content: `El método forEach es una forma más moderna y legible de recorrer arrays. Ejecuta una función proporcionada una vez por cada elemento del array, sin crear un nuevo array.`,
                example: `// Ejemplo:\nlet numeros = [1, 2, 3, 4, 5];\n\n// forEach recibe una función que se ejecuta para cada elemento\nnumeros.forEach(function(numero, indice) {\n    console.log(\`Elemento en posición \${indice}: \${numero}\`);\n});\n\n// Con arrow function (más conciso)\nnumeros.forEach((numero, indice) => {\n    console.log(\`Número: \${numero}, Índice: \${indice}\`);\n});`
            }
        ];

        const exercisesData = [
            {
                id: 1,
                title: "Variables y Tipos de Datos",
                questions: [
                    {
                        id: 1,
                        question: "Declara una variable llamada 'precio' y asígnale el valor 99.90",
                        answer: "let precio = 99.90;",
                        validAnswers: ["let precio = 99.90;", "var precio = 99.90;", "const precio = 99.90;"]
                    },
                    {
                        id: 2,
                        question: "Crea una variable 'disponible' que almacene un valor booleano verdadero",
                        answer: "let disponible = true;",
                        validAnswers: ["let disponible = true;", "var disponible = true;", "const disponible = true;"]
                    },
                    {
                        id: 3,
                        question: "Define una variable 'ciudad' con el valor 'Argentina' y muestra su tipo",
                        answer: "let ciudad = 'Argentina'; console.log(typeof ciudad);",
                        validAnswers: [
                            "let ciudad = 'Argentina'; console.log(typeof ciudad);",
                            "var ciudad = 'Argentina'; console.log(typeof ciudad);",
                            "const ciudad = 'Argentina'; console.log(typeof ciudad);"
                        ]
                    },
                    {
                        id: 4,
                        question: "Declara una variable 'numeroGrande' usando BigInt con el valor 9007199254740991n",
                        answer: "let numeroGrande = 9007199254740991n;",
                        validAnswers: ["let numeroGrande = 9007199254740991n;", "var numeroGrande = 9007199254740991n;", "const numeroGrande = 9007199254740991n;"]
                    },
                    {
                        id: 5,
                        question: "Crea una variable 'valorNulo' y asígnale null",
                        answer: "let valorNulo = null;",
                        validAnswers: ["let valorNulo = null;", "var valorNulo = null;", "const valorNulo = null;"]
                    },
                    // Agregado de ejercicios
                    {
                        id: 5,
                        title: "Estructura switch",
                        questions: [
                            {
                                id: 1,
                                question: "Crea un switch que convierta números del 1 al 3 a su equivalente en texto",
                                answer: "let numero = 2;\nlet texto;\nswitch (numero) {\n    case 1:\n        texto = 'uno';\n        break;\n    case 2:\n        texto = 'dos';\n        break;\n    case 3:\n        texto = 'tres';\n        break;\n    default:\n        texto = 'número no válido';\n}",
                                validAnswers: [
                                    "let numero = 2;\nlet texto;\nswitch (numero) {\n    case 1:\n        texto = 'uno';\n        break;\n    case 2:\n        texto = 'dos';\n        break;\n    case 3:\n        texto = 'tres';\n        break;\n    default:\n        texto = 'número no válido';\n}",
                                    "var numero = 2;\nvar texto;\nswitch (numero) {\n    case 1:\n        texto = 'uno';\n        break;\n    case 2:\n        texto = 'dos';\n        break;\n    case 3:\n        texto = 'tres';\n        break;\n    default:\n        texto = 'número no válido';\n}"
                                ]
                            },
                            {
                                id: 2,
                                question: "Usa switch para determinar el día de la semana basado en un número (1=Lunes, 7=Domingo)",
                                answer: "let diaNumero = 3;\nlet diaSemana;\nswitch (diaNumero) {\n    case 1:\n        diaSemana = 'Lunes';\n        break;\n    case 2:\n        diaSemana = 'Martes';\n        break;\n    case 3:\n        diaSemana = 'Miércoles';\n        break;\n    case 4:\n        diaSemana = 'Jueves';\n        break;\n    case 5:\n        diaSemana = 'Viernes';\n        break;\n    case 6:\n        diaSemana = 'Sábado';\n        break;\n    case 7:\n        diaSemana = 'Domingo';\n        break;\n    default:\n        diaSemana = 'Día inválido';\n}",
                                validAnswers: [
                                    "let diaNumero = 3;\nlet diaSemana;\nswitch (diaNumero) {\n    case 1:\n        diaSemana = 'Lunes';\n        break;\n    case 2:\n        diaSemana = 'Martes';\n        break;\n    case 3:\n        diaSemana = 'Miércoles';\n        break;\n    case 4:\n        diaSemana = 'Jueves';\n        break;\n    case 5:\n        diaSemana = 'Viernes';\n        break;\n    case 6:\n        diaSemana = 'Sábado';\n        break;\n    case 7:\n        diaSemana = 'Domingo';\n        break;\n    default:\n        diaSemana = 'Día inválido';\n}",
                                    "var diaNumero = 3;\nvar diaSemana;\nswitch (diaNumero) {\n    case 1:\n        diaSemana = 'Lunes';\n        break;\n    case 2:\n        diaSemana = 'Martes';\n        break;\n    case 3:\n        diaSemana = 'Miércoles';\n        break;\n    case 4:\n        diaSemana = 'Jueves';\n        break;\n    case 5:\n        diaSemana = 'Viernes';\n        break;\n    case 6:\n        diaSemana = 'Sábado';\n        break;\n    case 7:\n        diaSemana = 'Domingo';\n        break;\n    default:\n        diaSemana = 'Día inválido';\n}"
                                ]
                            }
                        ]
                    },
                    {
                        id: 6,
                        title: "Manejo de errores: try-catch",
                        questions: [
                            {
                                id: 1,
                                question: "Escribe un try-catch que intente convertir un string a número y maneje el error si falla",
                                answer: "try {\n    let numero = parseInt('abc123');\n    if (isNaN(numero)) {\n        throw new Error('No se pudo convertir a número');\n    }\n    console.log(numero);\n} catch (error) {\n    console.log('Error:', error.message);\n}",
                                validAnswers: [
                                    "try {\n    let numero = parseInt('abc123');\n    if (isNaN(numero)) {\n        throw new Error('No se pudo convertir a número');\n    }\n    console.log(numero);\n} catch (error) {\n    console.log('Error:', error.message);\n}",
                                    "try {\n    let numero = Number('abc123');\n    if (isNaN(numero)) throw new Error('No se pudo convertir a número');\n    console.log(numero);\n} catch (error) {\n    console.log('Error:', error.message);\n}"
                                ]
                            },
                            {
                                id: 2,
                                question: "Crea una función que use try-catch para manejar división por cero",
                                answer: "function dividir(a, b) {\n    try {\n        if (b === 0) {\n            throw new Error('División por cero no permitida');\n        }\n        return a / b;\n    } catch (error) {\n        console.log('Error matemático:', error.message);\n        return null;\n    }\n}",
                                validAnswers: [
                                    "function dividir(a, b) {\n    try {\n        if (b === 0) {\n            throw new Error('División por cero no permitida');\n        }\n        return a / b;\n    } catch (error) {\n        console.log('Error matemático:', error.message);\n        return null;\n    }\n}",
                                    "const dividir = (a, b) => {\n    try {\n        if (b === 0) throw new Error('División por cero no permitida');\n        return a / b;\n    } catch (error) {\n        console.log('Error matemático:', error.message);\n        return null;\n    }\n};"
                                ]
                            }
                        ]
                    },
                    {
                        id: 7,
                        title: "Método forEach",
                        questions: [
                            {
                                id: 1,
                                question: "Usa forEach para imprimir cada elemento de un array de frutas",
                                answer: "let frutas = ['manzana', 'banana', 'naranja'];\nfrutas.forEach(function(fruta, indice) {\n    console.log(\`\${indice + 1}. \${fruta}\`);\n});",
                                validAnswers: [
                                    "let frutas = ['manzana', 'banana', 'naranja'];\nfrutas.forEach(function(fruta, indice) {\n    console.log(\`\${indice + 1}. \${fruta}\`);\n});",
                                    "let frutas = ['manzana', 'banana', 'naranja'];\nfrutas.forEach((fruta, indice) => {\n    console.log(\`\${indice + 1}. \${fruta}\`);\n});"
                                ]
                            },
                            {
                                id: 2,
                                question: "Usa forEach para sumar todos los elementos de un array numérico",
                                answer: "let numeros = [10, 20, 30, 40];\nlet suma = 0;\nnumeros.forEach(numero => {\n    suma += numero;\n});\nconsole.log(suma); // 100",
                                validAnswers: [
                                    "let numeros = [10, 20, 30, 40];\nlet suma = 0;\nnumeros.forEach(numero => {\n    suma += numero;\n});\nconsole.log(suma); // 100",
                                    "var numeros = [10, 20, 30, 40];\nvar suma = 0;\nnumeros.forEach(numero => suma += numero);\nconsole.log(suma); // 100"
                                ]
                            }
                        ]
                    }
                ]
            },
            {
                id: 2,
                title: "Operadores",
                questions: [
                    {
                        id: 1,
                        question: "Calcula el resultado de (15 % 4) y almacénalo en una variable",
                        answer: "let resultado = 15 % 4;",
                        validAnswers: ["let resultado = 15 % 4;", "var resultado = 15 % 4;", "const resultado = 15 % 4;"]
                    },
                    {
                        id: 2,
                        question: "Usa el operador de asignación += para incrementar un valor en 5",
                        answer: "let valor = 10; valor += 5;",
                        validAnswers: [
                            "let valor = 10; valor += 5;",
                            "var valor = 10; valor += 5;",
                            "let valor = 0; valor += 5;",
                            "var valor = 0; valor += 5;"
                        ]
                    },
                    {
                        id: 3,
                        question: "Compara si '5' == 5 y '5' === 5, explica la diferencia",
                        answer: "console.log('5' == 5); // true (igualdad débil)\nconsole.log('5' === 5); // false (igualdad estricta)",
                        validAnswers: [
                            "console.log('5' == 5); // true (igualdad débil)\nconsole.log('5' === 5); // false (igualdad estricta)",
                            "console.log('5' == 5); // true\nconsole.log('5' === 5); // false"
                        ]
                    },
                    {
                        id: 4,
                        question: "Evalúa la expresión: (true && false) || true",
                        answer: "let resultado = (true && false) || true; // true",
                        validAnswers: [
                            "let resultado = (true && false) || true; // true",
                            "var resultado = (true && false) || true; // true",
                            "const resultado = (true && false) || true; // true",
                            "console.log((true && false) || true); // true"
                        ]
                    },
                    {
                        id: 5,
                        question: "Usa el operador ternario para asignar 'adulto' o 'menor' basado en una edad",
                        answer: "let edad = 18;\nlet categoria = edad >= 18 ? 'adulto' : 'menor';",
                        validAnswers: [
                            "let edad = 18;\nlet categoria = edad >= 18 ? 'adulto' : 'menor';",
                            "var edad = 18;\nvar categoria = edad >= 18 ? 'adulto' : 'menor';",
                            "const edad = 18;\nconst categoria = edad >= 18 ? 'adulto' : 'menor';"
                        ]
                    }
                ]
            },
            {
                id: 3,
                title: "Condicionales",
                questions: [
                    {
                        id: 1,
                        question: "Crea un condicional que verifique si un número es positivo, negativo o cero",
                        answer: "let numero = 5;\nif (numero > 0) {\n    console.log('Positivo');\n} else if (numero < 0) {\n    console.log('Negativo');\n} else {\n    console.log('Cero');\n}",
                        validAnswers: [
                            "let numero = 5;\nif (numero > 0) {\n    console.log('Positivo');\n} else if (numero < 0) {\n    console.log('Negativo');\n} else {\n    console.log('Cero');\n}",
                            "var numero = 5;\nif (numero > 0) {\n    console.log('Positivo');\n} else if (numero < 0) {\n    console.log('Negativo');\n} else {\n    console.log('Cero');\n}"
                        ]
                    },
                    {
                        id: 2,
                        question: "Escribe un if/else que determine si una persona puede votar (mayor de 18 años)",
                        answer: "let edad = 20;\nif (edad >= 18) {\n    console.log('Puede votar');\n} else {\n    console.log('No puede votar');\n}",
                        validAnswers: [
                            "let edad = 20;\nif (edad >= 18) {\n    console.log('Puede votar');\n} else {\n    console.log('No puede votar');\n}",
                            "var edad = 20;\nif (edad >= 18) {\n    console.log('Puede votar');\n} else {\n    console.log('No puede votar');\n}"
                        ]
                    },
                    {
                        id: 3,
                        question: "Crea un condicional anidado para verificar acceso a contenido según edad y suscripción",
                        answer: "let edad = 25;\nlet tieneSuscripcion = true;\nif (edad >= 18) {\n    if (tieneSuscripcion) {\n        console.log('Acceso permitido');\n    } else {\n        console.log('Necesita suscripción');\n    }\n} else {\n    console.log('Edad insuficiente');\n}",
                        validAnswers: [
                            "let edad = 25;\nlet tieneSuscripcion = true;\nif (edad >= 18) {\n    if (tieneSuscripcion) {\n        console.log('Acceso permitido');\n    } else {\n        console.log('Necesita suscripción');\n    }\n} else {\n    console.log('Edad insuficiente');\n}",
                            "var edad = 25;\nvar tieneSuscripcion = true;\nif (edad >= 18) {\n    if (tieneSuscripcion) {\n        console.log('Acceso permitido');\n    } else {\n        console.log('Necesita suscripción');\n    }\n} else {\n    console.log('Edad insuficiente');\n}"
                        ]
                    },
                    {
                        id: 4,
                        question: "Usa else if para asignar calificación (A, B, C, D, F) según puntuación",
                        answer: "let puntuacion = 85;\nlet calificacion;\nif (puntuacion >= 90) {\n    calificacion = 'A';\n} else if (puntuacion >= 80) {\n    calificacion = 'B';\n} else if (puntuacion >= 70) {\n    calificacion = 'C';\n} else if (puntuacion >= 60) {\n    calificacion = 'D';\n} else {\n    calificacion = 'F';\n}",
                        validAnswers: [
                            "let puntuacion = 85;\nlet calificacion;\nif (puntuacion >= 90) {\n    calificacion = 'A';\n} else if (puntuacion >= 80) {\n    calificacion = 'B';\n} else if (puntuacion >= 70) {\n    calificacion = 'C';\n} else if (puntuacion >= 60) {\n    calificacion = 'D';\n} else {\n    calificacion = 'F';\n}",
                            "var puntuacion = 85;\nvar calificacion;\nif (puntuacion >= 90) {\n    calificacion = 'A';\n} else if (puntuacion >= 80) {\n    calificacion = 'B';\n} else if (puntuacion >= 70) {\n    calificacion = 'C';\n} else if (puntuacion >= 60) {\n    calificacion = 'D';\n} else {\n    calificacion = 'F';\n}"
                        ]
                    },
                    {
                        id: 5,
                        question: "Escribe un condicional que verifique si un año es bisiesto",
                        answer: "let año = 2024;\nif ((año % 4 === 0 && año % 100 !== 0) || año % 400 === 0) {\n    console.log('Es bisiesto');\n} else {\n    console.log('No es bisiesto');\n}",
                        validAnswers: [
                            "let año = 2024;\nif ((año % 4 === 0 && año % 100 !== 0) || año % 400 === 0) {\n    console.log('Es bisiesto');\n} else {\n    console.log('No es bisiesto');\n}",
                            "var año = 2024;\nif ((año % 4 === 0 && año % 100 !== 0) || año % 400 === 0) {\n    console.log('Es bisiesto');\n} else {\n    console.log('No es bisiesto');\n}"
                        ]
                    }
                ]
            },
            {
                id: 4,
                title: "Funciones",
                questions: [
                    {
                        id: 1,
                        question: "Crea una función que calcule el área de un rectángulo (base × altura)",
                        answer: "function areaRectangulo(base, altura) {\n    return base * altura;\n}",
                        validAnswers: [
                            "function areaRectangulo(base, altura) {\n    return base * altura;\n}",
                            "const areaRectangulo = (base, altura) => base * altura;",
                            "let areaRectangulo = function(base, altura) {\n    return base * altura;\n};"
                        ]
                    },
                    {
                        id: 2,
                        question: "Crea una función que determine si un número es primo",
                        answer: "function esPrimo(num) {\n    if (num <= 1) return false;\n    for (let i = 2; i < num; i++) {\n        if (num % i === 0) return false;\n    }\n    return true;\n}",
                        validAnswers: [
                            "function esPrimo(num) {\n    if (num <= 1) return false;\n    for (let i = 2; i < num; i++) {\n        if (num % i === 0) return false;\n    }\n    return true;\n}",
                            "const esPrimo = (num) => {\n    if (num <= 1) return false;\n    for (let i = 2; i < num; i++) {\n        if (num % i === 0) return false;\n    }\n    return true;\n};"
                        ]
                    },
                    {
                        id: 3,
                        question: "Implementa una función que cuente las vocales en una cadena de texto",
                        answer: "function contarVocales(texto) {\n    let vocales = 'aeiouAEIOU';\n    let contador = 0;\n    for (let letra of texto) {\n        if (vocales.includes(letra)) contador++;\n    }\n    return contador;\n}",
                        validAnswers: [
                            "function contarVocales(texto) {\n    let vocales = 'aeiouAEIOU';\n    let contador = 0;\n    for (let letra of texto) {\n        if (vocales.includes(letra)) contador++;\n    }\n    return contador;\n}",
                            "const contarVocales = (texto) => {\n    let vocales = 'aeiouAEIOU';\n    let contador = 0;\n    for (let letra of texto) {\n        if (vocales.includes(letra)) contador++;\n    }\n    return contador;\n};"
                        ]
                    },
                    {
                        id: 4,
                        question: "Escribe una función que genere un número aleatorio entre min y max",
                        answer: "function numeroAleatorio(min, max) {\n    return Math.floor(Math.random() * (max - min + 1)) + min;\n}",
                        validAnswers: [
                            "function numeroAleatorio(min, max) {\n    return Math.floor(Math.random() * (max - min + 1)) + min;\n}",
                            "const numeroAleatorio = (min, max) => {\n    return Math.floor(Math.random() * (max - min + 1)) + min;\n};"
                        ]
                    },
                    {
                        id: 5,
                        question: "Crea una función llamada saludar que acepte un parámetro, nombre, y devuelva una cadena de texto que diga 'Hola, [nombre]!'.",
                        answer: "function saludar(nombre) {\n    return `Hola, ${nombre}!`;\n}",
                        validAnswers: [
                            "function saludar(nombre) {\n    return `Hola, ${nombre}!`;\n}",
                            "const saludar = (nombre) => `Hola, ${nombre}!`;",
                            "let saludar = function(nombre) {\n    return `Hola, ${nombre}!`;\n};"
                        ]
                    }
                ]
            }
        ];

        const quizData = [
            {
                id: 1,
                question: "¿Qué es una variable en JavaScript?",
                options: [
                    "Un espacio de memoria con un nombre simbólico que almacena un valor",
                    "Un tipo de dato específico",
                    "Una función que almacena valores",
                    "Un operador de comparación"
                ],
                correct: 0
            },
            {
                id: 2,
                question: "¿Cuál de estos NO es un tipo de dato primitivo en JavaScript?",
                options: [
                    "String",
                    "Number",
                    "Boolean",
                    "Array"
                ],
                correct: 3
            },
            {
                id: 3,
                question: "¿Qué operador se utiliza para la igualdad estricta en JavaScript?",
                options: [
                    "==",
                    "===",
                    "=",
                    "!="
                ],
                correct: 1
            },
            {
                id: 4,
                question: "¿Qué devuelve typeof null en JavaScript?",
                options: [
                    "null",
                    "undefined",
                    "object",
                    "number"
                ],
                correct: 2
            },
            {
                id: 5,
                question: "¿Cuál es la forma correcta de declarar una constante en JavaScript?",
                options: [
                    "var constante = 5;",
                    "let constante = 5;",
                    "const constante = 5;",
                    "constant constante = 5;"
                ],
                correct: 2
            },
            {
                id: 6,
                question: "¿Qué método se utiliza para agregar un elemento al final de un array?",
                options: [
                    "push()",
                    "pop()",
                    "shift()",
                    "unshift()"
                ],
                correct: 0
            },
            {
                id: 7,
                question: "¿Qué hace el operador ternario en JavaScript?",
                options: [
                    "Realiza operaciones matemáticas",
                    "Evalúa una condición y devuelve un valor basado en el resultado",
                    "Concatena strings",
                    "Compara dos valores"
                ],
                correct: 1
            },
            {
                id: 8,
                question: "¿Cuál es la diferencia entre == y === en JavaScript?",
                options: [
                    "No hay diferencia",
                    "== compara valor y tipo, === solo valor",
                    "== compara valor, === compara valor y tipo",
                    "== compara tipo, === compara valor"
                ],
                correct: 2
            },
            {
                id: 9,
                question: "¿Qué palabra clave se utiliza para declarar una función en JavaScript?",
                options: [
                    "function",
                    "def",
                    "func",
                    "method"
                ],
                correct: 0
            },
            {
                id: 10,
                question: "¿Qué devuelve una función si no tiene una declaración return?",
                options: [
                    "null",
                    "0",
                    "undefined",
                    "false"
                ],
                correct: 2
            },
            {
                id: 11,
                question: "¿Qué método se utiliza para convertir un string a número entero?",
                options: [
                    "Number()",
                    "parseInt()",
                    "parseFloat()",
                    "toInteger()"
                ],
                correct: 1
            },
            {
                id: 12,
                question: "¿Qué es el hoisting en JavaScript?",
                options: [
                    "Un método para elevar elementos en el DOM",
                    "El comportamiento de mover declaraciones al inicio del scope",
                    "Una función para ordenar arrays",
                    "Un operador para comparar valores"
                ],
                correct: 1
            },
            {
                id: 13,
                question: "¿Qué representa this en JavaScript?",
                options: [
                    "La función actual",
                    "El objeto global",
                    "El objeto que posee el código que se está ejecutando",
                    "El valor nulo"
                ],
                correct: 2
            },
            {
                id: 14,
                question: "¿Cuál es la forma correcta de crear un objeto en JavaScript?",
                options: [
                    "let obj = [];",
                    "let obj = {};",
                    "let obj = ();",
                    "let obj = <>;"
                ],
                correct: 1
            },
            {
                id: 15,
                question: "¿Qué método se utiliza para iterar sobre los elementos de un array?",
                options: [
                    "for()",
                    "while()",
                    "forEach()",
                    "loop()"
                ],
                correct: 2
            },
            {
                id: 16,
                question: "¿Qué es una closure en JavaScript?",
                options: [
                    "Una función que tiene acceso al scope de su función externa",
                    "Un método para cerrar ventanas",
                    "Un tipo de dato",
                    "Un operador lógico"
                ],
                correct: 0
            },
            {
                id: 17,
                question: "¿Qué hace el método Array.map()?",
                options: [
                    "Filtra elementos de un array",
                    "Crea un nuevo array con los resultados de aplicar una función a cada elemento",
                    "Ordena los elementos de un array",
                    "Invierte el orden de los elementos de un array"
                ],
                correct: 1
            },
            {
                id: 18,
                question: "¿Qué es el DOM en JavaScript?",
                options: [
                    "Un modelo de objetos para representar documentos HTML",
                    "Un tipo de dato",
                    "Un método para manipular arrays",
                    "Un operador de comparación"
                ],
                correct: 0
            },
            {
                id: 19,
                question: "¿Qué palabra clave se utiliza para crear una clase en JavaScript?",
                options: [
                    "class",
                    "function",
                    "object",
                    "prototype"
                ],
                correct: 0
            },
            {
                id: 20,
                question: "¿Qué método se utiliza para eliminar el último elemento de un array?",
                options: [
                    "push()",
                    "pop()",
                    "shift()",
                    "unshift()"
                ],
                correct: 1
            },
            // Agregado de mas questions
            {
                id: 21,
                question: "¿Qué palabra clave se usa en un switch para definir el caso por defecto?",
                options: [
                    "default",
                    "else",
                    "case",
                    "break"
                ],
                correct: 0
            },
            {
                id: 22,
                question: "¿Qué bloque se ejecuta siempre en un try-catch, haya o no error?",
                options: [
                    "try",
                    "catch",
                    "finally",
                    "always"
                ],
                correct: 2
            },
            {
                id: 23,
                question: "¿Qué método de array ejecuta una función para cada elemento sin crear un nuevo array?",
                options: [
                    "map()",
                    "filter()",
                    "forEach()",
                    "reduce()"
                ],
                correct: 2
            },
            {
                id: 24,
                question: "¿Qué hace la palabra clave 'break' en una estructura switch?",
                options: [
                    "Detiene la ejecución del programa",
                    "Sale del bloque switch actual",
                    "Reinicia el switch",
                    "Continúa con el siguiente caso"
                ],
                correct: 1
            },
            {
                id: 25,
                question: "¿Qué recibe como parámetro la función en un forEach?",
                options: [
                    "Solo el elemento actual",
                    "El elemento actual y el índice",
                    "El elemento, índice y el array completo",
                    "Solo el índice"
                ],
                correct: 2
            }
        ];

        // carrito.js
        const carritoCode = `// Esta clase simula un carrito de compras con todas las funcionalidades básicas necesarias

class Carrito {
    constructor() {
        this.productos = []; // Array para almacenar los productos como objetos
        this.historialCompras = []; // Array para guardar el historial de compras
    }

    // Método para formatear el total como moneda argentina
    calcularTotalFormateado() {
        const total = this.calcularTotal();
        // Intl.NumberFormat formatea números como moneda
        return new Intl.NumberFormat('es-AR', {
            style: 'currency',
            currency: 'ARS'
        }).format(total);
    }

    // NUEVO MÉTODO: Finalizar compra y reiniciar el carrito
    finalizarCompra() {
        // Validar que el carrito no esté vacío
        if (this.productos.length === 0) {
            this.mostrarMensaje("El carrito está vacío. Agrega productos antes de comprar.", "error");
            return false;
        }

        // Crear objeto de compra para el historial
        const compra = {
            fecha: new Date().toLocaleString('es-AR'),
            productos: [...this.productos], // Copia de los productos
            total: this.calcularTotal(),
            id: Date.now() // ID único basado en timestamp
        };

        // Guardar en el historial
        this.historialCompras.push(compra);

        // Mostrar resumen de compra
        this.mostrarResumenCompra(compra);

        // Reiniciar el carrito
        const productosComprados = [...this.productos];
        this.productos = [];
        
        this.mostrarMensaje("¡Compra realizada exitosamente! El carrito se ha reiniciado.", "exito");
        this.actualizarUI();
        
        return compra;
    }

    // NUEVO MÉTODO: Mostrar resumen de compra en modal
    mostrarResumenCompra(compra) {
        const modal = document.getElementById('modal-compra');
        const resumenDiv = document.getElementById('resumen-compra');
        
        // Construir el HTML del resumen
        let resumenHTML = \`
            <div class="resumen-fecha"><strong>Fecha:</strong> \${compra.fecha}</div>
            <div class="resumen-productos" style="margin: 15px 0;">
                <strong>Productos comprados:</strong>
        \`;
        
        compra.productos.forEach(producto => {
            const subtotal = producto.precio * producto.cantidad;
            resumenHTML += \`
                <div class="resumen-item">
                    <span>\${producto.nombre} x\${producto.cantidad}</span>
                    <span>\$\${subtotal}</span>
                </div>
            \`;
        });
        
        resumenHTML += \`
            </div>
            <div class="resumen-total">
                <span>Total:</span>
                <span class="monto">\${this.calcularTotalFormateado()}</span>
            </div>
        \`;
        
        resumenDiv.innerHTML = resumenHTML;
        modal.style.display = 'block';
    }

    // NUEVO MÉTODO: Obtener historial de compras
    obtenerHistorialCompras() {
        return this.historialCompras;
    }

    // NUEVO MÉTODO: Cerrar modal de compra
    cerrarModalCompra() {
        const modal = document.getElementById('modal-compra');
        modal.style.display = 'none';
    }

    // Método para agregar productos con validaciones
    agregarProducto(producto) {
        // Validación: el producto debe tener nombre, precio y cantidad
        if (!producto.nombre || !producto.precio || !producto.cantidad) {
            this.mostrarMensaje("Producto inválido: debe tener nombre, precio y cantidad", "error");
            return false; // Retorna false si la validación falla
        }
        
        // Buscar si el producto ya existe en el carrito por su nombre
        const productoExistente = this.productos.find(p => p.nombre === producto.nombre);
        if (productoExistente) {
            this.mostrarMensaje(\`El producto "\${producto.nombre}" ya existe en el carrito. Use actualizarCantidad() para modificarlo.\`, "error");
            return false; // Evita duplicados
        }
        
        // Agregar el producto al array de productos
        this.productos.push(producto);
        this.mostrarMensaje(\`\${producto.nombre} agregado al carrito.\`, "exito");
        this.actualizarUI();
        return true; // Retorna true cuando el producto se agrega exitosamente
    }

    // Método para eliminar productos buscando por nombre
    eliminarProducto(nombreProducto) {
        // findIndex busca la posición del producto en el array
        const indice = this.productos.findIndex(p => p.nombre === nombreProducto);
        if (indice === -1) { // -1 significa que no se encontró
            this.mostrarMensaje(\`Producto "\${nombreProducto}" no encontrado en el carrito.\`, "error");
            return false;
        }
        
        // splice elimina 1 elemento en la posición encontrada
        const productoEliminado = this.productos.splice(indice, 1)[0];
        this.mostrarMensaje(\`Producto "\${productoEliminado.nombre}" eliminado del carrito.\`, "exito");
        this.actualizarUI();
        return true;
    }

    // Método para actualizar la cantidad de un producto existente
    actualizarCantidad(nombreProducto, nuevaCantidad) {
        // Buscar el producto por nombre
        const producto = this.productos.find(p => p.nombre === nombreProducto);
        if (!producto) {
            this.mostrarMensaje(\`Producto "\${nombreProducto}" no encontrado en el carrito.\`, "error");
            return false;
        }
        
        // Validar que la nueva cantidad sea válida
        if (nuevaCantidad <= 0) {
            this.mostrarMensaje("La cantidad debe ser mayor a 0. Use eliminarProducto() para removerlo.", "error");
            return false;
        }
        
        // Guardar la cantidad anterior para mostrar en el mensaje
        const cantidadAnterior = producto.cantidad;
        producto.cantidad = nuevaCantidad; // Actualizar la cantidad
        this.mostrarMensaje(\`Cantidad de "\${nombreProducto}" actualizada de \${cantidadAnterior} a \${nuevaCantidad}.\`, "exito");
        this.actualizarUI();
        return true;
    }

    // Método para calcular el total sin formatear
    calcularTotal() {
        let total = 0;
        // forEach recorre cada producto y suma precio * cantidad
        this.productos.forEach(p => {
            total += p.precio * p.cantidad; // Subtotal de cada producto
        });
        return total; // Retorna el número total
    }

    // Método para mostrar un resumen completo del carrito
    mostrarCarrito() {
        if (this.productos.length === 0) {
            console.log("El carrito está vacío.");
            return; // Sale del método si no hay productos
        }
        
        console.log("--- RESUMEN DEL CARRITO ---");
        // forEach con índice para numerar los productos
        this.productos.forEach((producto, index) => {
            const subtotal = producto.precio * producto.cantidad;
            console.log(\`\${index + 1}. \${producto.nombre} - \$\${producto.precio} x \${producto.cantidad} = \$\${subtotal}\`);
        });
        console.log(\`TOTAL: \${this.calcularTotalFormateado()}\`);
    }

    // Método para vaciar completamente el carrito
    vaciarCarrito() {
        this.productos = []; // Asigna un array vacío
        this.mostrarMensaje("Carrito vaciado.", "exito");
        this.actualizarUI();
    }

    // Método para mostrar mensajes en la interfaz
    mostrarMensaje(mensaje, tipo = "info") {
        const mensajesDiv = document.getElementById('mensajes');
        const mensajeElement = document.createElement('div');
        mensajeElement.className = \`mensaje \${tipo}\`;
        mensajeElement.textContent = mensaje;
        
        mensajesDiv.appendChild(mensajeElement);
        
        // Eliminar el mensaje después de 3 segundos
        setTimeout(() => {
            mensajeElement.remove();
        }, 3000);
    }

    // Método para actualizar la interfaz de usuario
    actualizarUI() {
        const carritoItems = document.getElementById('carrito-items');
        const contadorProductos = document.getElementById('contador-productos');
        const totalCarrito = document.getElementById('total-carrito');
        
        // Actualizar contador de productos
        contadorProductos.textContent = this.productos.length;
        
        // Actualizar total
        totalCarrito.textContent = this.calcularTotalFormateado();
        
        // Limpiar y actualizar items del carrito
        carritoItems.innerHTML = '';
        
        if (this.productos.length === 0) {
            carritoItems.innerHTML = '<p class="carrito-vacio">El carrito está vacío</p>';
            return;
        }
        
        this.productos.forEach(producto => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'item-carrito';
            itemDiv.innerHTML = \`
                <div class="item-info">
                    <h4>\${producto.nombre}</h4>
                    <div class="item-precio">\$\${producto.precio} c/u</div>
                </div>
                <div class="item-cantidad">
                    <button class="btn-cantidad" onclick="miCarrito.actualizarCantidad('\${producto.nombre}', \${producto.cantidad - 1})">-</button>
                    <span class="cantidad-numero">\${producto.cantidad}</span>
                    <button class="btn-cantidad" onclick="miCarrito.actualizarCantidad('\${producto.nombre}', \${producto.cantidad + 1})">+</button>
                </div>
                <button class="btn-eliminar" onclick="miCarrito.eliminarProducto('\${producto.nombre}')">Eliminar</button>
            \`;
            carritoItems.appendChild(itemDiv);
        });
    }
}`;
// app.js
        const appCode = `// Inicializar el carrito
let miCarrito = new Carrito();

// Productos disponibles en la tienda
const productosDisponibles = [
    { nombre: "Laptop Gaming", precio: 1500, cantidad: 1, stock: 10 },
    { nombre: "Mouse Inalámbrico", precio: 50, cantidad: 1, stock: 25 },
    { nombre: "Teclado Mecánico", precio: 120, cantidad: 1, stock: 15 },
    { nombre: "Monitor 24\\"", precio: 300, cantidad: 1, stock: 8 },
    { nombre: "Auriculares Bluetooth", precio: 80, cantidad: 1, stock: 20 },
    { nombre: "Tablet 10\\"", precio: 400, cantidad: 1, stock: 12 }
];

// Función para cargar los productos en la interfaz
function cargarProductos() {
    const productosGrid = document.getElementById('productos-grid');
    
    productosDisponibles.forEach(producto => {
        const productoCard = document.createElement('div');
        productoCard.className = 'producto-card';
        productoCard.innerHTML = \`
            <h3>\${producto.nombre}</h3>
            <div class="producto-precio">\$\${producto.precio}</div>
            <div class="producto-stock">Stock disponible: \${producto.stock}</div>
            <button class="btn-agregar" onclick="agregarAlCarrito('\${producto.nombre}')">
                Agregar al Carrito
            </button>
        \`;
        productosGrid.appendChild(productoCard);
    });
}

// Función para agregar productos al carrito
function agregarAlCarrito(nombreProducto) {
    const producto = productosDisponibles.find(p => p.nombre === nombreProducto);
    if (producto) {
        // Crear una copia del producto para agregar al carrito
        const productoParaCarrito = {
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1
        };
        miCarrito.agregarProducto(productoParaCarrito);
    }
}

// Evento para vaciar el carrito
document.getElementById('vaciar-carrito').addEventListener('click', () => {
    miCarrito.vaciarCarrito();
});

// NUEVO EVENTO: Finalizar compra
document.getElementById('comprar-carrito').addEventListener('click', () => {
    miCarrito.finalizarCompra();
});

// NUEVO EVENTO: Cerrar modal
document.querySelector('.close-modal').addEventListener('click', () => {
    miCarrito.cerrarModalCompra();
});

// NUEVO EVENTO: Confirmar compra (cerrar modal)
document.getElementById('confirmar-compra').addEventListener('click', () => {
    miCarrito.cerrarModalCompra();
});

// NUEVO EVENTO: Cerrar modal haciendo click fuera
window.addEventListener('click', (event) => {
    const modal = document.getElementById('modal-compra');
    if (event.target === modal) {
        miCarrito.cerrarModalCompra();
    }
});

// Inicializar la aplicación cuando se carga la página
document.addEventListener('DOMContentLoaded', () => {
    cargarProductos();
    miCarrito.actualizarUI();
    
    // Ejemplo de uso automático para demostración
    setTimeout(() => {
        miCarrito.mostrarMensaje("¡Bienvenido a tu carrito de compras! Agrega productos para comenzar.", "exito");
    }, 1000);
});`;

        // Estado de la aplicación
        let currentExercise = null;
        let currentQuizQuestion = 0;
        let quizAnswers = [];
        let quizTimeLeft = 20 * 60; // 20 minutos en segundos
        let quizTimer = null;

        // Inicialización de la aplicación
        document.addEventListener('DOMContentLoaded', function() {
            // Cargar teoría
            loadTheory();
            
            // Cargar ejercicios
            loadExercises();
            
            // Cargar quiz
            loadQuiz();
            
            // Cargar código del carrito
            loadCarritoCode();
            
            // Configurar eventos
            setupEventListeners();
        });

        // Cargar contenido de teoría
        function loadTheory() {
            const theoryContent = document.querySelector('.theory-content');
            theoryData.forEach(topic => {
                const topicElement = document.createElement('div');
                topicElement.className = 'topic';
                topicElement.innerHTML = `
                    <h3>${topic.title}</h3>
                    <p>${topic.content}</p>
                    <div class="code-example">
                        <pre><code>${topic.example}</code></pre>
                    </div>
                `;
                theoryContent.appendChild(topicElement);
            });
        }

        // Cargar ejercicios
        function loadExercises() {
            const exerciseList = document.querySelector('.exercise-list');
            exercisesData.forEach(category => {
                const categoryElement = document.createElement('div');
                categoryElement.className = 'exercise-category';
                categoryElement.innerHTML = `<h3>${category.title}</h3>`;
                
                category.questions.forEach(question => {
                    const questionElement = document.createElement('div');
                    questionElement.className = 'exercise-item';
                    questionElement.dataset.id = question.id;
                    questionElement.dataset.category = category.id;
                    questionElement.innerHTML = `
                        <p>${question.question}</p>
                    `;
                    categoryElement.appendChild(questionElement);
                });
                
                exerciseList.appendChild(categoryElement);
            });
        }

        // Cargar quiz
        function loadQuiz() {
            // Solo cargamos las primeras 20 preguntas para el quiz
            const currentQuizQuestions = quizData.slice(0, 20);
            displayQuizQuestion(currentQuizQuestions[0], 0);
            
            // Inicializar array de respuestas
            quizAnswers = new Array(currentQuizQuestions.length).fill(null);
        }

        // Mostrar pregunta del quiz
        function displayQuizQuestion(question, index) {
            const quizContent = document.querySelector('.quiz-content');
            quizContent.innerHTML = `
                <div class="question">
                    <h3>${question.question}</h3>
                </div>
                <div class="options">
                    ${question.options.map((option, i) => `
                        <div class="option ${quizAnswers[index] === i ? 'selected' : ''}" data-index="${i}">
                            ${option}
                        </div>
                    `).join('')}
                </div>
            `;
            
            // Actualizar contador
            document.getElementById('question-counter').textContent = `Pregunta ${index + 1} de 20`;
            
            // Agregar eventos a las opciones
            document.querySelectorAll('.option').forEach(option => {
                option.addEventListener('click', function() {
                    // Deseleccionar todas las opciones
                    document.querySelectorAll('.option').forEach(opt => {
                        opt.classList.remove('selected');
                    });
                    
                    // Seleccionar la opción clickeada
                    this.classList.add('selected');
                    
                    // Guardar la respuesta
                    quizAnswers[index] = parseInt(this.dataset.index);
                });
            });
        }

        // Cargar código del carrito
        function loadCarritoCode() {
            document.getElementById('carrito-code').textContent = carritoCode;
            document.getElementById('app-code').textContent = appCode;
        }

        // Configurar event listeners
        function setupEventListeners() {
            // Navegación
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    // Remover clase active de todos los enlaces
                    document.querySelectorAll('.nav-link').forEach(l => {
                        l.classList.remove('active');
                    });
                    
                    // Agregar clase active al enlace clickeado
                    this.classList.add('active');
                    
                    // Ocultar todas las secciones
                    document.querySelectorAll('section').forEach(section => {
                        section.classList.remove('active');
                    });
                    
                    // Mostrar la sección correspondiente
                    const sectionId = this.dataset.section;
                    document.getElementById(sectionId).classList.add('active');
                });
            });
            
            // Tema oscuro/claro
            document.getElementById('theme-toggle').addEventListener('click', function() {
                document.body.classList.toggle('dark-mode');
                const icon = this.querySelector('i');
                if (document.body.classList.contains('dark-mode')) {
                    icon.classList.remove('fa-moon');
                    icon.classList.add('fa-sun');
                } else {
                    icon.classList.remove('fa-sun');
                    icon.classList.add('fa-moon');
                }
            });
            
            // Ejercicios - selección
            document.querySelectorAll('.exercise-item').forEach(item => {
                item.addEventListener('click', function() {
                    // Remover clase active de todos los ejercicios
                    document.querySelectorAll('.exercise-item').forEach(i => {
                        i.classList.remove('active');
                    });
                    
                    // Agregar clase active al ejercicio clickeado
                    this.classList.add('active');
                    
                    // Cargar el ejercicio seleccionado
                    const categoryId = this.dataset.category;
                    const questionId = this.dataset.id;
                    
                    const category = exercisesData.find(c => c.id == categoryId);
                    currentExercise = category.questions.find(q => q.id == questionId);
                    
                    // Actualizar la interfaz
                    document.getElementById('current-exercise-title').textContent = currentExercise.question;
                    document.getElementById('solution-input').value = '';
                });
            });
            
            // Ejercicios - verificar solución
            document.getElementById('check-solution').addEventListener('click', function() {
                if (!currentExercise) {
                    showNotification('Por favor, selecciona un ejercicio primero', 'error');
                    return;
                }
                
                const userSolution = document.getElementById('solution-input').value.trim();
                
                if (!userSolution) {
                    showNotification('Por favor, escribe tu solución', 'error');
                    return;
                }
                
                // Verificar si la solución es correcta
                let isCorrect = false;
                for (const validAnswer of currentExercise.validAnswers) {
                    if (userSolution === validAnswer.trim()) {
                        isCorrect = true;
                        break;
                    }
                }
                
                if (isCorrect) {
                    showNotification('¡Correcto! La solución es válida.', 'success');
                } else {
                    showNotification('La solución no es correcta. Intenta de nuevo.', 'error');
                }
            });
            
            // Ejercicios - limpiar solución
            document.getElementById('clear-solution').addEventListener('click', function() {
                document.getElementById('solution-input').value = '';
            });
            
            // Ejercicios - ver respuesta
            document.getElementById('show-answer').addEventListener('click', function() {
                if (!currentExercise) {
                    showNotification('Por favor, selecciona un ejercicio primero', 'error');
                    return;
                }
                
                document.getElementById('solution-input').value = currentExercise.answer;
            });
            
            // Quiz - navegación
            document.getElementById('prev-question').addEventListener('click', function() {
                if (currentQuizQuestion > 0) {
                    currentQuizQuestion--;
                    displayQuizQuestion(quizData[currentQuizQuestion], currentQuizQuestion);
                }
            });
            
            document.getElementById('next-question').addEventListener('click', function() {
                if (currentQuizQuestion < 19) {
                    currentQuizQuestion++;
                    displayQuizQuestion(quizData[currentQuizQuestion], currentQuizQuestion);
                }
            });
            
            // Quiz - finalizar
            document.getElementById('finish-quiz').addEventListener('click', function() {
                if (confirm('¿Estás seguro de que quieres finalizar el quiz?')) {
                    finishQuiz();
                }
            });
            
            // Quiz - temporizador
            startQuizTimer();
            
            // Copiar código
            document.querySelectorAll('.copy-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const codeId = this.dataset.code;
                    const codeElement = document.getElementById(codeId);
                    const codeText = codeElement.textContent;
                    
                    navigator.clipboard.writeText(codeText).then(() => {
                        showNotification('Código copiado al portapapeles', 'success');
                    }).catch(err => {
                        showNotification('Error al copiar el código', 'error');
                    });
                });
            });
            
            // Descargar PDF
            document.getElementById('download-pdf').addEventListener('click', function() {
                generatePDF();
            });
        }

        // Mostrar notificación
        function showNotification(message, type) {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            notification.className = `notification ${type} show`;
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }

        // Iniciar temporizador del quiz
        function startQuizTimer() {
            quizTimer = setInterval(() => {
                quizTimeLeft--;
                
                const minutes = Math.floor(quizTimeLeft / 60);
                const seconds = quizTimeLeft % 60;
                
                document.getElementById('timer').textContent = 
                    `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
                
                if (quizTimeLeft <= 0) {
                    clearInterval(quizTimer);
                    finishQuiz();
                }
            }, 1000);
        }

        // Finalizar quiz
        function finishQuiz() {
            clearInterval(quizTimer);
            
            // Calcular puntuación
            let correctAnswers = 0;
            const currentQuizQuestions = quizData.slice(0, 20);
            
            for (let i = 0; i < currentQuizQuestions.length; i++) {
                if (quizAnswers[i] === currentQuizQuestions[i].correct) {
                    correctAnswers++;
                }
            }
            
            const score = (correctAnswers / currentQuizQuestions.length) * 100;
            
            // Mostrar resultados
            const quizContent = document.querySelector('.quiz-content');
            quizContent.innerHTML = `
                <div class="quiz-results">
                    <h2>Resultados del Quiz</h2>
                    <p>Has completado el quiz con una puntuación de:</p>
                    <div class="score" style="font-size: 2rem; font-weight: bold; color: ${score >= 70 ? 'var(--success-color)' : 'var(--accent-color)'};">
                        ${score.toFixed(1)}%
                    </div>
                    <p>Respuestas correctas: ${correctAnswers} de ${currentQuizQuestions.length}</p>
                    <button class="btn btn-primary" id="restart-quiz">Reiniciar Quiz</button>
                </div>
            `;
            
            document.getElementById('restart-quiz').addEventListener('click', function() {
                // Reiniciar quiz
                currentQuizQuestion = 0;
                quizAnswers = new Array(20).fill(null);
                quizTimeLeft = 20 * 60;
                loadQuiz();
                startQuizTimer();
            });
        }

        // Generar PDF
        function generatePDF() {
            // Usamos html2canvas y jsPDF para generar el PDF
            const { jsPDF } = window.jspdf;
            
            // Crear un nuevo documento PDF
            const doc = new jsPDF();
            
            // Agregar contenido del PDF
            doc.setFontSize(20);
            doc.text("Aprendizaje de JavaScript", 20, 20);
            
            doc.setFontSize(12);
            let yPosition = 40;
            
            // Agregar teoría
            doc.setFontSize(16);
            doc.text("Teoría", 20, yPosition);
            yPosition += 10;
            
            theoryData.forEach(topic => {
                doc.setFontSize(14);
                doc.text(topic.title, 20, yPosition);
                yPosition += 8;
                
                doc.setFontSize(10);
                const theoryLines = doc.splitTextToSize(topic.content, 170);
                doc.text(theoryLines, 20, yPosition);
                yPosition += theoryLines.length * 5 + 5;
                
                // Si nos quedamos sin espacio, agregar una nueva página
                if (yPosition > 270) {
                    doc.addPage();
                    yPosition = 20;
                }
            });
            
            // Agregar ejercicios
            doc.addPage();
            yPosition = 20;
            doc.setFontSize(16);
            doc.text("Ejercicios Prácticos", 20, yPosition);
            yPosition += 10;
            
            exercisesData.forEach(category => {
                doc.setFontSize(14);
                doc.text(category.title, 20, yPosition);
                yPosition += 8;
                
                category.questions.forEach(question => {
                    doc.setFontSize(10);
                    const questionLines = doc.splitTextToSize(question.question, 170);
                    doc.text(questionLines, 20, yPosition);
                    yPosition += questionLines.length * 5 + 5;
                    
                    // Si nos quedamos sin espacio, agregar una nueva página
                    if (yPosition > 270) {
                        doc.addPage();
                        yPosition = 20;
                    }
                });
            });
            
            // Guardar el PDF
            doc.save("aprendizaje-javascript.pdf");
            showNotification('PDF generado y descargado', 'success');
        }

        
        // Función para descargar el proyecto completo
        function downloadProject() {
            // Crear una nueva instancia de JSZip
            const zip = new JSZip();
            
            // Crear estructura de carpetas (sin assets)
            const cssFolder = zip.folder("css");
            const jsFolder = zip.folder("js");
            
            // Contenido de index.html CORREGIDO (rutas directas)
            const indexHtmlContent = `<!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>🛒 Carrito de Compras</title>
            <link rel="stylesheet" href="css/styles.css">
        </head>
        <body>
            <div class="container">
                <header>
                    <h1>🛒 Mi Tienda Online</h1>
                    <p>Gestiona tus productos en el carrito de compras</p>
                </header>

                <div class="main-content">
                    <!-- Sección de productos disponibles -->
                    <section class="productos-section">
                        <h2>Productos Disponibles</h2>
                        <div class="productos-grid" id="productos-grid">
                            <!-- Los productos se cargan dinámicamente con JavaScript -->
                        </div>
                    </section>

                    <!-- Sección del carrito -->
                    <section class="carrito-section">
                        <h2>Tu Carrito</h2>
                        <div class="carrito-info">
                            <div class="carrito-header">
                                <span>Productos en carrito: <span id="contador-productos">0</span></span>
                                <div class="carrito-botones">
                                    <button id="vaciar-carrito" class="btn-vaciar">Vaciar Carrito</button>
                                    <button id="comprar-carrito" class="btn-comprar">Finalizar Compra</button>
                                </div>
                            </div>
                            <div class="carrito-items" id="carrito-items">
                                <!-- Los productos del carrito se cargan dinámicamente -->
                                <p class="carrito-vacio">El carrito está vacío</p>
                            </div>
                            <div class="carrito-total">
                                <strong>TOTAL: <span id="total-carrito">$0.00</span></strong>
                            </div>
                        </div>
                    </section>
                </div>

                <!-- Modal de confirmación de compra -->
                <div id="modal-compra" class="modal">
                    <div class="modal-content">
                        <span class="close-modal">&times;</span>
                        <h2>¡Compra Exitosa! 🎉</h2>
                        <div id="resumen-compra">
                            <!-- El resumen de la compra se carga aquí -->
                        </div>
                        <p class="mensaje-gracias">Gracias por tu compra. Tu pedido ha sido procesado correctamente.</p>
                        <button id="confirmar-compra" class="btn-confirmar">Aceptar</button>
                    </div>
                </div>

                <!-- Mensajes del sistema -->
                <div id="mensajes" class="mensajes"></div>
            </div>

            <script src="js/carrito.js"></script>
            <script src="js/app.js"></script>
        </body>
        </html>`;

            // Los contenidos de styles.css, carrito.js y app.js se mantienen igual
            const stylesCssContent = `/* Estilos generales */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            padding: 20px;
            color: #333;
        }

        /* ===== ESTILOS PARA IMÁGENES DE PRODUCTOS ===== */

        /* Contenedor de imagen del producto */
        .producto-imagen {
            width: 100%;
            height: 200px;
            overflow: hidden;
            border-radius: 10px 10px 0 0;
        }

        /* Imagen del producto */
        .producto-imagen img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            transition: transform 0.3s ease;
        }

        /* Efecto hover en la imagen */
        .producto-card:hover .producto-imagen img {
            transform: scale(1.05);
        }

        /* Ajustar el padding de la tarjeta para acomodar la imagen */
        .producto-card {
            background: #f8f9fa;
            border: 1px solid #e9ecef;
            border-radius: 10px;
            padding: 0; /* Cambiamos de 20px a 0 */
            transition: all 0.3s ease;
            overflow: hidden; /* Para que la imagen no se salga del borde redondeado */
        }

        /* Contenedor de información del producto */
        .producto-info {
            padding: 20px;
        }

        /* Ajustar márgenes para mejor espaciado */
        .producto-info h3 {
            color: #2c3e50;
            margin-bottom: 10px;
            font-size: 1.2rem;
        }

        .producto-precio {
            font-size: 1.3rem;
            font-weight: bold;
            color: #27ae60;
            margin: 10px 0;
        }

        .producto-stock {
            color: #7f8c8d;
            font-size: 0.9rem;
            margin-bottom: 15px;
        }
        /*---------------------------------------------------------------------------------*/
        .container {
            max-width: 1200px;
            margin: 0 auto;
            background: white;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            overflow: hidden;
        }

        /* Header */
        header {
            background: linear-gradient(135deg, #2c3e50, #34495e);
            color: white;
            padding: 30px;
            text-align: center;
        }

        header h1 {
            font-size: 2.5rem;
            margin-bottom: 10px;
        }

        header p {
            font-size: 1.1rem;
            opacity: 0.9;
        }

        /* Contenido principal */
        .main-content {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 30px;
            padding: 30px;
        }

        @media (max-width: 768px) {
            .main-content {
                grid-template-columns: 1fr;
            }
        }

        /* Sección de productos */
        .productos-section h2,
        .carrito-section h2 {
            color: #2c3e50;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 2px solid #3498db;
        }

        .productos-grid {
            display: grid;
            gap: 15px;
        }

        .producto-card {
            background: #f8f9fa;
            border: 1px solid #e9ecef;
            border-radius: 10px;
            padding: 20px;
            transition: all 0.3s ease;
        }

        .producto-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            border-color: #3498db;
        }

        .producto-card h3 {
            color: #2c3e50;
            margin-bottom: 10px;
        }

        .producto-precio {
            font-size: 1.3rem;
            font-weight: bold;
            color: #27ae60;
            margin: 10px 0;
        }

        .producto-stock {
            color: #7f8c8d;
            font-size: 0.9rem;
            margin-bottom: 15px;
        }

        .btn-agregar {
            background: linear-gradient(135deg, #3498db, #2980b9);
            color: white;
            border: none;
            padding: 10px 20px;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
            transition: all 0.3s ease;
            width: 100%;
        }

        .btn-agregar:hover {
            background: linear-gradient(135deg, #2980b9, #1f618d);
            transform: scale(1.05);
        }

        /* Sección del carrito */
        .carrito-info {
            background: #f8f9fa;
            border-radius: 10px;
            padding: 20px;
            border: 1px solid #e9ecef;
        }

        .carrito-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 1px solid #dee2e6;
        }

        .btn-vaciar {
            background: linear-gradient(135deg, #e74c3c, #c0392b);
            color: white;
            border: none;
            padding: 8px 15px;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
            transition: all 0.3s ease;
        }

        .btn-vaciar:hover {
            background: linear-gradient(135deg, #c0392b, #a93226);
        }

        .carrito-items {
            min-height: 200px;
        }

        .carrito-vacio {
            text-align: center;
            color: #7f8c8d;
            font-style: italic;
            padding: 40px 0;
        }

        .item-carrito {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 15px;
            background: white;
            border-radius: 8px;
            margin-bottom: 10px;
            border: 1px solid #e9ecef;
        }

        .item-info h4 {
            color: #2c3e50;
            margin-bottom: 5px;
        }

        .item-precio {
            color: #27ae60;
            font-weight: bold;
        }

        .item-cantidad {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .btn-cantidad {
            background: #3498db;
            color: white;
            border: none;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            cursor: pointer;
            font-weight: bold;
            transition: all 0.3s ease;
        }

        .btn-cantidad:hover {
            background: #2980b9;
        }

        .cantidad-numero {
            font-weight: bold;
            min-width: 30px;
            text-align: center;
        }

        .btn-eliminar {
            background: #e74c3c;
            color: white;
            border: none;
            padding: 5px 10px;
            border-radius: 5px;
            cursor: pointer;
            font-size: 0.8rem;
            transition: all 0.3s ease;
        }

        .btn-eliminar:hover {
            background: #c0392b;
        }

        .carrito-total {
            text-align: right;
            padding-top: 20px;
            border-top: 2px solid #3498db;
            margin-top: 20px;
            font-size: 1.3rem;
        }

        #total-carrito {
            color: #27ae60;
            font-size: 1.5rem;
        }

        /* Mensajes del sistema */
        .mensajes {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1000;
        }

        .mensaje {
            background: white;
            padding: 15px 20px;
            border-radius: 8px;
            margin-bottom: 10px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            border-left: 4px solid #3498db;
            animation: slideIn 0.3s ease;
        }

        .mensaje.exito {
            border-left-color: #27ae60;
        }

        .mensaje.error {
            border-left-color: #e74c3c;
        }

        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        /* Responsive */
        @media (max-width: 480px) {
            .container {
                margin: 10px;
                border-radius: 10px;
            }
            
            header {
                padding: 20px;
            }
            
            header h1 {
                font-size: 2rem;
            }
            
            .main-content {
                padding: 20px;
                gap: 20px;
            }
            
            .carrito-header {
                flex-direction: column;
                gap: 10px;
                align-items: flex-start;
            }
        }

        /* Botones del carrito */
        .carrito-botones {
            display: flex;
            gap: 10px;
        }

        .btn-comprar {
            background: linear-gradient(135deg, #27ae60, #219653);
            color: white;
            border: none;
            padding: 8px 15px;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
            transition: all 0.3s ease;
        }

        .btn-comprar:hover {
            background: linear-gradient(135deg, #219653, #1e8449);
        }

        .btn-comprar:disabled {
            background: #95a5a6;
            cursor: not-allowed;
            transform: none;
        }

        /* Modal de confirmación */
        .modal {
            display: none;
            position: fixed;
            z-index: 1000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
            animation: fadeIn 0.3s ease;
        }

        .modal-content {
            background-color: white;
            margin: 10% auto;
            padding: 30px;
            border-radius: 15px;
            width: 90%;
            max-width: 500px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            position: relative;
            animation: slideDown 0.3s ease;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes slideDown {
            from { 
                transform: translateY(-50px);
                opacity: 0;
            }
            to { 
                transform: translateY(0);
                opacity: 1;
            }
        }

        .close-modal {
            position: absolute;
            top: 15px;
            right: 20px;
            font-size: 1.5rem;
            cursor: pointer;
            color: #7f8c8d;
            transition: color 0.3s ease;
        }

        .close-modal:hover {
            color: #e74c3c;
        }

        .modal-content h2 {
            color: #27ae60;
            text-align: center;
            margin-bottom: 20px;
        }

        .btn-confirmar {
            background: linear-gradient(135deg, #3498db, #2980b9);
            color: white;
            border: none;
            padding: 12px 30px;
            border-radius: 5px;
            cursor: pointer;
            font-weight: bold;
            font-size: 1.1rem;
            transition: all 0.3s ease;
            width: 100%;
            margin-top: 20px;
        }

        .btn-confirmar:hover {
            background: linear-gradient(135deg, #2980b9, #1f618d);
            transform: scale(1.02);
        }

        .mensaje-gracias {
            text-align: center;
            color: #2c3e50;
            margin-top: 15px;
            font-size: 1.1rem;
        }

        /* Resumen de compra */
        .resumen-item {
            display: flex;
            justify-content: space-between;
            padding: 10px 0;
            border-bottom: 1px solid #ecf0f1;
        }

        .resumen-total {
            display: flex;
            justify-content: space-between;
            padding: 15px 0;
            border-top: 2px solid #3498db;
            font-size: 1.2rem;
            font-weight: bold;
            margin-top: 10px;
        }

        .resumen-total .monto {
            color: #27ae60;
        }`;

            // Contenido de carrito.js (se mantiene igual)
            const carritoJsContent = `// Esta clase simula un carrito de compras con todas las funcionalidades básicas necesarias

        class Carrito {
            constructor() {
                this.productos = []; // Array para almacenar los productos como objetos
                this.historialCompras = []; // Array para guardar el historial de compras
            }

            // Método para formatear el total como moneda argentina
            calcularTotalFormateado() {
                const total = this.calcularTotal();
                // Intl.NumberFormat formatea números como moneda
                return new Intl.NumberFormat('es-AR', {
                    style: 'currency',
                    currency: 'ARS'
                }).format(total);
            }

            // NUEVO MÉTODO: Finalizar compra y reiniciar el carrito
            finalizarCompra() {
                // Validar que el carrito no esté vacío
                if (this.productos.length === 0) {
                    this.mostrarMensaje("El carrito está vacío. Agrega productos antes de comprar.", "error");
                    return false;
                }

                // Crear objeto de compra para el historial
                const compra = {
                    fecha: new Date().toLocaleString('es-AR'),
                    productos: [...this.productos], // Copia de los productos
                    total: this.calcularTotal(),
                    id: Date.now() // ID único basado en timestamp
                };

                // Guardar en el historial
                this.historialCompras.push(compra);

                // Mostrar resumen de compra
                this.mostrarResumenCompra(compra);

                // Reiniciar el carrito
                const productosComprados = [...this.productos];
                this.productos = [];
                
                this.mostrarMensaje("¡Compra realizada exitosamente! El carrito se ha reiniciado.", "exito");
                this.actualizarUI();
                
                return compra;
            }

            // NUEVO MÉTODO: Mostrar resumen de compra en modal
            mostrarResumenCompra(compra) {
                const modal = document.getElementById('modal-compra');
                const resumenDiv = document.getElementById('resumen-compra');
                
                // Construir el HTML del resumen
                let resumenHTML = \`
                    <div class="resumen-fecha"><strong>Fecha:</strong> \${compra.fecha}</div>
                    <div class="resumen-productos" style="margin: 15px 0;">
                        <strong>Productos comprados:</strong>
                \`;
                
                compra.productos.forEach(producto => {
                    const subtotal = producto.precio * producto.cantidad;
                    resumenHTML += \`
                        <div class="resumen-item">
                            <span>\${producto.nombre} x\${producto.cantidad}</span>
                            <span>\$\${subtotal}</span>
                        </div>
                    \`;
                });
                
                resumenHTML += \`
                    </div>
                    <div class="resumen-total">
                        <span>Total:</span>
                        <span class="monto">\${this.calcularTotalFormateado()}</span>
                    </div>
                \`;
                
                resumenDiv.innerHTML = resumenHTML;
                modal.style.display = 'block';
            }

            // NUEVO MÉTODO: Obtener historial de compras
            obtenerHistorialCompras() {
                return this.historialCompras;
            }

            // NUEVO MÉTODO: Cerrar modal de compra
            cerrarModalCompra() {
                const modal = document.getElementById('modal-compra');
                modal.style.display = 'none';
            }

            // Método para agregar productos con validaciones
            agregarProducto(producto) {
                // Validación: el producto debe tener nombre, precio y cantidad
                if (!producto.nombre || !producto.precio || !producto.cantidad) {
                    this.mostrarMensaje("Producto inválido: debe tener nombre, precio y cantidad", "error");
                    return false; // Retorna false si la validación falla
                }
                
                // Buscar si el producto ya existe en el carrito por su nombre
                const productoExistente = this.productos.find(p => p.nombre === producto.nombre);
                if (productoExistente) {
                    this.mostrarMensaje(\`El producto "\${producto.nombre}" ya existe en el carrito. Use actualizarCantidad() para modificarlo.\`, "error");
                    return false; // Evita duplicados
                }
                
                // Agregar el producto al array de productos
                this.productos.push(producto);
                this.mostrarMensaje(\`\${producto.nombre} agregado al carrito.\`, "exito");
                this.actualizarUI();
                return true; // Retorna true cuando el producto se agrega exitosamente
            }

            // Método para eliminar productos buscando por nombre
            eliminarProducto(nombreProducto) {
                // findIndex busca la posición del producto en el array
                const indice = this.productos.findIndex(p => p.nombre === nombreProducto);
                if (indice === -1) { // -1 significa que no se encontró
                    this.mostrarMensaje(\`Producto "\${nombreProducto}" no encontrado en el carrito.\`, "error");
                    return false;
                }
                
                // splice elimina 1 elemento en la posición encontrada
                const productoEliminado = this.productos.splice(indice, 1)[0];
                this.mostrarMensaje(\`Producto "\${productoEliminado.nombre}" eliminado del carrito.\`, "exito");
                this.actualizarUI();
                return true;
            }

            // Método para actualizar la cantidad de un producto existente
            actualizarCantidad(nombreProducto, nuevaCantidad) {
                // Buscar el producto por nombre
                const producto = this.productos.find(p => p.nombre === nombreProducto);
                if (!producto) {
                    this.mostrarMensaje(\`Producto "\${nombreProducto}" no encontrado en el carrito.\`, "error");
                    return false;
                }
                
                // Validar que la nueva cantidad sea válida
                if (nuevaCantidad <= 0) {
                    this.mostrarMensaje("La cantidad debe ser mayor a 0. Use eliminarProducto() para removerlo.", "error");
                    return false;
                }
                
                // Guardar la cantidad anterior para mostrar en el mensaje
                const cantidadAnterior = producto.cantidad;
                producto.cantidad = nuevaCantidad; // Actualizar la cantidad
                this.mostrarMensaje(\`Cantidad de "\${nombreProducto}" actualizada de \${cantidadAnterior} a \${nuevaCantidad}.\`, "exito");
                this.actualizarUI();
                return true;
            }

            // Método para calcular el total sin formatear
            calcularTotal() {
                let total = 0;
                // forEach recorre cada producto y suma precio * cantidad
                this.productos.forEach(p => {
                    total += p.precio * p.cantidad; // Subtotal de cada producto
                });
                return total; // Retorna el número total
            }

            // Método para formatear el total como moneda argentina
            calcularTotalFormateado() {
                const total = this.calcularTotal();
                // Intl.NumberFormat formatea números como moneda
                return new Intl.NumberFormat('es-AR', {
                    style: 'currency',
                    currency: 'ARS'
                }).format(total);
            }

            // Método para mostrar un resumen completo del carrito
            mostrarCarrito() {
                if (this.productos.length === 0) {
                    console.log("El carrito está vacío.");
                    return; // Sale del método si no hay productos
                }
                
                console.log("--- RESUMEN DEL CARRITO ---");
                // forEach con índice para numerar los productos
                this.productos.forEach((producto, index) => {
                    const subtotal = producto.precio * producto.cantidad;
                    console.log(\`\${index + 1}. \${producto.nombre} - \$\${producto.precio} x \${producto.cantidad} = \$\${subtotal}\`);
                });
                console.log(\`TOTAL: \${this.calcularTotalFormateado()}\`);
            }

            // Método para vaciar completamente el carrito
            vaciarCarrito() {
                this.productos = []; // Asigna un array vacío
                this.mostrarMensaje("Carrito vaciado.", "exito");
                this.actualizarUI();
            }

            // Método para mostrar mensajes en la interfaz
            mostrarMensaje(mensaje, tipo = "info") {
                const mensajesDiv = document.getElementById('mensajes');
                const mensajeElement = document.createElement('div');
                mensajeElement.className = \`mensaje \${tipo}\`;
                mensajeElement.textContent = mensaje;
                
                mensajesDiv.appendChild(mensajeElement);
                
                // Eliminar el mensaje después de 3 segundos
                setTimeout(() => {
                    mensajeElement.remove();
                }, 3000);
            }

            // Método para actualizar la interfaz de usuario
            actualizarUI() {
                const carritoItems = document.getElementById('carrito-items');
                const contadorProductos = document.getElementById('contador-productos');
                const totalCarrito = document.getElementById('total-carrito');
                
                // Actualizar contador de productos
                contadorProductos.textContent = this.productos.length;
                
                // Actualizar total
                totalCarrito.textContent = this.calcularTotalFormateado();
                
                // Limpiar y actualizar items del carrito
                carritoItems.innerHTML = '';
                
                if (this.productos.length === 0) {
                    carritoItems.innerHTML = '<p class="carrito-vacio">El carrito está vacío</p>';
                    return;
                }
                
                this.productos.forEach(producto => {
                    const itemDiv = document.createElement('div');
                    itemDiv.className = 'item-carrito';
                    itemDiv.innerHTML = \`
                        <div class="item-info">
                            <h4>\${producto.nombre}</h4>
                            <div class="item-precio">\$\${producto.precio} c/u</div>
                        </div>
                        <div class="item-cantidad">
                            <button class="btn-cantidad" onclick="miCarrito.actualizarCantidad('\${producto.nombre}', \${producto.cantidad - 1})">-</button>
                            <span class="cantidad-numero">\${producto.cantidad}</span>
                            <button class="btn-cantidad" onclick="miCarrito.actualizarCantidad('\${producto.nombre}', \${producto.cantidad + 1})">+</button>
                        </div>
                        <button class="btn-eliminar" onclick="miCarrito.eliminarProducto('\${producto.nombre}')">Eliminar</button>
                    \`;
                    carritoItems.appendChild(itemDiv);
                });
            }
        }`;

            // Contenido de app.js (se mantiene igual)
            const appJsContent = `// Inicializar el carrito
        let miCarrito = new Carrito();

        // Productos disponibles en la tienda CON IMÁGENES
        const productosDisponibles = [
            { 
                nombre: "Laptop Gaming", 
                precio: 1500, 
                cantidad: 1, 
                stock: 10,
                // URL de imagen desde Unsplash - laptops gaming
                imagen: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop"
            },
            { 
                nombre: "Mouse Inalámbrico", 
                precio: 50, 
                cantidad: 1, 
                stock: 25,
                // URL de imagen desde Unsplash - mouse inalámbrico
                imagen: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop"
            },
            { 
                nombre: "Teclado Mecánico", 
                precio: 120, 
                cantidad: 1, 
                stock: 15,
                // URL de imagen desde Unsplash - teclado mecánico
                imagen: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&h=300&fit=crop"
            },
            { 
                nombre: "Monitor 24\\"", 
                precio: 300, 
                cantidad: 1, 
                stock: 8,
                // URL de imagen desde Unsplash - monitor
                imagen: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop"
            },
            { 
                nombre: "Auriculares Bluetooth", 
                precio: 80, 
                cantidad: 1, 
                stock: 20,
                // URL de imagen desde Unsplash - auriculares
                imagen: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop"
            },
            { 
                nombre: "Tablet 10\\"", 
                precio: 400, 
                cantidad: 1, 
                stock: 12,
                // URL de imagen desde Unsplash - tablet
                imagen: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop"
            }
        ];

        // Función para cargar los productos en la interfaz
        function cargarProductos() {
            const productosGrid = document.getElementById('productos-grid');
            
            productosDisponibles.forEach(producto => {
                const productoCard = document.createElement('div');
                productoCard.className = 'producto-card';
                productoCard.innerHTML = \`
                    <!-- Contenedor de imagen del producto -->
                    <div class="producto-imagen">
                        <img src="\${producto.imagen}" alt="\${producto.nombre}" loading="lazy">
                    </div>
                    <!-- Información del producto -->
                    <div class="producto-info">
                        <h3>\${producto.nombre}</h3>
                        <div class="producto-precio">\$\${producto.precio}</div>
                        <div class="producto-stock">Stock disponible: \${producto.stock}</div>
                        <button class="btn-agregar" onclick="agregarAlCarrito('\${producto.nombre}')">
                            Agregar al Carrito
                        </button>
                    </div>
                \`;
                productosGrid.appendChild(productoCard);
            });
        }

        // Función para agregar productos al carrito
        function agregarAlCarrito(nombreProducto) {
            const producto = productosDisponibles.find(p => p.nombre === nombreProducto);
            if (producto) {
                // Crear una copia del producto para agregar al carrito (sin la imagen para ahorrar memoria)
                const productoParaCarrito = {
                    nombre: producto.nombre,
                    precio: producto.precio,
                    cantidad: 1
                };
                miCarrito.agregarProducto(productoParaCarrito);
            }
        }

        // Evento para vaciar el carrito
        document.getElementById('vaciar-carrito').addEventListener('click', () => {
            miCarrito.vaciarCarrito();
        });

        // NUEVO EVENTO: Finalizar compra
        document.getElementById('comprar-carrito').addEventListener('click', () => {
            miCarrito.finalizarCompra();
        });

        // NUEVO EVENTO: Cerrar modal
        document.querySelector('.close-modal').addEventListener('click', () => {
            miCarrito.cerrarModalCompra();
        });

        // NUEVO EVENTO: Confirmar compra (cerrar modal)
        document.getElementById('confirmar-compra').addEventListener('click', () => {
            miCarrito.cerrarModalCompra();
        });

        // NUEVO EVENTO: Cerrar modal haciendo click fuera
        window.addEventListener('click', (event) => {
            const modal = document.getElementById('modal-compra');
            if (event.target === modal) {
                miCarrito.cerrarModalCompra();
            }
        });

        // Inicializar la aplicación cuando se carga la página
        document.addEventListener('DOMContentLoaded', () => {
            cargarProductos();
            miCarrito.actualizarUI();
            
            // Ejemplo de uso automático para demostración
            setTimeout(() => {
                miCarrito.mostrarMensaje("¡Bienvenido a tu carrito de compras! Agrega productos para comenzar.", "exito");
            }, 1000);
        });`;

            // Agregar archivos al ZIP
            zip.file("index.html", indexHtmlContent);
            cssFolder.file("styles.css", stylesCssContent);
            jsFolder.file("carrito.js", carritoJsContent);
            jsFolder.file("app.js", appJsContent);
            
            // Generar el archivo ZIP y descargarlo
            zip.generateAsync({type:"blob"})
            .then(function(content) {
                // Descargar el archivo
                saveAs(content, "proyecto-carrito-compras.zip");
                showNotification('Proyecto descargado exitosamente', 'success');
            })
            .catch(function(error) {
                console.error("Error al generar el ZIP:", error);
                showNotification('Error al descargar el proyecto', 'error');
            });
        }

// Agregar evento al botón de descarga
document.getElementById('download-project').addEventListener('click', downloadProject);
