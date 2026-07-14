

// index.js es como el director de una obra no actúa, solo coordina.



// importamos todo lo que se necesita 
const Producto = require('./producto');
const Usuario = require('./usuario');
const Carrito = require('./carrito');

// importamos la funcion que tenemos en utilidades
const { esEmailValido } = require('./utilidades');



const usuario = new Usuario(
    "Juan camilo",
    "juan@gmail.com",
    true
);

console.log(
    "Email válido:",
    esEmailValido(usuario.email)
);

const laptop = new Producto(
    "Laptop",
    3500000,
    "Computadores",
    5
);

const mouse = new Producto(
    "Mouse",
    80000,
    "Accesorios",
    10
);

const carrito = new Carrito(usuario);

console.log(carrito.agregar(laptop, 2));
console.log(carrito.agregar(mouse, 3));
console.log(carrito.agregar(laptop, 10));

console.log(carrito.recibo());