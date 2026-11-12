// console.log() muestra un valor en la consola; return entrega un valor desde una función para poder usarlo después.
function calcularTotal(precio, cantidad) {
  const total = precio * cantidad;
  return total;
}

function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  return a / b;
}

function calcularPromedio(nota1, nota2, nota3) {
  return (nota1 + nota2 + nota3) / 3;
}

console.log("Suma:", sumar(10, 5));
console.log("Resta:", restar(10, 5));
console.log("Multiplicacion:", multiplicar(10, 5));
console.log("Division:", dividir(10, 5));
console.log("Promedio:", calcularPromedio(4, 5, 3));

const resultado = calcularTotal(50000, 3);
console.log("Total:", resultado);
