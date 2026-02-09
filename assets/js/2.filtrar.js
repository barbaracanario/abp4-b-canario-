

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

export default filtrarCategoria; 