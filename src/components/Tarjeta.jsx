import Cantidad from './Cantidad'
import Foto from './Foto'
import Precio from './Precio'

function Tarjeta({ producto, cantidad, cambiarCantidad }) {
  return (
    <article className="tarjeta">
      <a href={`#producto/${producto.id}`}>
        <Foto producto={producto} />
        <h3>{producto.nombre}</h3>
      </a>
      <Precio producto={producto} />
      <Cantidad producto={producto} cantidad={cantidad} cambiarCantidad={cambiarCantidad} />
    </article>
  )
}

export default Tarjeta
