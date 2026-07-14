



// cuando importamos varias cosas
const {formatearPrecio, calcularDescuento} = require('./utilidades');




class Carrito {
    constructor(usuario) {
        this.usuario = usuario;
        this.items = [];
    }

    agregar(producto, cantidad) {
        if (!producto.hayStock(cantidad)) {
            return "Sin stock";
        }

        this.items.push({
            producto,
            cantidad
        });

        return "added product";
    }

    subtotal() {
        let total = 0;

        for (let item of this.items) {
            total += item.producto.precio * item.cantidad;
        }

        return total;
    }

    total() {
        const subtotal = this.subtotal();

        if (this.usuario.esVip) {
            return calcularDescuento(subtotal, 10);
        }

        return subtotal;
    }

    recibo() {
        let texto = this.usuario.saludo() + "\n";

        for (let item of this.items) {
            texto += `${item.producto.nombre} x ${item.cantidad} - $${formatearPrecio(item.producto.precio)}\n`;
        }

        texto += `\nTotal: $${formatearPrecio(this.total())}`;

        return texto;
    }
}

module.exports = Carrito;