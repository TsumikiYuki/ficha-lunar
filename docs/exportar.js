/* Ficha Lunar · baixar a ficha como imagem (PNG/JPG/GIF) ou JSON.
   Desenha um cartão no formato de celular (1080×1920) num canvas. Usa as cores do tema atual. */
{
'use strict'
const FL = window.FichaLunar

// lê uma variável de cor do tema já resolvida (rgb), mesmo se for color-mix
function corVar(nome) {
  const el = document.createElement('i')
  el.style.color = getComputedStyle(document.body).getPropertyValue(nome).trim() || '#fff'
  document.body.appendChild(el)
  const c = getComputedStyle(el).color
  el.remove()
  return c
}
function img(src) { return new Promise((ok) => { if (!src) return ok(null); const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src }) }
function cobrir(ctx, im, x, y, w, h) {
  const s = Math.max(w / im.width, h / im.height), iw = im.width * s, ih = im.height * s
  ctx.drawImage(im, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih)
}
function caixa(ctx, x, y, w, h, r, fundo, borda, lw = 3) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r)
  if (fundo) { ctx.fillStyle = fundo; ctx.fill() }
  if (borda) { ctx.strokeStyle = borda; ctx.lineWidth = lw; ctx.stroke() }
}
function texto(ctx, s, x, y, fonte, cor, al = 'center', max) {
  ctx.font = fonte; ctx.fillStyle = cor; ctx.textAlign = al; ctx.textBaseline = 'alphabetic'
  s = String(s)
  if (max) while (ctx.measureText(s).width > max && s.length > 3) s = s.slice(0, -2) + '…'
  ctx.fillText(s, x, y)
}
function estrelas(n, seed) { let a = seed; const r = () => ((a = (a * 9301 + 49297) % 233280) / 233280); return Array.from({ length: n }, () => ({ x: r(), y: r(), s: r() * 2.2 + 0.6, f: r() * Math.PI * 2 })) }

async function preparar() {
  const f = FL.atual(), k = FL.calc(f)
  const tema = f.visual.tema || 'lunar'
  const fonteD = tema === 'neon' ? 'Chakra Petch' : 'Cinzel', fonteC = tema === 'neon' ? 'IBM Plex Sans' : 'Alegreya Sans'
  await Promise.all([document.fonts.load(`700 60px "${fonteD}"`), document.fonts.load(`500 30px "${fonteC}"`), document.fonts.load(`700 30px "${fonteC}"`)]).catch(() => {})
  const C = { bg: corVar('--bg'), bg2: corVar('--bg2'), linha: corVar('--linha2'), txt: corVar('--txt'), txt2: corVar('--txt2'), mudo: corVar('--mudo'), cor: corVar('--cor'), corT: corVar('--corT'), ouro: corVar('--ouro'), pv: corVar('--pv'), ok: corVar('--ok') }
  const [ret, fundo] = await Promise.all([img(f.visual.retrato), img(f.visual.fundo === 'imagem' ? f.visual.img : '')])
  return { f, k, C, tema, D: `"${fonteD}"`, B: `"${fonteC}"`, ret, fundo, ceu: estrelas(140, 7) }
}

// desenha um quadro do cartão; t vai de 0 a 1 (animação do GIF)
function desenhar(ctx, P, t = 0) {
  const { f, k, C, D, B, tema } = P, W = 1080, H = 1920, T = FL.t, nm = FL.nm, sg = FL.sg
  const raio = f.visual.canto === 'redondo' ? 22 : 4
  // fundo
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H)
  if (P.fundo) { cobrir(ctx, P.fundo, 0, 0, W, H); const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,.35)'); g.addColorStop(.55, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,.8)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H) }
  else if (tema !== 'pergaminho') {
    const g = ctx.createRadialGradient(W / 2, -200, 50, W / 2, -200, 1300); g.addColorStop(0, tema === 'neon' ? C.bg2 : '#2c2360'); g.addColorStop(1, C.bg); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
    for (const e of P.ceu) { ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(e.f + t * Math.PI * 2)); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(e.x * W, e.y * H, e.s, 0, 7); ctx.fill() }
    ctx.globalAlpha = 1
    if (tema === 'lunar') { const lg = ctx.createRadialGradient(930, 150, 40, 930, 150, 200); lg.addColorStop(0, 'rgba(246,241,223,.35)'); lg.addColorStop(1, 'rgba(246,241,223,0)'); ctx.fillStyle = lg; ctx.fillRect(700, 0, 380, 380); ctx.fillStyle = '#f6f1df'; ctx.beginPath(); ctx.arc(930, 150, 52, 0, 7); ctx.fill() }
  } else { const g = ctx.createRadialGradient(200, 0, 50, 200, 0, 1600); g.addColorStop(0, '#fff8e6'); g.addColorStop(1, C.bg); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H) }
  const brilho = 0.5 + 0.5 * Math.sin(t * Math.PI * 2)
  // cabeçalho: retrato + nome
  const fx = 60, fy = 70, fw = 300, fh = 400
  ctx.save(); ctx.beginPath(); ctx.roundRect(fx, fy, fw, fh, raio); ctx.clip()
  ctx.fillStyle = C.bg2; ctx.fillRect(fx, fy, fw, fh)
  if (P.ret) cobrir(ctx, P.ret, fx, fy, fw, fh); else texto(ctx, (f.nome || '?')[0], fx + fw / 2, fy + fh / 2 + 60, `700 170px ${D}`, C.corT)
  ctx.restore()
  caixa(ctx, fx, fy, fw, fh, raio, null, C.ouro, 5)
  const nx = 400
  texto(ctx, f.nome || T('semNome'), nx, 150, `700 74px ${D}`, C.txt, 'left', 620)
  texto(ctx, nm('cl', f.classe) + ' ' + f.nivel, nx, 230, `700 50px ${D}`, C.corT, 'left', 620)
  texto(ctx, nm('ra', f.raca), nx, 295, `500 38px ${B}`, C.txt2, 'left', 620)
  const sub = FL.nomeSub(f)
  if (sub) texto(ctx, sub, nx, 345, `500 34px ${B}`, C.txt2, 'left', 620)
  texto(ctx, f.bg === 'acolyte' ? nm('bg', 'acolyte') : f.bgNome || '', nx, sub ? 395 : 345, `500 32px ${B}`, C.mudo, 'left', 620)
  ctx.fillStyle = C.ouro; ctx.fillRect(nx, 430, 600, 3)
  // linha 1: iniciativa, PV, deslocamento
  const big = (x, y, w, h, rot, val, sub2, borda, corV, lw = 4) => {
    caixa(ctx, x, y, w, h, raio, C.bg2, borda, lw)
    texto(ctx, rot.toUpperCase(), x + w / 2, y + 50, `600 26px ${D}`, C.txt2)
    texto(ctx, val, x + w / 2, y + h / 2 + 48, `700 ${h > 230 ? 120 : 96}px ${D}`, corV || C.txt)
    if (sub2) texto(ctx, sub2, x + w / 2, y + h - 22, `500 24px ${B}`, C.mudo, 'center', w - 20)
  }
  const y1 = 500, desl = FL.idioma() === 'en' ? [k.desl, 'ft'] : [String(Math.round(k.desl * 3) / 10).replace('.', ','), 'm']
  big(60, y1 + 20, 300, 230, T('iniciativa'), sg(k.ini), '', C.cor)
  ctx.save(); ctx.shadowColor = C.pv; ctx.shadowBlur = 20 + 30 * brilho
  big(390, y1, 300, 270, T('pv'), k.pvMax, T('maximo') + ' ' + k.pvMax, C.pv, C.txt, 6)
  ctx.restore(); big(390, y1, 300, 270, T('pv'), k.pvMax, T('maximo') + ' ' + k.pvMax, C.pv, C.txt, 6)
  big(720, y1 + 20, 300, 230, T('desl'), desl[0], desl[1], C.cor)
  // linha 2
  const y2 = 800
  big(60, y2, 300, 210, T('dv'), f.nivel + 'd' + k.c.hd, '', C.linha, null, 3)
  big(390, y2, 300, 210, T('ca'), k.ca, k.caNota, C.linha, null, 3)
  big(720, y2, 300, 210, T('prof'), sg(k.prof), '', C.linha, null, 3)
  // atributos 3×2
  const y3 = 1050, aw = 300, ah = 190
  FL.ATR.forEach((a, i) => {
    const x = 60 + (i % 3) * 330, y = y3 + Math.floor(i / 3) * 215
    caixa(ctx, x, y, aw, ah, raio, C.bg2, C.linha, 3)
    texto(ctx, nm('ab', a), x + aw / 2, y + 48, `700 32px ${D}`, C.txt, 'center', aw - 20)
    texto(ctx, k.A[a], x + 70, y + 140, `700 64px ${D}`, C.txt)
    texto(ctx, sg(k.M[a]), x + aw / 2 + 10, y + 140, `700 64px ${D}`, C.corT)
    const sv = k.M[a] + (k.saves.includes(a) ? k.prof : 0)
    texto(ctx, sg(sv), x + aw - 50, y + 140, `700 40px ${D}`, k.saves.includes(a) ? C.ok : C.txt2)
    texto(ctx, T('valor') + '   ' + T('mod') + '   ' + T('salv'), x + aw / 2, y + 178, `500 20px ${B}`, C.mudo)
  })
  // perícias proficientes + ataques
  const y4 = 1500
  caixa(ctx, 60, y4, 470, 330, raio, C.bg2, C.linha, 3)
  texto(ctx, '✦ ' + T('abaPericias'), 85, y4 + 52, `700 32px ${D}`, C.corT, 'left')
  k.pericias.filter((s) => s.p).slice(0, 7).forEach((s, i) => {
    texto(ctx, nm('sk', s.id) + (s.e ? ' ★' : ''), 85, y4 + 100 + i * 34, `500 28px ${B}`, C.txt, 'left', 330)
    texto(ctx, sg(s.v), 505, y4 + 100 + i * 34, `700 28px ${B}`, C.corT, 'right')
  })
  caixa(ctx, 550, y4, 470, 330, raio, C.bg2, C.linha, 3)
  if (k.mag) {
    texto(ctx, '✦ ' + T('abaMagias'), 575, y4 + 52, `700 32px ${D}`, C.corT, 'left')
    texto(ctx, T('cd') + ' ' + k.mag.cd + '   ' + T('ataqueMag') + ' ' + sg(k.mag.atq), 575, y4 + 100, `700 28px ${B}`, C.txt, 'left', 430)
    const ids = [...new Set([...f.mag.c, ...(k.mag.tipo === 'p' ? f.mag.p : f.mag.k), ...k.mag.dom])].slice(0, 6)
    ids.forEach((id, i) => texto(ctx, nm('sp', id), 575, y4 + 145 + i * 30, `500 25px ${B}`, C.txt2, 'left', 430))
  } else {
    texto(ctx, '✦ ' + T('abaAtaques'), 575, y4 + 52, `700 32px ${D}`, C.corT, 'left')
    k.ataques.slice(0, 5).forEach((a, i) => {
      texto(ctx, a.n, 575, y4 + 100 + i * 46, `600 28px ${B}`, C.txt, 'left', 300)
      texto(ctx, sg(a.bon), 995, y4 + 100 + i * 46, `700 28px ${B}`, C.corT, 'right')
      texto(ctx, (a.dado ? a.dado + sg(a.dmg) : a.dmg) + ' ' + a.tipo, 575, y4 + 124 + i * 46, `500 20px ${B}`, C.mudo, 'left', 420)
    })
  }
  texto(ctx, 'Ficha Lunar ✦ Lunar Neko · @lunarnekobr', W / 2, H - 40, `500 26px ${B}`, C.mudo)
}

function canvasDe(P, t, escala = 1) {
  const c = document.createElement('canvas'); c.width = 1080 * escala; c.height = 1920 * escala
  const ctx = c.getContext('2d'); ctx.scale(escala, escala); desenhar(ctx, P, t)
  return c
}
const blobDe = (c, tipo, q) => new Promise((ok) => c.toBlob(ok, tipo, q))

// salva pelo Claude (quando o site roda dentro do claude.ai) ou baixa direto (GitHub Pages)
async function salvarArquivo(nome, dados) {
  const dl = window.claude?.use ? await Promise.race([window.claude.use('downloads'), new Promise((r) => setTimeout(() => r(null), 4000))]) : null
  if (dl) { await dl.save({ filename: nome, data: dados }); return }
  const url = URL.createObjectURL(dados instanceof Blob ? dados : new Blob([dados]))
  const a = document.createElement('a'); a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}

let gifenc = null
async function fazerGif(P) {
  gifenc = gifenc || (await import(new URL('gifenc.js', document.baseURI).href))
  const { GIFEncoder, quantize, applyPalette } = gifenc
  const N = 16, esc = 0.5, enc = GIFEncoder()
  for (let i = 0; i < N; i++) {
    const c = canvasDe(P, i / N, esc)
    const { data, width, height } = c.getContext('2d').getImageData(0, 0, c.width, c.height)
    const pal = quantize(data, 256), idx = applyPalette(data, pal)
    enc.writeFrame(idx, width, height, { palette: pal, delay: 90 })
    await new Promise((r) => setTimeout(r, 0))
  }
  enc.finish()
  return new Blob([enc.bytes()], { type: 'image/gif' })
}

FL.baixar = async function (formato) {
  const f = FL.atual()
  const base = (f.nome || 'ficha').normalize('NFC').replace(/[^\p{L}\p{N} _.-]+/gu, '').trim() || 'ficha'
  if (formato === 'json') return salvarArquivo(base + '.json', JSON.stringify({ ...f, hist: [] }, null, 1))
  const P = await preparar()
  if (formato === 'gif') return salvarArquivo(base + '.gif', await fazerGif(P))
  const c = canvasDe(P, 0.25)
  if (formato === 'jpg') return salvarArquivo(base + '.jpg', await blobDe(c, 'image/jpeg', 0.92))
  return salvarArquivo(base + '.png', await blobDe(c, 'image/png'))
}
}
