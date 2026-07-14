

import Producto from './producto.js';
import Usuario from './usuario.js';
import Carrito from './carrito.js';

import { esEmailValido } from './utilidades.js';


const usuario = new Usuario("Juan camilo", "juan@gmail.com", true);

console.log("Email válido:", esEmailValido(usuario.email));

const laptop = new Producto("Laptop", 3500000, "Computadores", 5);

const mouse = new Producto("Mouse", 80000, "Accesorios", 10);

const carrito = new Carrito(usuario);

console.log(carrito.agregar(laptop, 2));
console.log(carrito.agregar(mouse, 3));
console.log(carrito.agregar(laptop, 10));

console.log(carrito.recibo());