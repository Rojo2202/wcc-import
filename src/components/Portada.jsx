import categorias from '../data/categorias.json'

// Las categorías son contenedores apilados, como en un puerto
function Portada({ productos, elegirCategoria }) {
  return (
    <section className="portada">
      <div className="portada__texto">
        <h1>Importador directo en Pilar</h1>
        <p>Tecnología, perfumes, Karseell y bazar para tu casa o tu negocio. Armá el pedido acá y lo cerramos por WhatsApp.</p>
        <a className="boton" href="#catalogo">Ver productos</a>
      </div>
      <nav className="pila" aria-label="Categorías">
        {categorias.map((categoria) => (
          <button
            key={categoria.id}
            type="button"
            className={`contenedor contenedor--${categoria.color}`}
            style={{ gridColumn: `span ${categoria.ancho}` }}
            onClick={() => elegirCategoria(categoria.id)}
          >
            {categoria.nombre}
            <small>{productos.filter((producto) => producto.categoria === categoria.id).length} productos</small>
          </button>
        ))}
      </nav>
    </section>
  )
}

export default Portada
