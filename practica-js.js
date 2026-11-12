const aplicarIva = precio => precio * 1.19;

const cuadrado = numero => numero * numero;

const esMayorEdad = edad => edad >= 18
  ? `Tienes ${edad} años; eres mayor de edad.`
  : `Tienes ${edad} años; eres menor de edad.`;

const nombreCompleto = (nombre, apellido) => `${nombre} ${apellido}`;

console.log("Cuadrado de 5:", cuadrado(5));
console.log(esMayorEdad(20));
console.log("Nombre completo:", nombreCompleto("Natalia", "Torres"));
