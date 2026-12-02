class Producto {
  #stock;
  contructor(nombre, precio, stock) {
    this.nombre = nombre;
    this.precio = precio;
    this.#stock = stock;
  }

  static crear(nombre, precio, stock) {
    return new Producto(nombre, precio, stock);
  }

  set precio(nuevoPrecio) {
    if (nuevoPrecio > 0) {
      this.precio = nuevoPrecio;
    } else {
      console.log("Precio incorrecto");
    }
  }
  get precio() {
    return this.precio;
  }

  get stock() {
    return this.#stock;
  }

  vender(cantidad) {
    if (cantidad > 0 && this.stock >= cantidad) {
      this.#stock = this.#stock - cantidad;
      return true;
    }
    return false;
  }
}

export { Producto };
