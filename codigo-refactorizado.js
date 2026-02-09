// SISTEMA DE CARRITO DE COMPRAS

class CarritoCompras {
    constructor() {
        this.items = [];
    }

    agregar(producto) {
        this.items.push({ ...producto });
        return this;
    }

    eliminar(id) {
        this.items = this.items.filter(producto => producto.id !== id);
        return this;
    }

    aplicarDescuento(id, porcentaje) {
        const index = this.items.findIndex(producto => producto.id === id);
        if (index !== -1) {
            const precioOriginal = this.items[index].precio;
            this.items[index].precio = precioOriginal * (1 - porcentaje / 100);
            this.items[index].descuento = porcentaje;
        }
        return this.items[index];
    }

    filtrarPorCategoria(codigoInicio) {
        return this.items.filter(producto =>
            String(producto.id).startsWith(codigoInicio)
        );
    }

    calcularTotal() {
        return this.items.reduce((total, producto) => total + producto.precio, 0);
    }

    generarBoleta() {
        const ANCHO_BOLETA = 32;
        const linea = "=".repeat(ANCHO_BOLETA);
        const separador = "-".repeat(ANCHO_BOLETA);

        console.log(linea);
        console.log("        BOLETA COMPRAS       ");
        console.log(linea);
        console.log("");

        this.items.forEach(({ nombre, precio, descuento }) => {
            console.log(`${nombre}`);
            console.log(`Precio: $${precio.toFixed(2)}${descuento ? ` (${descuento}% desc.)` : ''}`);
            console.log(separador);
        });

        const total = this.calcularTotal();

        console.log("");
        console.log(`TOTAL A PAGAR: $${total.toFixed(2)}`);
        console.log(linea);
        console.log("   ¡Gracias por su compra!    ");
        console.log(linea);

        return total;
    }

    mostrarCarrito(mensaje = "Carrito actual:") {
        console.log(mensaje);
        console.table(this.items);
    }
}

// CATÁLOGO DE PRODUCTOS
const productos = [
    { id: 110, nombre: "Leche Entera 1L", categoria: "Lácteos", precio: 1.99 },
    { id: 111, nombre: "Yogurt Natural 1L", categoria: "Lácteos", precio: 3.40 },
    { id: 122, nombre: "Manzana Roja 1kg", categoria: "Frutas", precio: 3.80 },
    { id: 123, nombre: "Plátanos 1kg", categoria: "Frutas", precio: 2.50 },
    { id: 134, nombre: "Tomate Pomarola 1kg", categoria: "Verduras", precio: 2.80 },
    { id: 135, nombre: "Lechuga Escarola 1L", categoria: "Verduras", precio: 1.20 },
    { id: 146, nombre: "Pollo Entero 1.5kg", categoria: "Carnes", precio: 8.90 },
    { id: 147, nombre: "Carne Molida 500g", categoria: "Carnes", precio: 5.60 },
    { id: 158, nombre: "Pan Integral 500g", categoria: "Panadería", precio: 2.50 },
    { id: 159, nombre: "Pan Blanco 500g", categoria: "Panadería", precio: 2.00 }
];

// EJECUCIÓN DEL PROGRAMA
const carrito = new CarritoCompras();

// Agregar productos
carrito
    .agregar(productos[0])
    .agregar(productos[1])
    .agregar(productos[5])
    .agregar(productos[8]);

carrito.mostrarCarrito("Se han agregado nuevos productos a su carrito:");

// Eliminar producto
carrito.eliminar(135);
carrito.mostrarCarrito("Se ha eliminado un producto. Su carrito actual es:");

// Aplicar descuento
const productoConDescuento = carrito.aplicarDescuento(111, 10);
console.log("Se ha aplicado un descuento a:");
console.table(productoConDescuento);

// Filtrar por categoría
const productosLacteos = carrito.filtrarPorCategoria("11");
console.log("Productos Lácteos:", productosLacteos.length);
console.table(productosLacteos);

const productosPanaderia = carrito.filtrarPorCategoria("15");
console.log("Productos Panadería:", productosPanaderia.length);
console.table(productosPanaderia);

// Generar boleta
carrito.generarBoleta();
