
alert("Hola");

//comentario de una sola linea
/*
esto es in comentaroio de varias lineas
*/

alert("Hola Electiva Profesional I, Esto es una mensaje.")

//funcion confirm; Muestra pregunta
alert('Uso del metodo Confirm');
pregunta = "¿Es usted programador?"
valor = confirm(pregunta);
alert('valor completo')

console.log("Hola");
var num = 12;
var numlargo = 4673673567536357533567365;
var texto = "Esto es un texto";
var estado = true;
var estado2 = null;
var edad = undefined;

alert("1, uso de varibales, constante y tipo de datos")
//podemos conocer el tipo de dato da cada variable con el operador typeof
console.log(typeof num);
console.log(typeof numlargo);
console.log(typeof texto);
console.log(typeof estado);
console.log(typeof estado2);
console.log(typeof edad);

var $a;
let user = 'rey'
var estado = true;
var nulos = null;
var indefinido = undefined;

//operaciones aritmeticas
alert("2, operaciones aritmeticas");
let x = 10; //suma
let y = 5;  //resta
let suma = x + y;  //suma: 15
let resta = x - y; //resta: 5
let multiplicacion = x * y; //multiplicacion: 50
let division = x / y; //division: 2
let modulo = x % y; //modulo: 0, el resultado es el residuo de la division entre x e y
console.log("Suma: " + suma); //salida: Suma: 15
console.log("Resta: " + resta); //salida: Resta: 5
console.log("Multiplicación: " + multiplicacion); //salida: Multiplicación: 50
console.log("División: " + division); //salida: División: 2
console.log("Módulo: " + modulo); //salida: Módulo: 0

//operaciones de comparacion

let a = 5;
let b = "5";
console.log(a == b); // true, compara solo el valor
console.log(a === b); // false, compara el valor y el tipo de dato
console.log(a != b); // compara si "a" es diferente de "b", solo compara el valor, resultado: false
console.log(a !== b); // compara si "a" es diferente de "b", compara el valor y el tipo de dato, resultado: true
console.log(a > b); // compara si "a" es mayor que "b", solo compara el valor, resultado: false
console.log(a < b); // compara si "a" es menor que "b", solo compara el valor, resultado: false
console.log(a >= b); // compara si "a" es mayor o igual que "b", solo compara el valor, resultado: true
console.log(a <= b); // compara si "a" es menor o igual que "b", solo compara el valor, resultado: true


//operaciones logicas

let c = true;
let d = false;
console.log(c && d); // false, operador AND
console.log(c || d); // true, operador OR
console.log(!c); // false, operador NOT

//operadores de asignacion

let e = 10;
e += 5; // e = e + 5; resultado: 15
console.log(e); // salida: 15

//Operador ternario: es un opeerador condicional en javascript que se utiliza para asignar un valor a una 
// variable en función de una condición. La sintaxis es la siguiente: condicion ? valor_si_verdadero : valor_si_falso;

let edadUsuario = 2;
let mensaje =  (edadUsuario >= 18) ? "Eres mayor de edad" : "Eres menor de edad";
console.log(mensaje); // salida: Eres mayor de edad

//conversion implicita  
let n = 10;
let m = "20";
let sumar = n + m;
console.log(sumar); // salida: 1020, porque el operador + concatena los valores cuando uno de ellos es una cadena de texto
alert(sumar); // salida: 1020

//conversion explicita
let numero = "10";
let entero = parseInt(numero); // funcion que analiza una cadena de texto y convierte la cadena a un número entero
console.log(entero); // salida: 10

//conversion tipo de dato
let booleano = true;
let cadena = String(booleano); // metodo que convierte el booleano a una cadena de texto
console.log(cadena); // salida: "true"  


//Calculadora de notas
alert("Bienvenido a la calculadora de notas");
let nombre = prompt("Ingrese su nombre:");
alert("Hola, " + nombre + "!");

// Concepto type coercion 
let numero1 = parseFloat(prompt("Ingrese la nota del primer corte:"));
let numero2 = Number(prompt("Ingrese la nota del segundo corte:"));
let numero3 = prompt("Ingrese la nota del tercer corte:");
if (isNaN(numero1) || isNaN(numero2) || isNaN(numero3)) {
    alert("Por favor, ingrese solo números para las notas.");
} 

let total = (numero1*0.3) + (numero2*0.3) + (numero3*0.4);
alert(nombre);
alert("Tu promedio es: " + total)

;
