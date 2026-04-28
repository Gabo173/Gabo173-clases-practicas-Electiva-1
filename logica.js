
/*function saludar() {
    return "¡Hola, Ingeniero(a) como estas?";
}

alert(saludar());//con alert mostramos el valor retornado desde la funci[on saludar
alert(typeof saludar());//Para cononcer el tipo de dato de la funcion usamos typeof
alert(typeof saludar);//Para conocer el tipo de dato del objeto usamos typeof

//funciones con variables locales
function mostrarMensaje() {
    var mensaje = "texto";
    alert(mensaje);
}
mostrarMensaje();//Llamamos a la función para mostrar el mensaje

//funciones para tomar argumentos
function sumar(a, b) {
    return  sumar = a + b;
}

a = Number(prompt("Ingrese el primer numero"));
b = Number(prompt("Ingrese el segundo numero"));

alert(sumar(a, b));//Llamamos a la función para sumar los dos numeros ingresados

function suma() {
    var numero1 = parseFloat(Numero1.value);
    var numero2 = parseFloat(Numero2.value);
    var resultado = numero1 + numero2;
    alert("La suma de los numeros es: " + resultado);
}*/

/*
var d = 10;
var e = 5;
var x;


x = d + e;
alert(x);
d+= e; //d = d + e
alert(d);
d-= e; //d = d - e   
alert(d);
d*= e; //d = d * e
alert(d);
d/= e; //d = d / e
alert(d);
d%= e; //d = d % e
alert(d);
d**= e; //d = d ** e
alert(d);

//operadores de comparacion
if (d == 0 && e == 0) {
    alert("todo es cero");
}   

if (d == 10 || e == 5) {
    alert("d es igual a 10 o e es igual a 5");
}

if (d != 0) {
    alert("d no es igual a cero");
}

//operadores relacionales
let a = 5; //entero
let b = "5"; //cadena de texto

a == b; //true, porque compara solo el valor
a === b; //false, porque compara el valor y el tipo de dato

a != b; //false, porque compara solo el valor
a !== b; //true, porque compara el valor y el tipo de dato*/

//estructuras de control
/*user=prompt("Ingrese su nombre de usuario", undefined);
if(user == "admin") alert("Usuario correcto");
else alert("Usuario incorrecto");

user=prompt("Ingrese su usuario", undefined);
if(user == "admin") {
    alert("Usuario correcto");
} 
else {
    alert("Usuario incorrecto");
    alert("Intente nuevamente");
}

//estructura de control switch

let edad = prompt("Ingrese su edad", undefined);
switch (valor = edad>18){
    case true: alert("valor true");
    break;

    case false: alert("valor false");
    break;
    default: alert("valor desconocido");
}

//estrcutura repetitiva while cuando queremos que se genere una condicion antes de ejecutar

cant = Number(prompt("Ingrese la cantidad numeros a sumar"));
let i=0;
let suma = 0;
while (i < cant) {
    num = Number(prompt("Ingrese un numero"));
    suma = suma + num;
    i++;
}
alert("La suma de los numeros es: " + suma);

//do while cuando no conocemos la cantidad de iteraciones

cant = Number(prompt("Ingrese la cantidad numeros a sumar"));
let j = 0;
let sumar = 0;
do{
    num = Number(prompt("Ingrese un numero"));
    sumar = sumar + num;
    i++;
}while (i < cant);
alert("La suma de los numeros es: " + sumar);

//estructura repetitiva for cuando conocemos la cantidad de iteraciones

cant = Number(prompt("Ingrese la cantidad numeros a sumar"));
let suma1 = 0;
for(let k = 0; k < cant; k++){
    num = Number(prompt("Ingrese un numero"));
    suma1 = suma1 + num;
}
alert("La suma de los numeros es: " + suma1);*/

//Uso del DOM
function saludar(){
    alert("¡Hola, Ingeniero Gabo!");
}

//Uso del Dom para seleccionar objetos
const div = document.getElementById("miDiv"); //Seleccionamos el elemento con id "miDiv" y lo almacenamos en la constante div
console.log(div); //Mostramos en la consola el elemento seleccionado

const parrafos = document.getElementsByClassName("parrafo"); //Seleccionamos los elementos con la clase "parrafo" y los almacenamos en la constante parrafos
console.log(parrafos); //Mostramos en la consola los elementos seleccionados

const botones = document.getElementsByTagName("button"); //Seleccionamos los elementos con la etiqueta "button" y los almacenamos en la constante botones
console.log(botones); //Mostramos en la consola los elementos seleccionados 

const listaItems = document.getElementsByTagName("li"); //Seleccionamos los elementos con la etiqueta "li" y los almacenamos en la constante listaItems
console.log(listaItems); //Mostramos en la consola los elementos seleccionados  