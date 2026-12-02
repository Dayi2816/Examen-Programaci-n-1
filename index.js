import { Producto } from "./classes/Productos.js";
//crear producto
const producto = Producto.crear("Notebook", 1500, 10);
console.log("hola",producto);
//buscar elementos del html
const mostrar = document.getElementById("producto");
const cantidad = document.getElementById("cantidad");
const boton = document.getElementById("comprar");
//mostrar producto
mostrar.textContent = producto.nombre + "stock:" + producto.stock;
//comprar
boton.addEventListener("click", function () {
  const unidades = Number(cantidad.value);
  if (producto.vender(unidades)) {
    alert("Compra exitosa");
  } else {
    alert("Stock insuficiente");
  }
  mostrar.textContent = producto.nombre + "Stock";
});
