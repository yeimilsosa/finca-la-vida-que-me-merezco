# Finca La Vida Que Me Merezco — sitio web

Página tipo landing para la finca: portada con video, bienvenida, experiencias, momentos, galería,
video completo, reservas por WhatsApp, ubicación, contacto y pie de página.

Hecha con React 19, TypeScript, Tailwind CSS 4 y Motion (animaciones). Las fuentes (Cormorant
Garamond y Montserrat) vienen incluidas; no depende de Google Fonts.

## Personalizar

Casi todo se edita en **`src/config/site.ts`**:

| Campo | Qué es |
|---|---|
| `whatsapp` | Número que recibe reservas y mensajes, solo números con indicativo (hoy `573045905544`). |
| `whatsappDisplay` | El número como se muestra en la página (hoy `+57 304 590 5544`). |
| `whatsappMessage` | Mensaje con el que abren los botones generales de WhatsApp. |
| `email`, `instagram`, `facebook` | Se muestran en Contacto y en el pie de página solo si tienen valor. |
| `location.address` | Dirección o referencia visible. |
| `location.mapsQuery` | Texto para el botón «Abrir en Google Maps». |
| `location.mapsEmbedUrl` | Mapa insertado: Google Maps → Compartir → Insertar un mapa → copiar solo el valor de `src`. |
| `location.directions` | Indicaciones para llegar, una por elemento de la lista. |
| `experiences` | Las seis tarjetas de experiencias (también son las opciones del formulario). |
| `gallery` | Fotos de la galería y su formato (`tall`, `portrait`, `square`, `wide`). |

Fotos: `public/fotos/` (hoy son cuadros del video de la finca, 720 × 1280). Para cambiar una foto,
reemplaza el archivo con el mismo nombre o cambia la ruta en `site.ts`. Fotos nuevas en formato WebP
y de máximo 1600 px de lado cargan rápido.

Videos (horizontales, 16:9): `public/media/portada.mp4` (portada, sin sonido, en bucle; primeros 15
segundos del video de la finca) y `public/media/video.mp4` (video completo de 41 s, con sonido
opcional; se descarga solo cuando el visitante llega a esa sección). Cada video se reproduce solo
mientras está a la vista. Pósters: `public/fotos/portada-poster.webp` y `public/fotos/video-poster.webp`.
Ningún texto ni botón de la página va encima de los videos; el texto «La vida que me merezco» que se
ve es parte del video.

## Trabajar en el proyecto

```bash
npm install
npm run dev      # vista local en http://localhost:5173
npm run build    # sitio listo en dist/
npm run build:html   # página completa en un solo archivo: dist-html/Finca-La-Vida-Que-Me-Merezco.html
```

## Publicar

- **Vercel:** importar la carpeta o el repositorio; Vercel detecta Vite solo
  (comando `npm run build`, carpeta de salida `dist`). Ahí mismo se conecta el dominio propio.
- **Cualquier hosting estático:** subir el contenido de `dist/`.

Al tener dominio propio, poner la URL definitiva en `index.html` (`og:image` y una etiqueta
`<link rel="canonical">`) para que los enlaces compartidos muestren la imagen.

## Lo que falta confirmar con la finca

- Correo e Instagram / Facebook.
- Dirección, mapa e indicaciones para llegar.
- Si las seis experiencias y sus textos corresponden a lo que la finca ofrece.
