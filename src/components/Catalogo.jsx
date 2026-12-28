import { useState } from 'react'
import categorias from '../data/categorias.json'
import Tarjeta from './Tarjeta'

const POR_CATEGORIA = 4

const ordenes = {
  recomendados: () => 0,
  menor: (a, b) => a.precio - b.precio,
  mayor: (a, b) => b.precio - a.precio,
}

// Pasa a minúsculas y saca los acentos, para que "camara" encuentre "Cámara"
function simplificar(texto) {
  return texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

function Catalogo({ productos, categoria, elegirCategoria, busqueda, pedido, cambiarCantidad }) {
  const [orden, setOrden] = useState('recomendados')

  const palabras = simplificar(busqueda).split(' ').filter(Boolean)
  const nombreDe = (id) => categorias.find((c) => c.id === id).nombre
  const filtrando = categoria !== '' || palabras.length > 0

  // Tienen que aparecer todas las palabras buscadas, en cualquier orden
  const encontrados = productos
    .filter((producto) => categoria === '' || producto.categoria === categoria)
    .filter((producto) => {
      const texto = simplificar(
        `${producto.nombre} ${producto.marca} ${producto.descripcion} ${nombreDe(producto.categoria)}`,
      )
      return palabras.every((palabra) => texto.includes(palabra))
    })
    .sort(ordenes[orden])

  const mostrar = (lista) => (
    <div className="grilla">
      {lista.map((producto) => (
        <Tarjeta
          key={producto.id}
          producto={producto}
          cantidad={pedido[producto.id] || 0}
          cambiarCantidad={cambiarCantidad}
        />
      ))}
    </div>
  )

  return (
    <section className="catalogo" id="catalogo" aria-label="Catálogo">
      <nav className="filtros" aria-label="Filtrar por categoría">
        <button type="button" aria-pressed={!filtrando} onClick={() => elegirCategoria('')}>Todo</button>
        {categorias.map((c) => (
          <button key={c.id} type="button" aria-pressed={categoria === c.id} onClick={() => elegirCategoria(c.id)}>
            {c.nombre}
          </button>
        ))}
      </nav>

      {filtrando ? (
        <>
          <div className="catalogo__titulo">
            <h2>{categoria ? nombreDe(categoria) : `Resultados para “${busqueda.trim()}”`}</h2>
            {encontrados.length > 1 && (
              <label>
                Ordenar{' '}
                <select value={orden} onChange={(evento) => setOrden(evento.target.value)}>
                  <option value="recomendados">Recomendados</option>
                  <option value="menor">Menor precio</option>
                  <option value="mayor">Mayor precio</option>
                </select>
              </label>
            )}
          </div>
          {encontrados.length > 0
            ? mostrar(encontrados)
            : <p>No encontramos ese producto. Probá con otra palabra o consultanos por WhatsApp.</p>}
        </>
      ) : (
        categorias.map((c) => {
          const suyos = productos.filter((producto) => producto.categoria === c.id)
          return (
            <section key={c.id}>
              <div className="catalogo__titulo">
                <h2>{c.nombre}</h2>
                {suyos.length > POR_CATEGORIA && (
                  <button type="button" className="enlace" onClick={() => elegirCategoria(c.id)} aria-label={`Ver los ${suyos.length} productos de ${c.nombre}`}>
                    Ver los {suyos.length}
                  </button>
                )}
              </div>
              {mostrar(suyos.slice(0, POR_CATEGORIA))}
            </section>
          )
        })
      )}
    </section>
  )
}

export default Catalogo
