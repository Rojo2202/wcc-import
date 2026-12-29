import { useEffect, useState } from 'react'
import todos from './data/productos.json'
import Encabezado from './components/Encabezado'
import Portada from './components/Portada'
import Catalogo from './components/Catalogo'
import Ficha from './components/Ficha'
import Carrito from './components/Carrito'
import Pie from './components/Pie'
import BotonWhatsapp from './components/BotonWhatsapp'

const productos = todos.filter((producto) => producto.disponible)

function leerPedidoGuardado() {
  try {
    return JSON.parse(localStorage.getItem('pedido-wcc')) || {}
  } catch {
    return {}
  }
}

// Cada producto tiene su link: #producto/lattafa-asad-100-ml
function productoDelLink() {
  const id = window.location.hash.replace('#producto/', '')
  return productos.find((producto) => producto.id === id)
}

function App() {
  // El pedido guarda cuántos hay de cada producto: { 'lattafa-asad-100-ml': 2 }
  const [pedido, setPedido] = useState(leerPedidoGuardado)
  const [carritoAbierto, setCarritoAbierto] = useState(false)
  const [productoAbierto, setProductoAbierto] = useState(productoDelLink)
  const [categoria, setCategoria] = useState('')
  const [busqueda, setBusqueda] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem('pedido-wcc', JSON.stringify(pedido))
    } catch {
      // Si el navegador no deja guardar, el pedido funciona igual
    }
  }, [pedido])

  // Cuando cambia el link (al tocar un producto o volver atrás) cambia la ficha
  useEffect(() => {
    const actualizar = () => setProductoAbierto(productoDelLink())
    window.addEventListener('hashchange', actualizar)
    return () => window.removeEventListener('hashchange', actualizar)
  }, [])

  function cerrarFicha() {
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    setProductoAbierto(undefined)
  }

  function cambiarCantidad(id, cantidad) {
    setPedido((anterior) => ({ ...anterior, [id]: Math.max(0, cantidad) }))
  }

  function irAlCatalogo() {
    document.getElementById('catalogo').scrollIntoView()
  }

  function elegirCategoria(id) {
    setCategoria(id)
    setBusqueda('')
    irAlCatalogo()
  }

  function buscar(texto) {
    setBusqueda(texto)
    setCategoria('')
  }

  const items = productos
    .filter((producto) => pedido[producto.id] > 0)
    .map((producto) => ({ producto, cantidad: pedido[producto.id] }))
  const unidades = items.reduce((suma, item) => suma + item.cantidad, 0)

  return (
    <>
      <Encabezado
        busqueda={busqueda}
        buscar={buscar}
        verResultados={irAlCatalogo}
        unidades={unidades}
        abrirCarrito={() => setCarritoAbierto(true)}
      />
      <main>
        <Portada productos={productos} elegirCategoria={elegirCategoria} />
        <Catalogo
          productos={productos}
          categoria={categoria}
          elegirCategoria={elegirCategoria}
          busqueda={busqueda}
          pedido={pedido}
          cambiarCantidad={cambiarCantidad}
        />
      </main>
      <Pie />
      <BotonWhatsapp />

      {productoAbierto && (
        <Ficha
          key={productoAbierto.id}
          producto={productoAbierto}
          cantidad={pedido[productoAbierto.id] || 0}
          cambiarCantidad={cambiarCantidad}
          cerrar={cerrarFicha}
        />
      )}
      {carritoAbierto && (
        <Carrito
          items={items}
          cambiarCantidad={cambiarCantidad}
          vaciar={() => setPedido({})}
          cerrar={() => setCarritoAbierto(false)}
        />
      )}
    </>
  )
}

export default App
