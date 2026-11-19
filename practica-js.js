const productos = [
{ id: 1, nombre: 'Mouse', precio: 50000, categoria: 'Perifericos', stock: 5 },
{ id: 2, nombre: 'Teclado', precio: 90000, categoria: 'Perifericos', stock: 0 },
{ id: 3, nombre: 'Monitor', precio: 650000, categoria: 'Pantallas', stock: 3 },
{ id: 4, nombre: 'Portatil', precio: 2450000, categoria: 'Pantallas', stock: 8},
{ id: 5, nombre: 'Audifonos Inalambricos', precio: 60000, categoria: 'Electronica', stock: 10},
{ id: 6, nombre: 'Teclado mecanico', precio: 160000, categoria: 'Accesorios de computadora', stock: 5},
{ id: 7, nombre: 'Mouse GAmer', precio: 75000, categoria: 'Accesorios de Computadora', stock: 7},
{ id: 8, nombre: 'Cargador Portatil', precio: 95000, categoria: 'Accesorios para celular', stock: 0},
{ id: 9, nombre: 'Parlante Bluetooth', precio: 120000, categoria: 'Audio', stock: 4 },
{ id: 10, nombre: 'Disco externo', precio: 230000, categoria: 'Almacenamiento', stock: 6 },

];


// Reto 5: map()

const nombres = productos.map(producto => producto.nombre);
console.log(nombres);

const preciosConIva = productos.map(producto => producto.precio * 1.19);

const nombresMayuscula = productos.map(producto => producto.nombre.toUpperCase());

const resumenProductos = productos.map(
  producto => `${producto.nombre} cuesta $${producto.precio}`
);
console.log(resumenProductos);

// 10. Reto 6: filter() y find()

const disponibles = productos.filter(producto => producto.stock > 0);

const producto3 = productos.find(producto => producto.id === 3);




console.log("_________________RETO 6_____________________")
console.log(disponibles);
console.log(producto3);
