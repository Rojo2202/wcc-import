import local from './data/local.json'

export function pesos(numero) {
  return '$' + numero.toLocaleString('es-AR')
}

// Porcentaje de descuento, o 0 si no hay precio anterior
export function descuento({ precio, precioAnterior }) {
  return precioAnterior ? Math.round((1 - precio / precioAnterior) * 100) : 0
}

// items: [{ producto, cantidad }]
export function calcularTotal(items) {
  return items.reduce((suma, item) => suma + item.producto.precio * item.cantidad, 0)
}

export function linkDeWhatsapp(mensaje) {
  return `https://wa.me/${local.whatsapp}?text=${encodeURIComponent(mensaje)}`
}

export function mensajeDelPedido(items, datos) {
  const lineas = [
    '¡Hola WCC! Quiero hacer este pedido:',
    '',
    ...items.map(
      ({ producto, cantidad }) =>
        `${cantidad} x ${producto.nombre}: ${pesos(producto.precio * cantidad)}`,
    ),
    '',
    `*Total: ${pesos(calcularTotal(items))}*`,
    '',
    `Nombre: ${datos.nombre}`,
    `Localidad: ${datos.localidad}`,
    datos.notas !== '' && `Aclaraciones: ${datos.notas}`,
  ]

  // Saca las líneas que no corresponden (las que quedaron en false)
  return lineas.filter((linea) => linea !== false).join('\n')
}
