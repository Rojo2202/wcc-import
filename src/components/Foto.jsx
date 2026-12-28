import local from '../data/local.json'
import categorias from '../data/categorias.json'

// Foto del producto. Si todavía no tiene, muestra la marca pintada en un contenedor.
function Foto({ producto, numero = 0 }) {
  if (producto.fotos.length === 0) {
    const { color } = categorias.find((categoria) => categoria.id === producto.categoria)
    return <div className={`foto contenedor contenedor--${color}`} aria-hidden="true">{producto.marca}</div>
  }
  return <img className="foto" src={local.fotos + producto.fotos[numero]} alt={producto.nombre} width="640" height="640" loading="lazy" />
}

export default Foto
