import { descuento, pesos } from '../pedido'

function Precio({ producto }) {
  const porcentaje = descuento(producto)
  return (
    <p className="precio">
      <strong>{pesos(producto.precio)}</strong>
      {porcentaje > 0 && (
        <>
          <s>{pesos(producto.precioAnterior)}</s>
          <span className="precio__descuento">{porcentaje}% off</span>
        </>
      )}
    </p>
  )
}

export default Precio
