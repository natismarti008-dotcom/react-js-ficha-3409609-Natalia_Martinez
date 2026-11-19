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

const precioMAyor100000 = productos.filter(producto => producto.precio > 100000);

const preciosEntre50000y200000 = productos.filter(
  producto => producto.precio >= 50000 && producto.precio <= 200000
);

const productosPerifericos = productos.filter(
  producto => producto.categoria === 'Perifericos'
);

const producto5 = productos.find(producto => producto.id === 5);

function buscarProducto(id) {
  return productos.find(producto => producto.id === id);
}

// 11 Reto 7:  some(), every() y reduce()

const hayAgotados = productos.some(producto => producto.stock === 0);

const preciosValidos = productos.every(producto => producto.precio > 0);

const valorInventario = productos.reduce(
  (total, producto) => total + producto.precio * producto.stock,
  0
);

const hayPrecioMayorAUnMillon = productos.some(producto => producto.precio > 1000000);

const stockValido = productos.every(producto => producto.stock >= 0);



//12. Reto 8: JavaScript moderno

//12.1 Template literals
console.log(`El producto ${productos[0].nombre} cuesta $${productos[0].precio}`);

//12.2 Desestructuración
const { nombre, precio, stock } = productos[0];
console.log(nombre, precio, stock);

//12.3 Spread

const productoActualizado = {
...productos[0],
precio: 65000,
stock: 8
};


//12.4 Operador ternario

const estado = productoActualizado.stock > 0 ? 'Disponible' : 'Agotado';
console.log(estado);

// Tarea: copiar el producto cambiando el precio y el stock
console.log(`El producto ${productoActualizado.nombre} ahora cuesta $${productoActualizado.precio}, tiene ${productoActualizado.stock} unidades y esta ${estado}.`);
console.log("Producto original sin cambios:", productos[0]);





console.log("\n_________________RETO 6_____________________");

console.log("\n===== PRODUCTOS DISPONIBLES ======");
console.log(disponibles);

console.log("\n===== BUSCAR PRODUCTO CON ID = 3 ======");
console.log(producto3);

console.log("\n===== FILTRAR PRODUCTOS CON MAS DE $100.000 ======");
console.log(precioMAyor100000);

console.log("\n===== FILTRAR PRODUCTOS ENTRE $50.000 Y $200.000 ======");
console.log(preciosEntre50000y200000);

console.log("\n===== PRODUCTOS DE LA CATEGORIA PERIFERICOS ======");
console.log(productosPerifericos);

console.log("\n===== BUSCAR PRODUCTO CON ID = 5 ======");
console.log(producto5);

console.log("\n===== BUSCAR PRODUCTO CON LA FUNCION buscarProducto ======");
console.log(buscarProducto(5));


// RETO 7

console.log("\n_________________RETO 7_____________________");

console.log("\n===== ¿HAY PRODUCTOS AGOTADOS? ======");
console.log(hayAgotados);

console.log("\n===== ¿TODOS LOS PRECIOS SON VALIDOS? ======");
console.log(preciosValidos);

console.log("\n===== VALOR TOTAL DEL INVENTARIO ======");
console.log(valorInventario);

console.log("\n===== ¿HAY PRODUCTOS QUE CUESTAN MAS DE $1.000.000? ======");
console.log(hayPrecioMayorAUnMillon);

console.log("\n===== ¿TODO EL STOCK ES VALIDO? ======");
console.log(stockValido);
