# WCC Import

Catálogo con pedido por WhatsApp. React con Vite.

```
npm install
npm run dev -- --port 5180   # para trabajar
npm run build                # deja la página lista en dist/
```

## Cambiar productos: `src/data/productos.json`

- `precio`: número sin puntos ni signo, por ejemplo `55000`.
- `precioAnterior`: el precio tachado, o `null` si no tiene oferta.
- `fotos`: nombres de los archivos dentro de `public/fotos/`, la principal primero. Con `[]` muestra la marca sobre un contenedor.
- `categoria`: un `id` de `categorias.json`.
- `disponible`: con `false` desaparece de la tienda.
- `id`: no se puede repetir. Es el link del producto (`#producto/lattafa-asad-100-ml`).

En la portada se ven los primeros 4 productos de cada categoría, según el orden del archivo.

## Otros datos

- `src/data/local.json`: WhatsApp, email, horario, redes y logo.
- `src/data/categorias.json`: nombre, color (`rojo`, `azul`, `gris`, `claro`) y ancho del contenedor (cada fila suma 6).

Cada cambio que se sube a `main` publica la página solo.

## Cuando sea la página oficial

Borrar la línea `noindex` de `index.html` para que aparezca en Google.
