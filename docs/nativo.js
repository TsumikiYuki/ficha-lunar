/* Ficha Lunar · ajustes quando roda como app Android (Capacitor).
   No navegador este arquivo não faz nada. */
{
'use strict'
const C = window.Capacitor
if (C && C.isNativePlatform && C.isNativePlatform()) {
  const P = C.Plugins, FL = window.FichaLunar
  const html = document.documentElement
  html.classList.add('app-nativo')
  // app de verdade não dá zoom nem desliza a página pro lado
  document.querySelector('meta[name=viewport]')?.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover')

  // Arquivos baixados: grava no cache do app e abre o "Compartilhar" do Android
  let lote = []
  const base64 = (blob) => new Promise((ok, erro) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = erro; r.readAsDataURL(blob) })
  const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', json: 'application/json' }
  FL.nativo = {
    async guardar(nome, dados) {
      const blob = dados instanceof Blob ? dados : new Blob([dados])
      lote.push({ nome, b64: await base64(blob), mime: MIME[nome.split('.').pop().toLowerCase()] || blob.type || 'application/octet-stream' })
    },
    // destino: 'galeria' (salva direto nas Fotos / Downloads) ou 'compartilhar' (abre o Compartilhar do Android)
    async enviar(destino = 'galeria') {
      const itens = lote; lote = []
      if (!itens.length) return null
      if (destino === 'galeria' && P.Galeria) {
        try {
          for (const it of itens) await P.Galeria.salvar({ nome: it.nome, dados: it.b64, mime: it.mime })
          return itens.some((it) => it.mime.startsWith('image/')) ? 'galeria' : 'downloads'
        } catch (e) { /* Android antigo ou falha: cai pro Compartilhar */ }
      }
      const files = []
      for (const it of itens) files.push((await P.Filesystem.writeFile({ path: 'fichas/' + it.nome, data: it.b64, directory: 'CACHE', recursive: true })).uri)
      try { await P.Share.share({ title: 'Ficha Lunar', files }) }
      catch (e) { if (!/cancel/i.test(String(e?.message || e))) throw e }
      return 'compartilhado'
    },
  }

  // Vibração curta no toque (rolagens mais forte, navegação bem leve)
  const vibra = (estilo) => P.Haptics?.impact?.({ style: estilo }).catch(() => {})
  FL.vibrar = vibra
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-a=rolar]')) vibra('MEDIUM')
    else if (e.target.closest('.nav-app button, .seg button, .op, .bt.pri, [data-a=modoEditar]')) vibra('LIGHT')
  }, true)

  // Onda (ripple) onde o dedo encosta
  const ONDA = 'button, a.op, a.bt, .op, .it, .caixa, .tag, .chip'
  document.addEventListener('pointerdown', (e) => {
    const el = e.target.closest(ONDA)
    if (!el || el.disabled) return
    if (getComputedStyle(el).position === 'static') el.style.position = 'relative'
    const r = el.getBoundingClientRect(), d = Math.hypot(r.width, r.height) * 2
    const c = document.createElement('span'); c.className = 'onda-c'
    const i = document.createElement('i')
    Object.assign(i.style, { width: d + 'px', height: d + 'px', left: e.clientX - r.left - d / 2 + 'px', top: e.clientY - r.top - d / 2 + 'px' })
    c.appendChild(i); el.appendChild(c)
    setTimeout(() => c.remove(), 600)
  }, { passive: true })

  // Teclado aberto: esconde a barra de baixo e mantém o campo à vista
  const ehCampo = (el) => el && (/^(TEXTAREA|SELECT)$/.test(el.tagName) || (el.tagName === 'INPUT' && !/^(checkbox|radio|button|file|range)$/.test(el.type)))
  document.addEventListener('focusin', (e) => {
    if (!ehCampo(e.target)) return
    html.classList.add('teclado')
    const el = e.target
    setTimeout(() => { if (document.activeElement === el) el.scrollIntoView({ block: 'center', behavior: 'smooth' }) }, 350)
  })
  document.addEventListener('focusout', () => setTimeout(() => { if (!ehCampo(document.activeElement)) html.classList.remove('teclado') }, 120))

  // Barra de cima ganha sombra quando a tela rola
  const rolou = () => html.classList.toggle('rolou', window.scrollY > 4)
  window.addEventListener('scroll', rolou, { passive: true }); rolou()

  // Arrastar a folha pra baixo fecha (menos nos passo-a-passo)
  let arr = null
  document.addEventListener('touchstart', (e) => {
    const jan = e.target.closest('.jan')
    if (!jan || jan.querySelector('.passos')) return
    const corpo = e.target.closest('.jan-corpo')
    if (corpo && corpo.scrollTop > 0) return
    arr = { jan, y0: e.touches[0].clientY, dy: 0 }
  }, { passive: true })
  document.addEventListener('touchmove', (e) => {
    if (!arr) return
    arr.dy = Math.max(0, e.touches[0].clientY - arr.y0)
    if (arr.dy > 6) { arr.jan.classList.add('arrastando'); arr.jan.style.transform = `translateY(${arr.dy}px)` }
  }, { passive: true })
  document.addEventListener('touchend', () => {
    if (!arr) return
    const { jan, dy } = arr; arr = null
    jan.classList.remove('arrastando'); jan.classList.add('soltou')
    if (dy > Math.min(140, jan.offsetHeight * 0.3)) {
      jan.style.transform = 'translateY(110%)'
      setTimeout(() => FL.voltar(), 180)
    } else { jan.style.transform = ''; setTimeout(() => jan.classList.remove('soltou'), 240) }
  })

  // Aviso rápido embaixo (snackbar)
  const lanche = (txt, ms = 2000) => {
    document.querySelector('.lanche')?.remove()
    const d = document.createElement('div'); d.className = 'lanche'; d.textContent = txt
    document.body.appendChild(d); setTimeout(() => d.remove(), ms)
  }
  FL.lanche = lanche

  // Arrastar pro lado troca de aba (segue o dedo; solta e ela termina o movimento)
  let pg = null
  const W = () => window.innerWidth
  document.addEventListener('touchstart', (e) => {
    // vale em qualquer lugar da tela (até no espaço vazio embaixo), menos janelas e barras
    const tela = document.querySelector('.tela')
    if (!tela || e.touches.length > 1 || e.target.closest('#dlg, .veu, .jan, .nav-app, .barra-app, input, textarea, .seg-app, [contenteditable]')) return
    const t0 = e.touches[0]
    pg = { tela, x0: t0.clientX, y0: t0.clientY, dx: 0, modo: '', t: performance.now(), vx: 0, lx: t0.clientX, lt: performance.now() }
  }, { passive: true })
  document.addEventListener('touchmove', (e) => {
    if (!pg) return
    const t1 = e.touches[0], dx = t1.clientX - pg.x0, dy = t1.clientY - pg.y0
    if (!pg.modo) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return
      pg.modo = Math.abs(dx) > Math.abs(dy) * 1.2 ? 'h' : 'v'
      if (pg.modo === 'v') { pg = null; return }
      pg.viz = { [-1]: FL.vizinha(-1), [1]: FL.vizinha(1) }
      pg.tela.classList.add('puxando')
      pg.tela.dispatchEvent(new PointerEvent('pointercancel', { bubbles: true }))
    }
    const agora = performance.now()
    pg.vx = (t1.clientX - pg.lx) / Math.max(1, agora - pg.lt); pg.lx = t1.clientX; pg.lt = agora
    const temViz = pg.viz[dx < 0 ? 1 : -1]
    pg.dx = temViz ? dx : dx * 0.25            // na ponta, só "elástico"
    pg.tela.style.transform = `translate3d(${pg.dx}px,0,0)`
    pg.tela.style.opacity = String(1 - Math.min(0.35, Math.abs(pg.dx) / W() * 0.6))
  }, { passive: true })
  const soltar = () => {
    if (!pg || pg.modo !== 'h') { pg = null; return }
    const { tela, dx, vx, viz } = pg; pg = null
    const dir = dx < 0 ? 1 : -1, alvo = viz[dir]
    tela.classList.remove('puxando'); tela.classList.add('voltando')
    if (alvo && (Math.abs(dx) > W() * 0.22 || (Math.abs(vx) > 0.35 && Math.sign(vx) === -dir))) {
      tela.style.transform = `translate3d(${-dir * W() * 0.55}px,0,0)`; tela.style.opacity = '0'
      vibra('LIGHT')
      setTimeout(() => FL.irTela(alvo), 120)
    } else {
      tela.style.transform = ''; tela.style.opacity = ''
      setTimeout(() => tela.classList.remove('voltando'), 220)
    }
  }
  document.addEventListener('touchend', soltar); document.addEventListener('touchcancel', soltar)

  // Links para fora (apoio, Lunar Neko…) abrem no navegador do celular
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]')
    if (!a || !/^https?:/i.test(a.href) || new URL(a.href).origin === location.origin) return
    e.preventDefault(); P.Browser.open({ url: a.href, toolbarColor: '#0d0c17' })
  }, true)

  // Botão voltar: fecha janelas, volta pra aba Ficha, e só sai com dois toques
  let ultimoVoltar = 0
  P.App.addListener('backButton', () => {
    if (FL.voltar()) return
    const agora = Date.now()
    if (agora - ultimoVoltar < 2000) P.App.exitApp()
    else { ultimoVoltar = agora; lanche(FL.t('sairDeNovo')) }
  })

  // Barras do sistema escuras, na cor do app
  P.StatusBar?.setBackgroundColor?.({ color: '#0d0c17' }).catch(() => {})
  P.StatusBar?.setStyle?.({ style: 'DARK' }).catch(() => {})
}
}
