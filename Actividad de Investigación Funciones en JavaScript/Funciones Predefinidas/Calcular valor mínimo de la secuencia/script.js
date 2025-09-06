//calcular valor minimo de secuencia
var num1 = parseFloat(prompt("Ingresa el primer número:"));
var num2 = parseFloat(prompt("Ingresa el segundo número:"));
var num3 = parseFloat(prompt("Ingresa el tercer número:"));
var num4 = parseFloat(prompt("Ingresa el cuarto número:"));

var minimo = Math.min(num1, num2, num3, num4); 
document.writeln('Menor valor: ' + minimo + '<br>');

