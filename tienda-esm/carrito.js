
// en esta ocacion para importar colocamos la extencion .js 
import {formatearPrecio, calcularDescuento} from './utilidades.js';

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

export default Carrito;