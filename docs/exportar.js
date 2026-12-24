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
  await Promise.all(Object.values(LOGOS).map((i) => i.decode ? i.decode().catch(() => {}) : 0))
  const f = FL.atual(), k = FL.calc(f)
  const tema = f.visual.tema || 'lunar'
  const fonteD = tema === 'neon' ? 'Chakra Petch' : 'Cinzel', fonteC = tema === 'neon' ? 'IBM Plex Sans' : 'Alegreya Sans'
  await Promise.all([document.fonts.load(`700 60px "${fonteD}"`), document.fonts.load(`500 30px "${fonteC}"`), document.fonts.load(`700 30px "${fonteC}"`)]).catch(() => {})
  const C = { bg: corVar('--bg'), bg2: corVar('--bg2'), linha: corVar('--linha2'), txt: corVar('--txt'), txt2: corVar('--txt2'), mudo: corVar('--mudo'), cor: corVar('--cor'), corT: corVar('--corT'), ouro: corVar('--ouro'), pv: corVar('--pv'), ok: corVar('--ok') }
  const [ret, fundo] = await Promise.all([img(f.visual.retrato), img(f.visual.fundo === 'imagem' ? f.visual.img : '')])
  return { f, k, C, tema, D: `"${fonteD}"`, B: `"${fonteC}"`, ret, fundo, ceu: estrelas(140, 7), raio: f.visual.canto === 'redondo' ? 22 : 4 }
}

// ---------- partes comuns
function fundo(ctx, P, t) {
  const { C, tema } = P, W = 1080, H = 1920
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H)
  if (P.fundo) {
    cobrir(ctx, P.fundo, 0, 0, W, H)
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(.5, 'rgba(0,0,0,.7)'); g.addColorStop(1, 'rgba(0,0,0,.85)')
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
  } else if (tema !== 'pergaminho') {
    const g = ctx.createRadialGradient(W / 2, -200, 50, W / 2, -200, 1300); g.addColorStop(0, tema === 'neon' ? C.bg2 : '#2c2360'); g.addColorStop(1, C.bg); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
    for (const e of P.ceu) { ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(e.f + t * Math.PI * 2)); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(e.x * W, e.y * H, e.s, 0, 7); ctx.fill() }
    ctx.globalAlpha = 1
    if (tema === 'lunar') { const lg = ctx.createRadialGradient(930, 150, 40, 930, 150, 200); lg.addColorStop(0, 'rgba(246,241,223,.35)'); lg.addColorStop(1, 'rgba(246,241,223,0)'); ctx.fillStyle = lg; ctx.fillRect(700, 0, 380, 380); ctx.fillStyle = '#f6f1df'; ctx.beginPath(); ctx.arc(930, 150, 52, 0, 7); ctx.fill() }
  } else { const g = ctx.createRadialGradient(200, 0, 50, 200, 0, 1600); g.addColorStop(0, '#fff8e6'); g.addColorStop(1, C.bg); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H) }
}
function painel(ctx, P, x, y, w, h, alfa = 0.96) {
  ctx.save(); ctx.globalAlpha = alfa; caixa(ctx, x, y, w, h, P.raio, P.C.bg2, null); ctx.restore()
  caixa(ctx, x, y, w, h, P.raio, null, P.C.linha, 3)
}
const LOGOS = {}
for (const [k, src] of [['escuro', 'logo.png'], ['claro', 'logo-claro.png']]) { const i = new Image(); i.src = src; LOGOS[k] = i }
function rodape(ctx, P, pag, total) {
  const lg = LOGOS[P.tema === 'pergaminho' ? 'claro' : 'escuro']
  if (lg.complete && lg.naturalWidth) ctx.drawImage(lg, 40, 1846, 150, 150 * lg.naturalHeight / lg.naturalWidth)
  texto(ctx, 'Lunar Neko · @lunarnekobr · ficha.lunarneko.com.br' + (total > 1 ? '   ·   ' + pag + '/' + total : ''), 540, 1880, `500 26px ${P.B}`, P.C.mudo)
}
// cabeçalho pequeno das páginas 2 e 3
function cabPequeno(ctx, P, titulo) {
  const { f, C, D, B } = P, nm = FL.nm
  painel(ctx, P, 60, 50, 960, 190)
  ctx.save(); ctx.beginPath(); ctx.roundRect(80, 70, 112, 150, P.raio / 2); ctx.clip(); ctx.fillStyle = C.bg; ctx.fillRect(80, 70, 112, 150)
  if (P.ret) cobrir(ctx, P.ret, 80, 70, 112, 150); else texto(ctx, (f.nome || '?')[0], 136, 170, `700 70px ${D}`, C.corT)
  ctx.restore(); caixa(ctx, 80, 70, 112, 150, P.raio / 2, null, C.ouro, 3)
  texto(ctx, f.nome || FL.t('semNome'), 220, 125, `700 54px ${D}`, C.txt, 'left', 560)
  texto(ctx, nm('ra', f.raca) + ' · ' + nm('cl', f.classe) + ' ' + f.nivel, 220, 180, `500 32px ${B}`, C.txt2, 'left', 560)
  texto(ctx, titulo, 995, 125, `700 40px ${D}`, C.corT, 'right', 230)
}

// ---------- página 1: personagem
function pagina1(ctx, P, t) {
  const { f, k, C, D, B } = P, T = FL.t, nm = FL.nm, sg = FL.sg, raio = P.raio
  const brilho = 0.5 + 0.5 * Math.sin(t * Math.PI * 2)
  painel(ctx, P, 40, 50, 1000, 440, 0.94)
  const fx = 60, fy = 70, fw = 300, fh = 400
  ctx.save(); ctx.beginPath(); ctx.roundRect(fx, fy, fw, fh, raio); ctx.clip()
  ctx.fillStyle = C.bg2; ctx.fillRect(fx, fy, fw, fh)
  if (P.ret) cobrir(ctx, P.ret, fx, fy, fw, fh); else texto(ctx, (f.nome || '?')[0], fx + fw / 2, fy + fh / 2 + 60, `700 170px ${D}`, C.corT)
  ctx.restore()
  caixa(ctx, fx, fy, fw, fh, raio, null, C.ouro, 5)
  const nx = 400
  texto(ctx, f.nome || T('semNome'), nx, 150, `700 74px ${D}`, C.txt, 'left', 610)
  texto(ctx, nm('cl', f.classe) + ' ' + f.nivel, nx, 230, `700 50px ${D}`, C.corT, 'left', 610)
  texto(ctx, nm('ra', f.raca), nx, 295, `500 38px ${B}`, C.txt2, 'left', 610)
  const sub = FL.nomeSub(f)
  if (sub) texto(ctx, sub, nx, 345, `500 34px ${B}`, C.txt2, 'left', 610)
  texto(ctx, f.bg === 'acolyte' ? nm('bg', 'acolyte') : f.bgNome || '', nx, sub ? 395 : 345, `500 32px ${B}`, C.mudo, 'left', 610)
  ctx.fillStyle = C.ouro; ctx.fillRect(nx, 430, 600, 3)
  const big = (x, y, w, h, rot, val, sub2, borda, corV, lw = 4) => {
    caixa(ctx, x, y, w, h, raio, C.bg2, borda, lw)
    texto(ctx, rot.toUpperCase(), x + w / 2, y + 50, `600 26px ${D}`, C.txt2)
    texto(ctx, val, x + w / 2, y + h / 2 + 48, `700 ${h > 230 ? 120 : 96}px ${D}`, corV || C.txt)
    if (sub2) texto(ctx, sub2, x + w / 2, y + h - 22, `500 24px ${B}`, C.mudo, 'center', w - 20)
  }
  const y1 = 520, desl = FL.idioma() === 'en' ? [k.desl, 'ft'] : FL.idioma() === 'zh' ? [k.desl, '尺'] : [(['pt', 'es'].includes(FL.idioma()) ? (x) => String(x).replace('.', ',') : String)(Math.round(k.desl * 3) / 10), 'm']
  big(60, y1 + 20, 300, 230, T('iniciativa'), sg(k.ini), '', C.cor)
  ctx.save(); ctx.shadowColor = C.pv; ctx.shadowBlur = 20 + 30 * brilho
  big(390, y1, 300, 270, T('pv'), k.pvMax, T('maximo') + ' ' + k.pvMax, C.pv, C.txt, 6)
  ctx.restore(); big(390, y1, 300, 270, T('pv'), k.pvMax, T('maximo') + ' ' + k.pvMax, C.pv, C.txt, 6)
  big(720, y1 + 20, 300, 230, T('desl'), desl[0], desl[1], C.cor)
  const y2 = 820
  big(60, y2, 300, 210, T('dv'), f.nivel + 'd' + k.c.hd, '', C.linha, null, 3)
  big(390, y2, 300, 210, T('ca'), k.ca, k.caNota, C.linha, null, 3)
  big(720, y2, 300, 210, T('prof'), sg(k.prof), '', C.linha, null, 3)
  const y3 = 1060, aw = 300, ah = 200
  FL.ATR.forEach((a, i) => {
    const x = 60 + (i % 3) * 330, y = y3 + Math.floor(i / 3) * 225
    caixa(ctx, x, y, aw, ah, raio, C.bg2, C.linha, 3)
    texto(ctx, nm('ab', a), x + aw / 2, y + 48, `700 32px ${D}`, C.txt, 'center', aw - 20)
    texto(ctx, T('valor'), x + 60, y + 88, `600 20px ${B}`, C.mudo); texto(ctx, T('mod'), x + aw / 2, y + 88, `600 20px ${B}`, C.mudo); texto(ctx, T('salv'), x + aw - 55, y + 88, `600 20px ${B}`, C.mudo)
    texto(ctx, k.A[a], x + 60, y + 160, `700 60px ${D}`, C.txt)
    texto(ctx, sg(k.M[a]), x + aw / 2, y + 160, `700 60px ${D}`, C.corT)
    texto(ctx, sg(k.sv[a].v), x + aw - 55, y + 160, `700 44px ${D}`, k.sv[a].p ? C.ok : C.txt2)
  })
  // faixa de resumo
  const y4 = 1530
  painel(ctx, P, 60, y4, 960, 290)
  const linhas = [
    [T('percPassiva'), 10 + k.pericias.find((s) => s.id === 'perception').v],
    ...(k.mag ? [[T('cd') + ' ' + T('abaMagias').toLowerCase(), k.mag.cd], [T('ataqueMag') + ' ' + T('abaMagias').toLowerCase(), sg(k.mag.atq)]] : []),
    ...k.ataques.slice(0, k.mag ? 2 : 4).map((a) => [a.n, sg(a.bon) + '  ' + (a.dado ? a.dado + sg(a.dmg) : a.dmg)]),
  ].slice(0, 5)
  linhas.forEach(([a, b], i) => {
    texto(ctx, a, 90, y4 + 60 + i * 50, `500 32px ${B}`, C.txt, 'left', 560)
    texto(ctx, b, 990, y4 + 60 + i * 50, `700 32px ${B}`, C.corT, 'right')
  })
}

// ---------- página 2: perícias, salvaguardas, ataques, idiomas e itens (consulta)
function pagina2(ctx, P) {
  const { f, k, C, D, B } = P, T = FL.t, nm = FL.nm, sg = FL.sg
  cabPequeno(ctx, P, T('abaPericias'))
  // perícias: todas as 18
  painel(ctx, P, 60, 270, 530, 1000)
  texto(ctx, '✦ ' + T('abaPericias'), 90, 325, `700 34px ${D}`, C.corT, 'left')
  let y = 372
  for (const a of FL.ATR) {
    const lista = k.pericias.filter((s) => s.ab === a)
    if (!lista.length) continue
    texto(ctx, nm('ab', a).toUpperCase(), 90, y, `700 24px ${D}`, C.corT, 'left', 360)
    texto(ctx, sg(k.M[a]), 565, y, `600 22px ${B}`, C.txt2, 'right')
    ctx.fillStyle = C.ouro; ctx.globalAlpha = 0.45; ctx.fillRect(90, y + 9, 475, 2); ctx.globalAlpha = 1
    y += 42
    for (const s of lista) {
      if (s.p) { ctx.fillStyle = s.e ? C.ok : C.cor; ctx.save(); ctx.translate(100, y - 10); ctx.rotate(Math.PI / 4); ctx.fillRect(-7, -7, 14, 14); ctx.restore() }
      else { ctx.strokeStyle = C.mudo; ctx.lineWidth = 2; ctx.save(); ctx.translate(100, y - 10); ctx.rotate(Math.PI / 4); ctx.strokeRect(-7, -7, 14, 14); ctx.restore() }
      texto(ctx, nm('sk', s.id), 122, y, `${s.p ? 700 : 500} 28px ${B}`, s.p ? C.txt : C.txt2, 'left', 360)
      texto(ctx, sg(s.v), 565, y, `700 30px ${B}`, s.p ? C.corT : C.txt, 'right')
      y += 37
    }
    y += 8
  }
  texto(ctx, '◆ ' + T('prof') + '   ◆ ' + T('especialista').split(' (')[0], 565, 325, `500 20px ${B}`, C.mudo, 'right', 260)
  // salvaguardas
  painel(ctx, P, 610, 270, 410, 400)
  texto(ctx, '✦ ' + T('salvs'), 640, 325, `700 34px ${D}`, C.corT, 'left', 360)
  FL.ATR.forEach((a, i) => {
    const y = 385 + i * 47, pr = k.sv[a].p
    texto(ctx, nm('ab', a), 640, y, `${pr ? 700 : 500} 29px ${B}`, pr ? C.txt : C.txt2, 'left', 260)
    texto(ctx, sg(k.sv[a].v), 995, y, `700 32px ${B}`, pr ? C.ok : C.txt, 'right')
  })
  texto(ctx, T('percPassiva') + ' ' + (10 + k.pericias.find((s) => s.id === 'perception').v), 640, 660 - 6, `600 24px ${B}`, C.txt2, 'left', 360)
  // ataques
  painel(ctx, P, 610, 690, 410, 580)
  texto(ctx, '✦ ' + T('abaAtaques'), 640, 745, `700 34px ${D}`, C.corT, 'left')
  k.ataques.slice(0, 7).forEach((a, i) => {
    const y = 800 + i * 66
    texto(ctx, a.n, 640, y, `700 28px ${B}`, C.txt, 'left', 270)
    texto(ctx, sg(a.bon), 995, y, `700 30px ${B}`, C.corT, 'right')
    texto(ctx, (a.dado ? a.dado + sg(a.dmg) : a.dmg) + ' ' + a.tipo, 640, y + 28, `500 22px ${B}`, C.mudo, 'left', 350)
  })
  // idiomas, proficiências e itens
  painel(ctx, P, 60, 1290, 960, 540)
  texto(ctx, '✦ ' + T('abaItens'), 90, 1345, `700 34px ${D}`, C.corT, 'left')
  const itens = f.itens.map((i) => (i.q > 1 ? i.q + '× ' : '') + FL.nomeItem(i))
  const col = Math.ceil(itens.length / 2)
  itens.slice(0, 20).forEach((n, i) => texto(ctx, '• ' + n, i < col ? 90 : 560, 1395 + (i % col) * 36, `500 26px ${B}`, C.txt2, 'left', 440))
  const m = f.moedas, moe = ['po', 'pp', 'pc', 'pe', 'pl'].map((c) => [FL.moedaSig(c), m[c]]).filter((x) => x[1]).map((x) => x[1] + ' ' + x[0]).join(' · ')
  const yl = 1395 + Math.min(col, 10) * 36 + 14
  texto(ctx, (moe ? moe + '   ·   ' : '') + T('idiomas') + ': ' + FL.idiomasTxt(f), 90, Math.min(yl, 1805), `600 24px ${B}`, C.txt, 'left', 900)
}

// ---------- página 3: magias
function pagina3(ctx, P) {
  const { f, k, C, D, B } = P, T = FL.t, nm = FL.nm, sg = FL.sg, m = k.mag
  cabPequeno(ctx, P, T('abaMagias'))
  const box = (x, rot, val) => { painel(ctx, P, x, 270, 300, 170); texto(ctx, rot.toUpperCase(), x + 150, 320, `600 26px ${D}`, C.txt2); texto(ctx, val, x + 150, 405, `700 72px ${D}`, C.corT) }
  box(60, T('cd'), m.cd); box(390, T('ataqueMag'), sg(m.atq)); box(720, T('atributoMag'), FL.ab3(m.ab))
  let y = 470
  const slots = m.slots.map((n, i) => (n ? T('nv') + ' ' + (i + 1) + ': ' + '◆'.repeat(n) : '')).filter(Boolean)
  if (slots.length) { painel(ctx, P, 60, y, 960, 70); texto(ctx, T('espacos') + '   ' + slots.join('    '), 90, y + 46, `600 27px ${B}`, C.txt, 'left', 900); y += 90 }
  const ids = [...new Set([...f.mag.c, ...(m.tipo === 'p' ? f.mag.p : f.mag.k), ...m.dom])]
  const porNv = {}
  for (const id of ids) { const s = FL.spl(id); if (s) (porNv[s[1]] = porNv[s[1]] || []).push(s) }
  painel(ctx, P, 60, y, 960, 1840 - y)
  let yy = y + 50, coluna = 0
  const x0 = () => 90 + coluna * 480
  for (const nv of Object.keys(porNv).sort((a, b) => a - b)) {
    if (yy > 1780) { coluna++; yy = y + 50; if (coluna > 1) break }
    texto(ctx, (+nv ? T('nivelN', { n: nv }) : T('truques')).toUpperCase(), x0(), yy, `700 26px ${D}`, C.corT, 'left'); yy += 42
    for (const s of porNv[nv].sort((a, b) => nm('sp', a[0]).localeCompare(nm('sp', b[0])))) {
      if (yy > 1800) { coluna++; yy = y + 50; if (coluna > 1) break }
      const marca = m.tipo === 'w' && f.mag.p.includes(s[0]) ? ' ✦' : m.dom.includes(s[0]) ? ' ◆' : ''
      texto(ctx, nm('sp', s[0]) + marca, x0(), yy, `700 27px ${B}`, C.txt, 'left', 440)
      texto(ctx, FL.trad(s[4]) + ' · ' + FL.trad(s[5]) + (s[8] ? ' · C' : ''), x0(), yy + 26, `500 20px ${B}`, C.mudo, 'left', 440)
      yy += 62
    }
    yy += 10
  }
}

function desenhar(ctx, P, t = 0, pag = 1) {
  fundo(ctx, P, t)
  if (pag === 1) pagina1(ctx, P, t); else if (pag === 2) pagina2(ctx, P); else pagina3(ctx, P)
  rodape(ctx, P, pag, P.k.mag ? 3 : 2)
}

function canvasDe(P, t, escala = 1, pag = 1) {
  const c = document.createElement('canvas'); c.width = 1080 * escala; c.height = 1920 * escala
  const ctx = c.getContext('2d'); ctx.scale(escala, escala); desenhar(ctx, P, t, pag)
  return c
}
const blobDe = (c, tipo, q) => new Promise((ok) => c.toBlob(ok, tipo, q))

// salva pelo Claude (quando o site roda dentro do claude.ai) ou baixa direto (GitHub Pages)
async function salvarArquivo(nome, dados) {
  if (FL.nativo) return FL.nativo.guardar(nome, dados)   // app Android: junta e compartilha no fim
  const dl = window.claude?.use ? await Promise.race([window.claude.use('downloads'), new Promise((r) => setTimeout(() => r(null), 4000))]) : null
  if (dl) { await dl.save({ filename: nome, data: dados }); return }
  const url = URL.createObjectURL(dados instanceof Blob ? dados : new Blob([dados]))
  const a = document.createElement('a'); a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 5000)
}

let gifenc = null
async function fazerGif(P, pag) {
  gifenc = gifenc || (await import(new URL('gifenc.js', document.baseURI).href))
  const { GIFEncoder, quantize, applyPalette } = gifenc
  const N = 16, esc = 0.5, enc = GIFEncoder()
  for (let i = 0; i < N; i++) {
    const c = canvasDe(P, i / N, esc, pag)
    const { data, width, height } = c.getContext('2d').getImageData(0, 0, c.width, c.height)
    const pal = quantize(data, 256), idx = applyPalette(data, pal)
    enc.writeFrame(idx, width, height, { palette: pal, delay: 90 })
    await new Promise((r) => setTimeout(r, 0))
  }
  enc.finish()
  return new Blob([enc.bytes()], { type: 'image/gif' })
}

FL.previa = async function (pag) {
  const P = await preparar()
  const total = P.k.mag ? 3 : 2
  if (pag > total) pag = 1
  const pags = pag ? [pag] : Array.from({ length: total }, (_, i) => i + 1)
  // miniaturas lado a lado
  const w = 1080 * 0.3, h = 1920 * 0.3, gap = 12
  const c = document.createElement('canvas'); c.width = pags.length * w + (pags.length - 1) * gap; c.height = h
  const ctx = c.getContext('2d')
  pags.forEach((p, i) => ctx.drawImage(canvasDe(P, 0.25, 0.3, p), i * (w + gap), 0))
  return c.toDataURL('image/jpeg', 0.8)
}
FL.baixar = async function (formato, pag = 1) {
  let r
  try { r = await baixarTudo(formato, pag) } finally { if (FL.nativo) r = await FL.nativo.enviar(FL.destino ? FL.destino() : 'galeria') }
  return r
}
async function baixarTudo(formato, pag) {
  const f = FL.atual()
  let base = (f.nome || 'ficha').normalize('NFC').replace(/[^\p{L}\p{N} _.-]+/gu, '').trim() || 'ficha'
  if (formato === 'json') return salvarArquivo(base + '.json', JSON.stringify({ ...f, hist: [] }, null, 1))
  const P = await preparar()
  const total = P.k.mag ? 3 : 2
  if (pag > total) pag = 1
  // "Todas": baixa uma página atrás da outra
  if (!pag) {
    for (let p = 1; p <= total; p++) {
      await baixarPagina(P, formato, base + ' ' + p, p)
      await new Promise((r) => setTimeout(r, 500))
    }
    return
  }
  return baixarPagina(P, formato, pag > 1 ? base + ' ' + pag : base, pag)
}
async function baixarPagina(P, formato, base, pag) {
  if (formato === 'gif') return salvarArquivo(base + '.gif', await fazerGif(P, pag))

  const c = canvasDe(P, 0.25, 1, pag)
  if (formato === 'jpg') return salvarArquivo(base + '.jpg', await blobDe(c, 'image/jpeg', 0.92))
  return salvarArquivo(base + '.png', await blobDe(c, 'image/png'))
}
}
