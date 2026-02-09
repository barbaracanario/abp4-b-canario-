//FUNCIONES 

let carrito = [];



function agregar(producto) {
    carrito.push(producto);
}

function eliminar(id) {
    carrito = carrito.filter(producto => producto.id != id);
}

function aplicarDescuento(producto, porcentaje){
    return{...producto, 
    precio: producto.precio - (producto.precio * porcentaje/100)};
}

let productos = [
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



//AGREGAR LOS PRODUCTOS AL CARRITO

agregar(productos[0]);
agregar(productos[1]);
agregar(productos[5]);
agregar(productos[8]);


console.log("Se han agregado nuevos productos a su carrito:");
console.table(carrito);

eliminar(135);
console.log("Se ha eliminado un producto. Su carrito actual es:");
console.table(carrito);


let productoConDescuento = aplicarDescuento(productos[1], 10)
console.log("Se ha aplicado un descuento a:");
console.table(productoConDescuento);


//FILTAR POR CATEGORIA


function filtrarCategoria(codigo){

  const categoria = carrito.filter(Object => String(Object.id).startsWith(codigo));

  return categoria;

}
const productoLacteo = filtrarCategoria("11");

console.log("Productos Lácteos:", productoLacteo.length);
console.table(productoLacteo);

const productoPanaderia = filtrarCategoria("15");

console.log("Productos Panadería:", productoPanaderia.length);
console.table(productoPanaderia);



//BUCLE PARA GENERAR BOLETA

function boleta(productos) {
    console.log("=".repeat(32));
    console.log("        BOLETA COMPRAS       ");
    console.log("=".repeat(32));
    console.log("");

    let acumulador = 0;

    for (let index = 0; index < productos.length; index++) {

        let nombre = productos[index].nombre;
        let precio = productos[index].precio;

        console.log(`${nombre}`);
        console.log(`Precio: $${precio}`);
        console.log("-".repeat(32));

        acumulador += precio;
    }

    console.log("");
    console.log(`TOTAL A PAGAR: $${acumulador}`);
    console.log("=".repeat(32));
    console.log("   ¡Gracias por su compra!    ");
    console.log("=".repeat(32));

}  

boleta(carrito);