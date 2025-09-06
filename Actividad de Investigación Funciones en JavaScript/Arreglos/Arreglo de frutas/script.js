let tamaño = Number(prompt("¿Cuántas frutas tendrá el arreglo?"));
let frutas = [];

for (let i = 0; i < tamaño; i++) {
    let fruta = prompt("Ingresa la fruta: "+i);
    frutas.push(fruta);
}

document.writeln("Las frutas del arreglo son: "+frutas);
document.writeln("<br>");

document.writeln("Primera fruta: "+frutas[0]);
document.writeln("<br>");

let cambio = prompt("Cambiemos la primera fruta. Ingresa una nueva fruta");

frutas[0] = cambio;

document.writeln("Frutas después de modificar la primera: "+frutas);
