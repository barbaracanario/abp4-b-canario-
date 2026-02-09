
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