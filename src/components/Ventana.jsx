import { useEffect, useRef } from 'react'

// Ventana que se abre sobre la página. La usan la ficha y el carrito.
function Ventana({ clase, titulo, cerrar, children }) {
  const ventana = useRef(null)

  useEffect(() => {
    ventana.current.showModal()
  }, [])

  // Un toque en el fondo oscuro llega al <dialog> mismo, no a su contenido
  function tocar(evento) {
    if (evento.target === ventana.current) cerrar()
  }

  return (
    <dialog className={`ventana ${clase}`} ref={ventana} onClose={cerrar} onClick={tocar} aria-label={titulo}>
      <div className="ventana__contenido">
        <button type="button" className="ventana__cerrar" onClick={cerrar}>Cerrar</button>
        {children}
      </div>
    </dialog>
  )
}

export default Ventana
