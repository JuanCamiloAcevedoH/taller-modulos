

class Producto {
    constructor(nombre, precio, categoria, stock) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
        this.stock = stock;
    }

    hayStock(cantidad) {
        return cantidad <= this.stock;
    }

    ficha() {
        return `Producto: ${this.nombre} Precio: ${this.precio} Categoría: ${this.categoria} Stock: ${this.stock}`;
    }
}

export default Producto;



/*
¿Por qué export default?
R/. Porque hay una sola cosa importante en el archivo en este caso Producto

*/