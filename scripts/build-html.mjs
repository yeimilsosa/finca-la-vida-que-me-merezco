/**
 * Genera la página completa en UN solo archivo HTML (fotos, videos, fuentes, estilos y código adentro).
 * Uso: npm run build:html  →  dist-html/Finca-La-Vida-Que-Me-Merezco.html
 *
 * - Fotos: data URI.
 * - Videos: se guardan en base64 y, al abrir la página, se convierten en archivos en memoria (blob),
 *   que los navegadores reproducen mejor que un data URI de varios MB.
 * - Fuentes: data URI dentro del CSS.
 */
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises'
import { join, extname } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const dist = join(root, 'dist')
const MIME = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.woff': 'font/woff' }
const b64 = async (p) => (await readFile(join(dist, p))).toString('base64')
const dataUri = async (p) => `data:${MIME[extname(p)]};base64,${await b64(p)}`

let html = await readFile(join(dist, 'index.html'), 'utf8')
const jsFile = html.match(/src="\.\/(assets\/index-[^"]+\.js)"/)[1]
const cssFile = html.match(/href="\.\/(assets\/index-[^"]+\.css)"/)[1]
let js = await readFile(join(dist, jsFile), 'utf8')
let css = await readFile(join(dist, cssFile), 'utf8')

// Fuentes dentro del CSS.
for (const [, f] of [...css.matchAll(/url\(\.\/([^)]+)\)/g)]) css = css.replaceAll(`url(./${f})`, `url(${await dataUri('assets/' + f)})`)

// Fotos y videos: cada ruta del código pasa a buscarse en window.__M.
const media = {}
const videos = {}
for (const [, p] of [...js.matchAll(/`((?:fotos|media)\/[a-z0-9-]+\.(?:webp|mp4))`/g)]) {
  js = js.replaceAll(`\`${p}\``, `window.__M[${JSON.stringify(p)}]`)
  if (p.endsWith('.mp4')) videos[p] = await b64(p)
  else media[p] = await dataUri(p)
}

const loader = `window.__M=${JSON.stringify(media)};(function(v){for(var k in v){var s=atob(v[k]),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);window.__M[k]=URL.createObjectURL(new Blob([a],{type:"video/mp4"}))}})(${JSON.stringify(videos)});`
const safe = (s) => s.replace(/<\/script/gi, '<\\/script')

html = html
  .replace(/\s*<link rel="preload"[^>]*>/, '')
  .replaceAll('href="./favicon.svg"', `href="${await dataUri('favicon.svg')}"`)
  .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`)
  .replace(/<script type="module"[^>]*><\/script>/, () => `<script>${safe(loader)}</script>\n<script type="module">${safe(js)}</script>`)

if (/(src|href)="\.\/(assets|fotos|media)\//.test(html) || /`(fotos|media)\//.test(js)) throw new Error('Quedó alguna ruta sin incrustar')
await mkdir(join(root, 'dist-html'), { recursive: true })
const out = join(root, 'dist-html', 'Finca-La-Vida-Que-Me-Merezco.html')
await writeFile(out, html)
const files = (await readdir(join(dist, 'fotos'))).length
console.log(`Listo: ${out} (${(Buffer.byteLength(html) / 1048576).toFixed(1)} MB, ${Object.keys(media).length} fotos de ${files}, ${Object.keys(videos).length} videos)`)
