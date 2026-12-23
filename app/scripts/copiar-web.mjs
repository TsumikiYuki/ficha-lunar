// Copia o site (../docs) para www/, sem os arquivos que só fazem sentido na web,
// e coloca as fontes dentro do app (funciona sem internet e não chama o Google).
import { cpSync, rmSync, mkdirSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs'
const fora = new Set(['CNAME', '404.html', 'sw.js', 'robots.txt', 'sitemap.xml', 'og.jpg', '.nojekyll', 'app'])
rmSync('www', { recursive: true, force: true }); mkdirSync('www')
cpSync('../docs', 'www', { recursive: true, filter: (src) => !fora.has(src.split(/[\\/]/).pop()) })

const fontes = [
  ['Cinzel', 'cinzel', [500, 600, 700]], ['Alegreya Sans', 'alegreya-sans', [400, 500, 700]],
  ['Chakra Petch', 'chakra-petch', [500, 600, 700]], ['IBM Plex Sans', 'ibm-plex-sans', [400, 500, 600]], ['IBM Plex Mono', 'ibm-plex-mono', [400, 500, 600]],
]
mkdirSync('www/fontes', { recursive: true })
let css = ''
for (const [familia, pasta, pesos] of fontes) for (const p of pesos) for (const sub of ['latin', 'latin-ext']) {
  const arq = `${pasta}-${sub}-${p}-normal.woff2`
  try { copyFileSync(`node_modules/@fontsource/${pasta}/files/${arq}`, `www/fontes/${arq}`) } catch { continue }
  css += `@font-face{font-family:'${familia}';font-style:normal;font-weight:${p};font-display:swap;src:url(${arq}) format('woff2')}\n`
}
writeFileSync('www/fontes/fontes.css', css)
let html = readFileSync('www/index.html', 'utf8')
html = html.replace(/<link rel="preconnect"[^>]*>\s*/g, '').replace(/<link href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="stylesheet" href="fontes/fontes.css">')
writeFileSync('www/index.html', html)
console.log('site copiado para www/ com fontes locais')
