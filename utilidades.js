

function formatearPrecio(precio) {
    return precio.toLocaleString("es-CO");
}

function esEmailValido(email) {
    return email.includes("@") && email.includes("."); // includes() es un método que sirve para verificar si un texto contiene una determinada cadena de caracteres. ej. texto.includes(valorBuscado) Devuelve true si lo encuentra y false si no lo encuentra

}

function calcularDescuento(precio, porcentaje) {
    return precio - (precio * porcentaje / 100);
}


// cuando exportamos varias cosas
module.exports = {formatearPrecio, esEmailValido, calcularDescuento};




/*
Si crearas una función redondear() pero no la exportaras, ¿podría el carrito usarla?

R/. NO

Porque en JavaScript con módulos, solamente son visibles desde otros archivos los elementos que aparecen dentro de: module.exports
*/