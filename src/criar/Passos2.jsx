import { useState } from 'react'
import { useT } from '../i18n.js'
import { SRD, ATRIBUTOS, CONJUNTO_PADRAO, CUSTO_PONTOS, SUGESTAO_ATRIB, classe, raca, subraca, niveisASI, mod, sinal, IDIOMAS, PERICIAS } from '../data/regras.js'
import { atributosBase, bonusRacial, bonusNiveis, origemPericias, especializacoes } from '../ficha/modelo.js'
import { Dica, Chips, Campo, Contador } from '../componentes/Comuns.jsx'

// ---------------------------------------------------------------- 4. atributos
const rolar4d6 = () => {
  const d = Array.from({ length: 4 }, () => 1 + Math.floor(Math.random() * 6))
  const menor = Math.min(...d)
  const i = d.indexOf(menor)
  return { total: d.reduce((s, x) => s + x, 0) - menor, dados: d, fora: i }
}

export function PassoAtributos({ f, alterar, calc }) {
  const T = useT()
  const [rolagens, setRolagens] = useState(null)
  const base = atributosBase(f), br = bonusRacial(f), bn = bonusNiveis(f)
  const gasto = ATRIBUTOS.reduce((s, a) => s + (CUSTO_PONTOS[f.base[a]] ?? 0), 0)
  const usados = Object.values(f.padrao)
  const metodo = (m) => {
    if (m === f.metodo) return
    alterar({ metodo: m, base: Object.fromEntries(ATRIBUTOS.map((a) => [a, m === 'rolado' ? 10 : 8])) })
  }
  const sugestao = () => {
    const s = SUGESTAO_ATRIB[f.classe]
    if (s) alterar({ metodo: 'padrao', padrao: { ...s } })
  }
  const rolarTudo = () => {
    const r = ATRIBUTOS.map(() => rolar4d6())
    setRolagens(r)
    alterar({ base: Object.fromEntries(ATRIBUTOS.map((a, i) => [a, r[i].total])) })
  }
  const asis = niveisASI(f.classe).filter((n) => n <= f.nivel)

  return (
    <div className="passo-conteudo">
      <Dica>{T.t('atr.dica')}</Dica>
      <div className="abas" role="tablist">
        {['padrao', 'compra', 'rolado'].map((m) => (
          <button key={m} role="tab" aria-selected={f.metodo === m} className={f.metodo === m ? 'ativa' : ''} onClick={() => metodo(m)}>
            <b>{T.t('atr.m.' + m)}</b><small>{T.t('atr.m.' + m + '.sub')}</small>
          </button>
        ))}
      </div>

      {f.metodo === 'padrao' && (
        <div className="faixa">
          <p>{T.t('atr.padraoTexto')}</p>
          {f.classe && <button className="botao pequeno" onClick={sugestao}>✦ {T.t('atr.sugestao', { c: T.nome('classes', f.classe) })}</button>}
        </div>
      )}
      {f.metodo === 'compra' && (
        <div className="faixa">
          <p>{T.t('atr.compraTexto')}</p>
          <span className={'pontos' + (gasto > 27 ? ' erro' : gasto === 27 ? ' ok' : '')}>{T.t('atr.pontos', { n: 27 - gasto })}</span>
        </div>
      )}
      {f.metodo === 'rolado' && (
        <div className="faixa">
          <p>{T.t('atr.roladoTexto')}</p>
          <button className="botao pequeno" onClick={rolarTudo}>🎲 {T.t('atr.rolar')}</button>
        </div>
      )}

      <div className="tabela-atr" role="table">
        <div className="ta-linha ta-cab" role="row">
          <span>{T.t('atr.atributo')}</span><span>{T.t('atr.base')}</span><span>{T.t('atr.raca')}</span><span>{T.t('atr.niveis')}</span><span>{T.t('atr.total')}</span><span>{T.t('atr.mod')}</span>
        </div>
        {ATRIBUTOS.map((a, i) => {
          const principal = f.classe && SUGESTAO_ATRIB[f.classe] && SUGESTAO_ATRIB[f.classe][a] >= 14
          return (
            <div key={a} className="ta-linha" role="row">
              <span className="ta-nome">
                <b>{T.nome('abilities', a)}</b>{principal && <span className="estrela" title={T.t('atr.importante')}>★</span>}
                <small>{T.t('atr.desc.' + a)}</small>
              </span>
              <span className="ta-base">
                {f.metodo === 'padrao' && (
                  <select value={f.padrao[a] ?? ''} onChange={(e) => alterar({ padrao: { ...f.padrao, [a]: e.target.value === '' ? undefined : Number(e.target.value) } })} aria-label={T.nome('abilities', a)}>
                    <option value="">—</option>
                    {CONJUNTO_PADRAO.map((v) => <option key={v} value={v} disabled={usados.includes(v) && f.padrao[a] !== v}>{v}</option>)}
                  </select>
                )}
                {f.metodo === 'compra' && (
                  <span className="passinho">
                    <button onClick={() => alterar({ base: { ...f.base, [a]: Math.max(8, f.base[a] - 1) } })} disabled={f.base[a] <= 8} aria-label="−">−</button>
                    <b>{f.base[a]}</b>
                    <button onClick={() => alterar({ base: { ...f.base, [a]: Math.min(15, f.base[a] + 1) } })} disabled={f.base[a] >= 15 || (CUSTO_PONTOS[f.base[a] + 1] - CUSTO_PONTOS[f.base[a]]) > 27 - gasto} aria-label="+">+</button>
                  </span>
                )}
                {f.metodo === 'rolado' && (
                  <span className="rolado">
                    <input type="number" min={3} max={18} value={f.base[a]} onChange={(e) => alterar({ base: { ...f.base, [a]: Math.max(1, Math.min(30, Number(e.target.value) || 0)) } })} aria-label={T.nome('abilities', a)} />
                    {rolagens && <small className="dados">{rolagens[i].dados.map((d, j) => <i key={j} className={j === rolagens[i].fora ? 'fora' : ''}>{d}</i>)}</small>}
                  </span>
                )}
              </span>
              <span className="ta-mais">{br[a] ? '+' + br[a] : '—'}</span>
              <span className="ta-mais">{bn[a] ? '+' + bn[a] : '—'}</span>
              <span className="ta-total">{calc.atrib[a]}</span>
              <span className="ta-mod">{sinal(calc.mods[a])}</span>
            </div>
          )
        })}
      </div>
      <p className="campo-dica">{T.t('atr.modExplica')}</p>

      {asis.length > 0 && (
        <div className="bloco escolha">
          <h3>{T.t('atr.asiTitulo')}</h3>
          <p className="campo-dica">{T.t('atr.asiDica')}</p>
          {asis.map((n) => <EscolhaASI key={n} n={n} f={f} alterar={alterar} />)}
        </div>
      )}
    </div>
  )
}

export function EscolhaASI({ n, f, alterar }) {
  const T = useT()
  const e = f.asi[n] || { tipo: 'atrib', atrib: {} }
  const set = (v) => alterar({ asi: { ...f.asi, [n]: v } })
  const soma = Object.values(e.atrib || {}).reduce((s, v) => s + v, 0)
  const mudarAtr = (a, d) => {
    const at = { ...(e.atrib || {}) }
    at[a] = Math.max(0, Math.min(2, (at[a] || 0) + d))
    if (!at[a]) delete at[a]
    if (Object.values(at).reduce((s, v) => s + v, 0) > 2) return
    set({ tipo: 'atrib', atrib: at })
  }
  return (
    <div className="asi">
      <h4>{T.t('c.nivelN', { n })}</h4>
      <div className="abas mini">
        <button className={e.tipo === 'atrib' ? 'ativa' : ''} onClick={() => set({ tipo: 'atrib', atrib: e.atrib || {} })}>{T.t('atr.asiAtrib')}</button>
        <button className={e.tipo === 'talento' ? 'ativa' : ''} onClick={() => set({ tipo: 'talento', talento: e.talento || '', nome: e.nome || '', desc: e.desc || '' })}>{T.t('atr.asiTalento')}</button>
      </div>
      {e.tipo === 'atrib' ? (
        <div className="asi-atr">
          {ATRIBUTOS.map((a) => (
            <span key={a} className="passinho">
              <small>{T.abrev(a)}</small>
              <button onClick={() => mudarAtr(a, -1)} disabled={!e.atrib?.[a]} aria-label="−">−</button>
              <b>+{e.atrib?.[a] || 0}</b>
              <button onClick={() => mudarAtr(a, 1)} disabled={soma >= 2} aria-label="+">+</button>
            </span>
          ))}
          <Contador atual={soma} total={2} />
        </div>
      ) : (
        <div className="asi-talento">
          <div className="chips">
            {SRD.feats.map((t) => (
              <button key={t.id} className={'chip' + (e.talento === t.id ? ' sel' : '')} onClick={() => set({ ...e, talento: t.id })}>{T.nome('feats', t.id)}</button>
            ))}
            <button className={'chip' + (e.talento === 'custom' ? ' sel' : '')} onClick={() => set({ ...e, talento: 'custom' })}>✎ {T.t('atr.talentoOutro')}</button>
          </div>
          {e.talento && e.talento !== 'custom' && <p className="campo-dica">{T.resumo('feats', e.talento)}</p>}
          {e.talento === 'custom' && (
            <div className="grade-2">
              <Campo rotulo={T.t('campo.nomeTalento')}><input value={e.nome || ''} onChange={(x) => set({ ...e, nome: x.target.value })} placeholder={T.t('atr.talentoEx')} /></Campo>
              <Campo rotulo={T.t('campo.efeito')}><input value={e.desc || ''} onChange={(x) => set({ ...e, desc: x.target.value })} /></Campo>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ---------------------------------------------------------------- 5. antecedente
const ALINHAMENTOS = ['lawful-good', 'neutral-good', 'chaotic-good', 'lawful-neutral', 'neutral', 'chaotic-neutral', 'lawful-evil', 'neutral-evil', 'chaotic-evil']

export function PassoAntecedente({ f, alterar }) {
  const T = useT()
  const esc = f.antEsc
  const set = (p) => alterar({ antEsc: { ...esc, ...p } })
  const outras = origemPericias({ ...f, antecedente: '', antEsc: { ...esc, pericias: [] } })
  const r = raca(f.raca), sr = subraca(r, f.subraca)
  const jaFala = new Set([...(r?.langs || []), ...f.racaEsc.idiomas])
  void sr
  return (
    <div className="passo-conteudo">
      <Dica>{T.t('ant.dica')}</Dica>
      <div className="cartoes pequenos">
        {['acolyte', 'custom'].map((id) => (
          <button key={id} className={'cartao' + (f.antecedente === id ? ' sel' : '')} onClick={() => alterar({ antecedente: id })} aria-pressed={f.antecedente === id}>
            <span className="cartao-nome">{id === 'custom' ? '✎ ' : ''}{T.nome('backgrounds', id) || T.t('ant.custom')}</span>
            <span className="cartao-texto">{T.resumo('backgrounds', id) || T.t('ant.customTexto')}</span>
          </button>
        ))}
      </div>
      <p className="nota-srd">{T.t('ant.outros')}</p>

      {f.antecedente === 'acolyte' && (
        <div className="bloco escolha">
          <h3>{T.t('ant.idiomas')} <Contador atual={esc.idiomas.length} total={2} /></h3>
          <Chips opcoes={IDIOMAS.filter((l) => !jaFala.has(l.id)).map((l) => ({ id: l.id }))} escolhidos={esc.idiomas} max={2} mudar={(v) => set({ idiomas: v })} rotulo={(o) => T.nome('languages', o.id)} />
        </div>
      )}
      {f.antecedente === 'custom' && (
        <div className="bloco escolha">
          <Campo rotulo={T.t('ant.nome')}><input value={esc.nome} onChange={(e) => set({ nome: e.target.value })} placeholder={T.t('ant.nomeEx')} /></Campo>
          <h3>{T.t('ant.pericias')} <Contador atual={esc.pericias.length} total={2} /></h3>
          <Chips opcoes={PERICIAS.map((p) => ({ id: p.id, sub: T.abrev(p.ab) }))} escolhidos={esc.pericias} max={2} mudar={(v) => set({ pericias: v })} rotulo={(o) => T.nome('skills', o.id)}
            bloqueados={Object.fromEntries(Object.keys(outras).map((k) => [k, T.t('ant.jaTem')]))} />
          <h3>{T.t('ant.idiomasOuFerr')}</h3>
          <Chips opcoes={IDIOMAS.filter((l) => !jaFala.has(l.id)).map((l) => ({ id: l.id }))} escolhidos={esc.idiomas} max={2} mudar={(v) => set({ idiomas: v })} rotulo={(o) => T.nome('languages', o.id)} />
          <Campo rotulo={T.t('ant.ferramentas')} dica={T.t('ant.ferramentasDica')}><input value={esc.ferramentas} onChange={(e) => set({ ferramentas: e.target.value })} /></Campo>
          <Campo rotulo={T.t('ant.caracteristica')}><textarea rows={3} value={esc.caracteristica} onChange={(e) => set({ caracteristica: e.target.value })} placeholder={T.t('ant.caracteristicaEx')} /></Campo>
        </div>
      )}

      <div className="bloco">
        <h3>{T.t('ant.alinhamento')}</h3>
        <p className="campo-dica">{T.t('ant.alinhamentoDica')}</p>
        <div className="alinhamentos">
          {ALINHAMENTOS.map((a) => (
            <button key={a} className={'chip' + (f.alinhamento === a ? ' sel' : '')} onClick={() => alterar({ alinhamento: f.alinhamento === a ? '' : a })}>{T.nome('alignments', a)}</button>
          ))}
        </div>
        {['cleric', 'paladin'].includes(f.classe) && (
          <Campo rotulo={T.t('ant.divindade')}><input value={f.divindade} onChange={(e) => alterar({ divindade: e.target.value })} /></Campo>
        )}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- 6. perícias
export function PassoPericias({ f, alterar, calc }) {
  const T = useT()
  const c = classe(f.classe)
  const esc = f.classeEsc
  const set = (p) => alterar({ classeEsc: { ...esc, ...p } })
  if (!c) return <div className="passo-conteudo"><Dica>{T.t('per.semClasse')}</Dica></div>
  const origem = origemPericias({ ...f, classeEsc: { ...esc, pericias: [] } })
  const nEsp = especializacoes(f)
  const proficientes = Object.keys(calc.pericias).filter((k) => calc.pericias[k].prof)
  const opsEsp = [...proficientes, ...(c.id === 'rogue' ? ['thieves-tools'] : [])]
  return (
    <div className="passo-conteudo">
      <Dica>{T.t('per.dica')}</Dica>
      <div className="bloco escolha">
        <h3>{T.t('per.daClasse', { c: T.nome('classes', c.id) })} <Contador atual={esc.pericias.length} total={c.skills.n} /></h3>
        <Chips opcoes={c.skills.from.map((id) => ({ id, sub: T.abrev(SRD.skills.find((s) => s.id === id.replace('skill-', ''))?.ab) }))} escolhidos={esc.pericias} max={c.skills.n}
          mudar={(v) => set({ pericias: v })} rotulo={(o) => T.nome('skills', o.id.replace('skill-', ''))}
          bloqueados={Object.fromEntries(Object.entries(origem).map(([k, o]) => ['skill-' + k, T.t('per.jaVemDe', { o: T.t('origem.' + o) })]))} />
      </div>

      {f.subclasse === 'lore' && f.nivel >= 3 && (
        <div className="bloco escolha">
          <h3>{T.nome('features', 'bonus-proficiencies')} <Contador atual={(esc.opcoes['bonus-proficiencies'] || []).length} total={3} /></h3>
          <Chips opcoes={PERICIAS.map((p) => ({ id: p.id }))} escolhidos={esc.opcoes['bonus-proficiencies'] || []} max={3}
            mudar={(v) => set({ opcoes: { ...esc.opcoes, 'bonus-proficiencies': v } })} rotulo={(o) => T.nome('skills', o.id)}
            bloqueados={Object.fromEntries(Object.keys(origemPericias({ ...f, classeEsc: { ...esc, opcoes: { ...esc.opcoes, 'bonus-proficiencies': [] } } })).map((k) => [k, T.t('ant.jaTem')]))} />
        </div>
      )}

      {c.extraChoices.map((ex, i) => (
        <div key={i} className="bloco escolha">
          <h3>{T.t('per.ferramentas')} <Contador atual={esc.ferramentas.length} total={ex.n} /></h3>
          <Chips opcoes={ex.from.map((id) => ({ id }))} escolhidos={esc.ferramentas} max={ex.n} mudar={(v) => set({ ferramentas: v })} rotulo={(o) => T.nome('tools', o.id)} />
        </div>
      ))}

      {nEsp > 0 && (
        <div className="bloco escolha">
          <h3>{T.t('per.especialista')} <Contador atual={esc.especialista.length} total={nEsp} /></h3>
          <p className="campo-dica">{T.t('per.especialistaDica')}</p>
          <Chips opcoes={opsEsp.map((id) => ({ id }))} escolhidos={esc.especialista} max={nEsp} mudar={(v) => set({ especialista: v })}
            rotulo={(o) => (o.id === 'thieves-tools' ? T.nome('tools', o.id) : T.nome('skills', o.id))} />
        </div>
      )}

      <div className="bloco">
        <h3>{T.t('per.todas')}</h3>
        <div className="lista-pericias">
          {PERICIAS.map((p) => {
            const x = calc.pericias[p.id]
            return (
              <div key={p.id} className={'lp' + (x.prof ? ' prof' : '')}>
                <span className="lp-marca">{x.esp ? '★' : x.prof ? '●' : '○'}</span>
                <span className="lp-nome">{T.nome('skills', p.id)} <small>{T.abrev(p.ab)}</small></span>
                {x.origem && <span className="etiqueta fraca">{T.t('origem.' + x.origem)}</span>}
                <span className="lp-valor">{sinal(x.v)}</span>
              </div>
            )
          })}
        </div>
        <p className="campo-dica">{T.t('per.legenda', { p: calc.prof })}</p>
      </div>
    </div>
  )
}
