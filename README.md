# Regalo para mi amiga

## Archivos
- `index.html`  estructura de la página (no hace falta tocarlo)
- `styles.css`  colores y diseño (los colores están al principio, en `:root`)
- `script.js`   AQUÍ van tus textos: `CONFIG` y la lista `REGALOS`
- `media/`      tus fotos y vídeos

## Ver la web
VS Code -> extensión "Live Server" -> botón "Go Live".
(También vale abrir `index.html` con doble clic.)

## Publicarla
Arrastra la carpeta entera a https://app.netlify.com/drop y te da un enlace.

## Sobres por día (25-31 de diciembre)
Cada sobre tiene `desbloqueo: "2026-12-25"` etc. en `script.js` y no se abre antes de esa fecha.
La fecha la toma del dispositivo de ella, así que si cambia la hora del móvil podría adelantarlos.

Para probarlo tú: en `CONFIG` pon `hoy: "2026-12-27"` y verás la web como si fuera ese día.
**Antes de entregarlo, déjalo vacío (`hoy: ""`).**

## Media
`media/sirio.jpg`, `media/video1.mp4` y `media/foto1.jpg` (ver `media/LEEME.txt`).

## Diseño (árbol, regalos y carta larga)
- Los 7 regalos están en `REGALOS` (`script.js`). Colores de paquete: `rojo`, `verde`, `dorado`, `lila`.
- La carta larga está en `CARTA` (`script.js`) y se ve a partir de `desbloqueo` (por defecto el 31 de diciembre).
  Pon `desbloqueo: ""` si quieres que se vea desde el principio.
- Los colores de la web están al principio de `styles.css`.
