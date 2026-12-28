// Botón "Agregar" que se convierte en − 1 + cuando el producto ya está en el pedido
function Cantidad({ producto, cantidad, cambiarCantidad }) {
  if (cantidad === 0) {
    return (
      <button type="button" className="agregar" onClick={() => cambiarCantidad(producto.id, 1)} aria-label={`Agregar ${producto.nombre}`}>
        Agregar
      </button>
    )
  }
  return (
    <div className="cantidad">
      <button type="button" onClick={() => cambiarCantidad(producto.id, cantidad - 1)} aria-label={`Quitar ${producto.nombre}`}>−</button>
      <span aria-live="polite">{cantidad}</span>
      <button type="button" onClick={() => cambiarCantidad(producto.id, cantidad + 1)} aria-label={`Sumar ${producto.nombre}`}>+</button>
    </div>
  )
}

export default Cantidad
