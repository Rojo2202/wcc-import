import { useState } from 'react'
import { linkDeWhatsapp } from '../pedido'
import local from '../data/local.json'
import Cantidad from './Cantidad'
import Foto from './Foto'
import Precio from './Precio'
import Ventana from './Ventana'

function Ficha({ producto, cantidad, cambiarCantidad, cerrar }) {
  const [numero, setNumero] = useState(0)
  const consulta = `¡Hola WCC! Quiero consultar por: ${producto.nombre}`

  return (
    <Ventana clase="ficha" titulo={producto.nombre} cerrar={cerrar}>
      <div className="ficha__fotos">
        <Foto producto={producto} numero={numero} />
        {producto.fotos.length > 1 && (
          <div className="ficha__miniaturas">
            {producto.fotos.map((archivo, i) => (
              <button key={archivo} type="button" aria-pressed={i === numero} aria-label={`Ver foto ${i + 1}`} onClick={() => setNumero(i)}>
                <img src={local.fotos + archivo} alt="" width="64" height="64" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="ficha__datos">
        <h2>{producto.nombre}</h2>
        <Precio producto={producto} />
        {producto.descripcion && <p>{producto.descripcion}</p>}
        <Cantidad producto={producto} cantidad={cantidad} cambiarCantidad={cambiarCantidad} />
        <a className="enlace" href={linkDeWhatsapp(consulta)} target="_blank" rel="noreferrer">Consultar por WhatsApp</a>
      </div>
    </Ventana>
  )
}

export default Ficha
