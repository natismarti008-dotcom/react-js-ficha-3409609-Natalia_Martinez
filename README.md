# Tienda tecnológica

Catálogo de productos creado con React y Vite como práctica de JavaScript aplicado a React. La página muestra tarjetas con la información de cada producto, indica si está disponible o agotado y calcula el número de productos disponibles y el valor total del inventario.

## Funcionalidades

- Muestra el nombre, la categoría, el precio y el stock de cada producto.
- Indica si cada producto está disponible o agotado.
- Cuenta los productos con stock mayor que cero.
- Calcula el valor del inventario multiplicando el precio de cada producto por su stock.
- Organiza las tarjetas en un diseño adaptable a distintos tamaños de pantalla.

## Tecnologías

- React
- JavaScript
- Vite
- CSS

## Requisitos

Necesitas tener Node.js y npm instalados.

## Instalación y ejecución

Desde la carpeta del proyecto, instala las dependencias y enciende el servidor de desarrollo:

```bash
npm install
npm run dev
```

Abre en el navegador la dirección local que muestre Vite en la terminal (normalmente `http://localhost:5173`).

## Comandos disponibles

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Genera la versión de producción
npm run lint     # Revisa el código
npm run preview  # Previsualiza la versión de producción
```

## Estructura principal

```text
src/
├── components/
│   └── ProductoCard.jsx
├── data/
│   └── productos.js
├── App.jsx
├── App.css
└── index.css
```

Los productos se definen en `src/data/productos.js`. Para agregar o editar un producto, modifica ese arreglo; cada elemento contiene `id`, `nombre`, `precio`, `categoria` y `stock`.
