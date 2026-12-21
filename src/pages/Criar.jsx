import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useT } from '../i18n.js'
import { useFichas } from '../ficha/guardar.js'
import { calcular } from '../ficha/modelo.js'
import { pendencias } from '../criar/pendencias.js'
import { PassoComeco, PassoRaca, PassoClasse } from '../criar/Passos1.jsx'
import { PassoAtributos, PassoAntecedente, PassoPericias } from '../criar/Passos2.jsx'
import { PassoEquipamento, PassoMagias, PassoDetalhes, PassoPronto } from '../criar/Passos3.jsx'
import Resumo from '../criar/Resumo.jsx'
import '../criar/criar.css'

const TODOS = [
  ['comeco', PassoComeco], ['raca', PassoRaca], ['classe', PassoClasse], ['atributos', PassoAtributos],
  ['antecedente', PassoAntecedente], ['pericias', PassoPericias], ['equipamento', PassoEquipamento],
  ['magias', PassoMagias], ['detalhes', PassoDetalhes], ['pronto', PassoPronto],
]

export default function Criar() {
  const T = useT()
  const { atual, alterar, adicionar } = useFichas()
  const ir = useNavigate()
  useEffect(() => { if (!atual) adicionar() }, [atual]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { document.title = 'Ficha Lunar · ' + T.t('nav.criar') }, [T])
  const calc = useMemo(() => (atual ? calcular(atual) : null), [atual])
  const pend = useMemo(() => (atual ? pendencias(atual, calc) : {}), [atual, calc])
  if (!atual) return null

  const passos = TODOS.filter(([id]) => id !== 'magias' || calc.conj || calc.magiasRaca.length)
  const idx = Math.min(atual.passo || 0, passos.length - 1)
  const [idPasso, Comp] = passos[idx]
  const irPara = (i) => { alterar({ passo: Math.max(0, Math.min(passos.length - 1, i)) }); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const pendAqui = pend[idPasso] || []
  const totalPend = Object.entries(pend).reduce((s, [, v]) => s + v.filter((x) => !x.aviso).length, 0)

  return (
    <div className={'criar tema-' + (atual.visual?.cor || 'lunar')}>
      <nav className="trilha" aria-label={T.t('c.passos')}>
        <ol>
          {passos.map(([id], i) => {
            const falta = (pend[id] || []).some((x) => !x.aviso)
            return (
              <li key={id}>
                <button className={(i === idx ? 'atual ' : '') + (i < idx && !falta ? 'feito ' : '') + (falta && i < idx ? 'falta' : '')} onClick={() => irPara(i)} aria-current={i === idx ? 'step' : undefined}>
                  <span className="trilha-n">{i < idx && !falta ? '✓' : i + 1}</span>
                  <span className="trilha-nome">{T.t('passo.' + id)}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </nav>

      <div className="criar-corpo">
        <section className="passo" key={idPasso}>
          <header className="passo-topo">
            <p className="sobretitulo">{T.t('c.passoXdeY', { x: idx + 1, y: passos.length })}</p>
            <h1>{T.t('passo.' + idPasso + '.titulo')}</h1>
            <p className="passo-sub">{T.t('passo.' + idPasso + '.sub')}</p>
          </header>
          <Comp f={atual} calc={calc} alterar={alterar} pend={pend} irPara={(id) => irPara(passos.findIndex((p) => p[0] === id))} passos={passos} />

          {pendAqui.length > 0 && idPasso !== 'pronto' && (
            <div className="pendencias" role="status">
              <strong>{pendAqui.some((x) => !x.aviso) ? T.t('c.faltaAqui') : T.t('c.sugestoes')}</strong>
              <ul>{pendAqui.map((p, i) => <li key={i} className={p.aviso ? 'aviso' : ''}>{T.t(p.chave, { ...p.vars, fid: p.vars?.fid ? T.nome('features', p.vars.fid) : '' })}</li>)}</ul>
            </div>
          )}

          <footer className="passo-nav">
            <button className="botao fantasma" onClick={() => irPara(idx - 1)} disabled={idx === 0}>← {T.t('c.voltar')}</button>
            {idx < passos.length - 1
              ? <button className="botao" onClick={() => irPara(idx + 1)}>{T.t('c.proximo')}: {T.t('passo.' + passos[idx + 1][0])} →</button>
              : <button className="botao" onClick={() => ir('/ficha')}>✦ {T.t('c.verFicha')}</button>}
          </footer>
        </section>
        <Resumo f={atual} calc={calc} totalPend={totalPend} />
      </div>
    </div>
  )
}
