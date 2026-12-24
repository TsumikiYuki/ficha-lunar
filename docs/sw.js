/* Ficha Lunar · funciona sem internet depois da primeira visita.
   Arquivos do site: tenta a rede primeiro (pra pegar atualizações) e usa a cópia guardada se estiver offline. */
const CACHE = 'ficha-lunar-v5'
const ARQUIVOS = ['./', 'index.html', 'estilo.css', 'app.js', 'exportar.js', 'gifenc.js', 'regras.json', 'texto-pt.json', 'texto-en.json', 'texto-es.json', 'texto-ja.json', 'texto-zh.json', 'icone-192.png', 'logo.png', 'logo-claro.png', 'idiomas-asia.js', 'manifest.webmanifest']
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ARQUIVOS)).then(() => self.skipWaiting())) })
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())) })
self.addEventListener('fetch', (e) => {
  const r = e.request
  if (r.method !== 'GET') return
  const url = new URL(r.url)
  const fonte = url.hostname.endsWith('gstatic.com') || url.hostname.endsWith('googleapis.com')
  if (url.origin !== location.origin && !fonte) return
  e.respondWith(fetch(r).then((resp) => { if (resp.ok) { const cp = resp.clone(); caches.open(CACHE).then((c) => c.put(r, cp)) } return resp }).catch(() => caches.match(r).then((m) => m || caches.match('index.html'))))
})
