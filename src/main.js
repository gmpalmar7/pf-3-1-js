
export function addTwoNumbers(a,b){
return a + b;
}

/*Crear funciones para sumar, restar, multiplicar y dividir
utilizar una estructura de control como if o switch para darle opciones al usuario mediante un prompt,  y dependiendo de la
opción seleccionada ejecutar la operación. 
Pedir dos dígitos por operación que sean ingresados por prompt
mostrar el resultado en consola
 */

const Suma = function (a,b){
    return a + b;}
const Resta = function (a,b){
    return a - b;}
const Multi = function (a,b){
    return a * b;}
const Div = function (a,b){
    return a / b;}

const option = +prompt("Selecciona una opción\n 1. Sumar\n 2. Restar\n 3. Multiplicar\n 4. Dividir");
switch(option){
    case 1:
        const num1 = +prompt ("Ingresa un número para sumar");
        const num2 = +prompt ("Ingresa otro número para sumar");
        alert(Suma(num1, num2));
        break;
    case 2:
        const num3 = +prompt ("Ingresa un número para restar");
        const num4 = +prompt ("Ingresa otro número para restar");
        alert(Resta(num3, num4));
        break;
    case 3:
        const num5 = +prompt ("Ingresa un número para multiplicar");
        const num6 = +prompt ("Ingresa un número para multiplicar");
        alert(Multi(num5, num6));
        break;
    case 4:
        const num7 = +prompt ("Ingresa un número para divir");
        const num8 = +prompt ("Ingresa un número para divir");
        alert(Div(num7, num8));
        break;
    default:
    alert("Debes ingresar una opción valida, un número");
}