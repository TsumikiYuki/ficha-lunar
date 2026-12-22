/* Ficha Lunar · ajustes quando roda como app Android (Capacitor).
   No navegador este arquivo não faz nada. */
{
'use strict'
const C = window.Capacitor
if (C && C.isNativePlatform && C.isNativePlatform()) {
  const P = C.Plugins, FL = window.FichaLunar
  document.documentElement.classList.add('app-nativo')

  // Arquivos baixados: grava no cache do app e abre o "Compartilhar" do Android
  // (dá pra salvar na galeria/arquivos ou mandar direto no WhatsApp/Discord).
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

  // Links para fora (apoio, Lunar Neko…) abrem no navegador do celular
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]')
    if (!a || !/^https?:/i.test(a.href) || new URL(a.href).origin === location.origin) return
    e.preventDefault(); P.Browser.open({ url: a.href })
  }, true)

  // Botão voltar do Android: fecha janelas antes de sair do app
  P.App.addListener('backButton', () => { if (!FL.voltar()) P.App.exitApp() })

  // Barra de status na cor do tema
  P.StatusBar?.setBackgroundColor?.({ color: '#0d0c17' }).catch(() => {})
  P.StatusBar?.setStyle?.({ style: 'DARK' }).catch(() => {})
}
}
