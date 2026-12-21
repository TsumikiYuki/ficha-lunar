import { useState } from 'react'
import { useT } from '../i18n.js'

// Caixinha de explicação do passo ("pega na mão")
export function Dica({ children, titulo }) {
  const T = useT()
  return (
    <aside className="dica">
      <span className="dica-icone" aria-hidden="true">✦</span>
      <div>
        <strong>{titulo || T.t('c.dica')}</strong>
        <div>{children}</div>
      </div>
    </aside>
  )
}

// Texto completo do SRD (em inglês), escondido até a pessoa pedir
export function TextoSRD({ sec, id, abertoInicial = false }) {
  const T = useT()
  const [aberto, setAberto] = useState(abertoInicial)
  const txt = T.srd(sec, id)
  if (!txt) return null
  const semResumo = !T.resumo(sec, id)
  if (semResumo || T.l === 'en') return <div className="srd-texto" lang="en">{paragrafos(txt)}</div>
  return (
    <div className="srd">
      <button className="link pequeno" onClick={() => setAberto(!aberto)} aria-expanded={aberto}>
        {aberto ? '▾ ' : '▸ '}{T.t('c.textoCompleto')}
      </button>
      {aberto && <div className="srd-texto" lang="en">{paragrafos(txt)}</div>}
    </div>
  )
}
const paragrafos = (t) => t.split(/\n\n+/).map((p, i) => <p key={i}>{p}</p>)

// Item de regra: nome + resumo + texto completo
export function Regra({ sec, id, extra, nivel }) {
  const T = useT()
  return (
    <div className="regra">
      <div className="regra-topo">
        <strong>{T.nome(sec, id)}</strong>
        {nivel ? <span className="etiqueta">{T.t('c.nivelN', { n: nivel })}</span> : null}
        {extra}
      </div>
      {T.resumo(sec, id) && <p>{T.resumo(sec, id)}</p>}
      <TextoSRD sec={sec} id={id} />
    </div>
  )
}

export function Contador({ atual, total }) {
  const ok = atual === total
  return <span className={'contador' + (ok ? ' ok' : atual > total ? ' erro' : '')}>{atual}/{total}</span>
}

// Lista de "chips" pra escolher N de uma lista
export function Chips({ opcoes, escolhidos, max, mudar, rotulo, bloqueados = {}, dica }) {
  const alternar = (id) => {
    if (escolhidos.includes(id)) mudar(escolhidos.filter((x) => x !== id))
    else if (max === 1) mudar([id])
    else if (escolhidos.length < max) mudar([...escolhidos, id])
  }
  return (
    <div className="chips">
      {opcoes.map((o) => {
        const sel = escolhidos.includes(o.id)
        const bloq = !sel && (bloqueados[o.id] || (max > 1 && escolhidos.length >= max))
        return (
          <button key={o.id} type="button" className={'chip' + (sel ? ' sel' : '') + (bloqueados[o.id] && !sel ? ' tem' : '')} disabled={!!bloq && !sel}
            onClick={() => alternar(o.id)} aria-pressed={sel} title={bloqueados[o.id] || dica?.(o.id) || ''}>
            {sel ? '✓ ' : ''}{rotulo(o)}{o.sub ? <small>{o.sub}</small> : null}
          </button>
        )
      })}
    </div>
  )
}

export function Campo({ rotulo, children, dica }) {
  return (
    <label className="campo">
      <span className="campo-rotulo">{rotulo}</span>
      {children}
      {dica && <small className="campo-dica">{dica}</small>}
    </label>
  )
}
