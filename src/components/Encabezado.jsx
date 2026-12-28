import local from '../data/local.json'

function Encabezado({ busqueda, buscar, verResultados, unidades, abrirCarrito }) {
  function enviar(evento) {
    evento.preventDefault()
    verResultados()
  }

  return (
    <header className="encabezado">
      <a className="encabezado__logo" href="./">
        <img src={local.logo} alt={local.nombre} width="200" height="107" />
      </a>
      <form role="search" onSubmit={enviar}>
        <input
          type="search"
          value={busqueda}
          onChange={(evento) => {
            buscar(evento.target.value)
            verResultados()
          }}
          placeholder="Buscar productos"
          aria-label="Buscar productos"
        />
      </form>
      <button type="button" className="encabezado__pedido" onClick={abrirCarrito}>
        Mi pedido {unidades > 0 && <span>{unidades}</span>}
      </button>
    </header>
  )
}

export default Encabezado
