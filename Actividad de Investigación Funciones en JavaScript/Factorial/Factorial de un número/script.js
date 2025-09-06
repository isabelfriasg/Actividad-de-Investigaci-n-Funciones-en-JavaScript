let n = parseInt(prompt ("Digita un númnero:")); 
function factorial(n){
let res = 1;
if(n == 0 || n == 1) {
res = 1;
}
else {
res = n * factorial (n-1);
}
return res;
}
document.writeln("El factorial de "+n+"! es: "+factorial(n));
