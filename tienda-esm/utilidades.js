

export function formatearPrecio(precio) {
    return precio.toLocaleString("es-CO");
}

export function esEmailValido(email) {
    return email.includes("@") && email.includes(".");
}

export function calcularDescuento(precio, porcentaje) {
    return precio - (precio * porcentaje / 100);
}

module.exports = {formatearPrecio, esEmailValido, calcularDescuento};

/*
Aqui exportamos varias funciones.

¿Por qué no usar default aquí?

R/. por que hay varias funciones, en el taller se nombra como named exports

*/
