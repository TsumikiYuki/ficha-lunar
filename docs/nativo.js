/* Ficha Lunar · ajustes quando roda como app Android (Capacitor).
   No navegador este arquivo não faz nada. */
{
'use strict'
const C = window.Capacitor
if (C && C.isNativePlatform && C.isNativePlatform()) {
  const P = C.Plugins, FL = window.FichaLunar
  const html = document.documentElement
  html.classList.add('app-nativo')

  // Arquivos baixados: grava no cache do app e abre o "Compartilhar" do Android
  let lote = []
  const base64 = (blob) => new Promise((ok, erro) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.onerror = erro; r.readAsDataURL(blob) })
  FL.nativo = {
    async guardar(nome, dados) {
      const blob = dados instanceof Blob ? dados : new Blob([dados])
      const r = await P.Filesystem.writeFile({ path: 'fichas/' + nome, data: await base64(blob), directory: 'CACHE', recursive: true })
      lote.push(r.uri)
    },
    async enviar() {
      const files = lote; lote = []
      if (!files.length) return
      try { await P.Share.share({ title: 'Ficha Lunar', files }) }
      catch (e) { if (!/cancel/i.test(String(e?.message || e))) throw e }
    },
  }

  // Vibração curta no toque (rolagens mais forte, navegação bem leve)
  const vibra = (estilo) => P.Haptics?.impact?.({ style: estilo }).catch(() => {})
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
  const lanche = (txt) => {
    document.querySelector('.lanche')?.remove()
    const d = document.createElement('div'); d.className = 'lanche'; d.textContent = txt
    document.body.appendChild(d); setTimeout(() => d.remove(), 2000)
  }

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
