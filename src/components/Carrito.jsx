import { useState } from 'react'
import { calcularTotal, linkDeWhatsapp, mensajeDelPedido, pesos } from '../pedido'
import Cantidad from './Cantidad'
import Ventana from './Ventana'

function Carrito({ items, cambiarCantidad, vaciar, cerrar }) {
  const [datos, setDatos] = useState({ nombre: '', localidad: '', notas: '' })

  function cambiarDato(evento) {
    setDatos({ ...datos, [evento.target.name]: evento.target.value })
  }

  function enviar(evento) {
    evento.preventDefault()
    window.open(linkDeWhatsapp(mensajeDelPedido(items, datos)), '_blank', 'noopener')
  }

  return (
    <Ventana clase="carrito" titulo="Mi pedido" cerrar={cerrar}>
      <h2>Mi pedido</h2>
      {items.length === 0 ? (
        <p>Todavía no agregaste nada. Elegí un producto del catálogo y tocá “Agregar”.</p>
      ) : (
        <form onSubmit={enviar}>
          <ul>
            {items.map(({ producto, cantidad }) => (
              <li key={producto.id}>
                <span>{producto.nombre}</span>
                <Cantidad producto={producto} cantidad={cantidad} cambiarCantidad={cambiarCantidad} />
                <strong>{pesos(producto.precio * cantidad)}</strong>
              </li>
            ))}
          </ul>
          <button type="button" className="enlace" onClick={vaciar}>Vaciar pedido</button>

          <label>
            Tu nombre
            <input name="nombre" value={datos.nombre} onChange={cambiarDato} autoComplete="name" required />
          </label>
          <label>
            Localidad
            <input name="localidad" value={datos.localidad} onChange={cambiarDato} autoComplete="address-level2" required />
          </label>
          <label>
            Aclaraciones (opcional)
            <textarea name="notas" value={datos.notas} onChange={cambiarDato} rows="2" />
          </label>

          <p className="carrito__total"><span>Total</span> <strong>{pesos(calcularTotal(items))}</strong></p>
          <p className="carrito__aviso">La entrega y el pago se coordinan por WhatsApp.</p>
          <button className="boton" type="submit">Enviar por WhatsApp</button>
        </form>
      )}
    </Ventana>
  )
}

export default Carrito
