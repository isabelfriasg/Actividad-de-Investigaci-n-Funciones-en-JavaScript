let tamaño = Number(prompt("¿Cuántos elementos tendrá el arreglo?"));
let numeros = [];

for (let i = 0; i < tamaño; i++) {
    let valor = Number(prompt("Ingresa el valor para la posición: "+i));
    numeros.push(valor);
}

document.writeln("Los elementos del arreglo son: "+numeros);
document.writeln("<br>");

document.writeln("Primer elemento: "+numeros[0]);
document.writeln("<br>");

let cambio = Number(prompt("Cambiemos el valor del primer elemento"));

numeros[0] = cambio;

document.writeln("Elementos después de modificar el primero: "+numeros);
document.writeln("<br>---");

