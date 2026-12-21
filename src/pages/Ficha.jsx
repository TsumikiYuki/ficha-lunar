import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { toPng, toJpeg } from 'html-to-image'
import { useT } from '../i18n.js'
import { useFichas } from '../ficha/guardar.js'
import { calcular } from '../ficha/modelo.js'
import Folha, { partesDa } from '../ficha/Folha.jsx'
import SubirNivel from '../ficha/SubirNivel.jsx'
import { lerFundo, salvarFundo } from '../ficha/fundos.js'
import '../ficha/ficha.css'

export default function Ficha() {
  const T = useT()
  const { lista, atual, alterar, escolher, adicionar, apagar } = useFichas()
  const ir = useNavigate()
  const [subindo, setSubindo] = useState(false)
  const [confirmar, setConfirmar] = useState(false)
  const [exportando, setExportando] = useState(null)
  const fora = useRef(null)
  const calc = useMemo(() => (atual ? calcular(atual) : null), [atual])
  useEffect(() => { document.title = (atual?.nome || T.t('nav.ficha')) + ' · Ficha Lunar' }, [atual, T])
  useEffect(() => setConfirmar(false), [atual?.id])

  // imagens: renderiza as partes fora da tela com largura fixa (formato de celular) e fotografa cada uma
  useEffect(() => {
    if (!exportando || !atual) return
    let vivo = true
    ;(async () => {
      try {
        await document.fonts.ready
        await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
        await new Promise((r) => setTimeout(r, 250))
        const nos = fora.current?.querySelectorAll('.parte') || []
        const nome = (atual.nome || 'ficha').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w-]+/g, '-').toLowerCase()
        for (const no of nos) {
          const op = { pixelRatio: 2, backgroundColor: '#0b0812', cacheBust: true }
          const url = exportando === 'png' ? await toPng(no, op) : await toJpeg(no, { ...op, quality: 0.92 })
          const a = document.createElement('a')
          a.href = url
          a.download = `${nome}-${no.dataset.parte}.${exportando}`
          a.click()
          await new Promise((r) => setTimeout(r, 300))
        }
      } catch (e) { console.error(e); alert(T.t('erro.imagemFicha')) }
      if (vivo) setExportando(null)
    })()
    return () => { vivo = false }
  }, [exportando]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!atual) {
    return (
      <div className="vazio-ficha">
        <h1>{T.t('ficha.nenhuma')}</h1>
        <p>{T.t('ficha.nenhumaTexto')}</p>
        <button className="botao grande" onClick={() => { adicionar(); ir('/criar') }}>✦ {T.t('inicio.criar')}</button>
      </div>
    )
  }

  const exportarJson = () => {
    const blob = new Blob([JSON.stringify(atual, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = (atual.nome || 'ficha') + '.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 5000)
  }
  const duplicar = async () => {
    const velho = atual.id
    const nova = adicionar({ ...atual, nome: (atual.nome || T.t('ficha.semNome')) + ' (2)' })
    for (const k of ['foto', 'fundo']) { const u = await lerFundo(velho + ':' + k); if (u) await salvarFundo(nova.id + ':' + k, u) }
    alterar({ visual: { ...nova.visual, fotoV: Date.now(), fundoV: Date.now() } }, nova.id)
  }
  const nPartes = partesDa(calc, atual).length

  return (
    <div className="pagina-ficha">
      <div className="barra-ficha">
        <select value={atual.id} onChange={(e) => escolher(e.target.value)} aria-label={T.t('ficha.escolher')}>
          {lista.map((f) => <option key={f.id} value={f.id}>{(f.nome || T.t('ficha.semNome')) + (f.classe ? ' · ' + T.nome('classes', f.classe) + ' ' + f.nivel : '')}</option>)}
        </select>
        <div className="barra-botoes">
          <Link to="/editar" className="botao pequeno">✎ {T.t('ficha.editar')}</Link>
          <button className="botao pequeno" onClick={() => setSubindo(true)} disabled={atual.nivel >= 20 || !atual.classe}>▲ {T.t('ficha.subirNivel')}</button>
          <button className="botao pequeno fantasma" onClick={() => setExportando('png')} disabled={!!exportando}>↓ PNG</button>
          <button className="botao pequeno fantasma" onClick={() => setExportando('jpg')} disabled={!!exportando}>↓ JPG</button>
          <button className="botao pequeno fantasma" onClick={() => window.print()}>{T.t('ficha.imprimir')}</button>
          <button className="botao pequeno fantasma" onClick={exportarJson}>{T.t('ficha.exportar')}</button>
          <button className="botao pequeno fantasma" onClick={duplicar}>{T.t('ficha.duplicar')}</button>
          <button className="botao pequeno fantasma" onClick={() => { adicionar(); ir('/criar') }}>+ {T.t('ficha.nova')}</button>
          {confirmar
            ? <button className="botao pequeno perigo" onClick={() => { apagar(); setConfirmar(false) }}>{T.t('ficha.apagarMesmo')}</button>
            : <button className="botao pequeno fantasma" onClick={() => setConfirmar(true)}>{T.t('ficha.apagar')}</button>}
        </div>
      </div>
      <p className="barra-dica">{exportando ? T.t('ficha.gerando') : T.t('ficha.dicaImagens', { n: nPartes })}</p>

      <Folha f={atual} calc={calc} alterar={alterar} />

      {exportando && (
        <div className="fora-da-tela" ref={fora} aria-hidden="true">
          <Folha f={atual} calc={calc} alterar={() => {}} exportar />
        </div>
      )}
      {subindo && <SubirNivel f={atual} calc={calc} alterar={alterar} fechar={() => setSubindo(false)} />}
    </div>
  )
}
