import local from '../data/local.json'
import { linkDeWhatsapp } from '../pedido'

function Pie() {
  return (
    <footer className="pie">
      <div className="pie__nosotros">
        <h2>Comprá para vos o para tu negocio</h2>
        <p>Importamos directo y somos distribuidores de toda la línea Karseell. Si buscás algo que no está en el catálogo, preguntanos.</p>
        <a className="boton" href={linkDeWhatsapp('¡Hola WCC! Quiero hacer una consulta.')} target="_blank" rel="noreferrer">Escribinos por WhatsApp</a>
      </div>
      <dl>
        <div><dt>Dónde estamos</dt><dd>{local.direccion}</dd></div>
        <div><dt>Horario</dt><dd>{local.horario}</dd></div>
        <div><dt>Teléfono</dt><dd><a href={`tel:+${local.whatsapp}`}>{local.telefono}</a></dd></div>
        <div><dt>Email</dt><dd><a href={`mailto:${local.email}`}>{local.email}</a></dd></div>
        <div><dt>Redes</dt><dd><a href={local.instagram} target="_blank" rel="noreferrer">Instagram</a> <a href={local.facebook} target="_blank" rel="noreferrer">Facebook</a></dd></div>
        <div><dt>Pagos</dt><dd>Todos los medios de pago</dd></div>
      </dl>
    </footer>
  )
}

export default Pie
