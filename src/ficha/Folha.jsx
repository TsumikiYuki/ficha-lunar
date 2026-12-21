import { useState } from 'react'
import { useT } from '../i18n.js'
import { SRD, ATRIBUTOS, PERICIAS, classe, raca, subraca, caracteristicasAte, recursos, extrasDaClasse, niveisASI, sinal, magia, IDIOMAS } from '../data/regras.js'
import Editavel from './Editavel.jsx'
import Retrato, { useImagem } from '../componentes/Retrato.jsx'
import { fonteCss } from './temas.js'
import { nomeProf } from '../criar/Passos1.jsx'

const CONDICOES = SRD.conditions.filter((c) => c !== 'exhaustion')

// Moldura de cada parte (cada uma vira uma imagem ao baixar)
export function Parte({ f, n, titulo, children, exportar }) {
  const fundo = useImagem(f.id + ':fundo', f.visual?.fundoV)
  const estilo = { '--fonte-titulo': fonteCss(f.visual?.fonte) }
  if (fundo) {
    const k = (f.visual?.escurecer ?? 55) / 100
    estilo.backgroundImage = `linear-gradient(rgba(8,6,14,${k}), rgba(8,6,14,${k})), url(${fundo})`
  }
  return (
    <section className={'parte tema-' + (f.visual?.cor || 'lunar') + (fundo ? ' com-fundo' : '') + (exportar ? ' exportando' : '')} style={estilo} data-parte={n}>
      <header className="parte-topo"><span>{titulo}</span><span className="parte-marca">Ficha Lunar ✦ {n}</span></header>
      {children}
    </section>
  )
}

export default function Folha({ f, calc, alterar, exportar, parte }) {
  const temMagia = !!(calc.conj || calc.magiasRaca.length || f.extras.magias.length)
  const partes = [1, 2, ...(temMagia ? [3] : [])]
  const mostrar = parte ? [parte] : partes
  return (
    <div className="folha">
      {mostrar.includes(1) && <Parte1 f={f} calc={calc} alterar={alterar} exportar={exportar} />}
      {mostrar.includes(2) && <Parte2 f={f} calc={calc} alterar={alterar} exportar={exportar} />}
      {mostrar.includes(3) && temMagia && <Parte3 f={f} calc={calc} alterar={alterar} exportar={exportar} />}
    </div>
  )
}
export const partesDa = (calc, f) => [1, 2, ...((calc.conj || calc.magiasRaca.length || f.extras.magias.length) ? [3] : [])]

// ---------------------------------------------------------------- parte 1: personagem e combate
function Parte1({ f, calc, alterar, exportar }) {
  const T = useT()
  const j = f.jogo
  const setJ = (p) => alterar({ jogo: { ...j, ...p } })
  const ed = f.editado || {}
  const edt = (k) => (v) => alterar({ editado: { ...ed, [k]: v } })
  const pv = j.pv == null ? calc.pvMax : j.pv
  const [qtd, setQtd] = useState('')
  const aplicar = (sinalM) => {
    const v = Math.abs(Number(qtd) || 0)
    if (!v) return
    if (sinalM < 0) {
      const tirarTemp = Math.min(j.temp || 0, v)
      setJ({ temp: (j.temp || 0) - tirarTemp, pv: Math.max(0, pv - (v - tirarTemp)) })
    } else setJ({ pv: Math.min(calc.pvMax, pv + v) })
    setQtd('')
  }
  const recs = recursos(f, calc)
  const usados = j.recursos || {}
  const descanso = (tipo) => {
    const rec = { ...usados }
    for (const r of recs) if (tipo === 'longo' || r.descanso === 'curto') rec[r.id] = 0
    const p = { recursos: rec }
    if (tipo === 'longo') {
      Object.assign(p, { pv: calc.pvMax, temp: 0, espacos: Array(9).fill(0), dadosUsados: Math.max(0, (j.dadosUsados || 0) - Math.max(1, Math.floor(calc.n / 2))), morte: { s: 0, f: 0 }, exaustao: Math.max(0, (j.exaustao || 0) - 1) })
    } else if (f.classe === 'warlock') p.espacos = Array(9).fill(0)
    setJ(p)
  }
  const c = classe(f.classe)
  const sub = f.subclasse === 'custom' ? f.classeEsc.livres.subclasse : f.subclasse ? T.nome('subclasses', f.subclasse) : ''
  const extras = extrasDaClasse(f)

  return (
    <Parte f={f} n={1} titulo={T.t('ficha.parte1')} exportar={exportar}>
      <div className="p1-cabeca">
        <Retrato ficha={f} tamanho={exportar ? 112 : 104} className="p1-retrato" />
        <div className="p1-id">
          <h2 className="p1-nome">{f.nome || T.t('ficha.semNome')}</h2>
          <p className="p1-linha">{[T.nomeRaca(f), c && T.nome('classes', c.id) + ' ' + f.nivel].filter(Boolean).join(' · ')}</p>
          <p className="p1-sub">{[sub, f.antecedente && (f.antecedente === 'custom' ? f.antEsc.nome || T.nome('backgrounds', 'custom') : T.nome('backgrounds', f.antecedente)), f.alinhamento && T.nome('alignments', f.alinhamento)].filter(Boolean).join(' · ')}</p>
          {f.jogador && <p className="p1-jogador">{T.t('campo.jogador')}: {f.jogador}</p>}
        </div>
        <div className="p1-nivel"><small>{T.t('ficha.nivel')}</small><b>{f.nivel}</b></div>
      </div>

      <div className="p1-combate">
        <div className="escudo-ca"><small>{T.t('ficha.ca')}</small><b><Editavel valor={calc.ca} editado={ed.ca != null} salvar={edt('ca')} exportar={exportar} rotulo={T.t('ficha.ca')} /></b><i>{f.armadura ? T.nome('armor', f.armadura) : T.t('ficha.semArmadura')}{f.escudo ? ' + ' + T.nome('armor', 'shield') : ''}</i></div>
        <div className="caixa-num"><small>{T.t('ficha.iniciativa')}</small><b><Editavel valor={calc.iniciativa} mostrar={sinal(calc.iniciativa)} editado={ed.ini != null} salvar={edt('ini')} exportar={exportar} /></b></div>
        <div className="caixa-num"><small>{T.t('ficha.deslocamento')}</small><b><Editavel valor={calc.deslocamento} mostrar={T.dist(calc.deslocamento)} editado={ed.desl != null} salvar={edt('desl')} exportar={exportar} /></b></div>
        <div className="caixa-num"><small>{T.t('ficha.prof')}</small><b>+{calc.prof}</b></div>
      </div>

      <div className="p1-pv">
        <div className="pv-caixa">
          <small>{T.t('ficha.pv')}</small>
          <div className="pv-numeros">
            {!exportar && <button className="botao-pv" onClick={() => setJ({ pv: Math.max(0, pv - 1) })} aria-label="−1">−</button>}
            <b className="pv-atual">{pv}</b>
            {!exportar && <button className="botao-pv" onClick={() => setJ({ pv: Math.min(calc.pvMax, pv + 1) })} aria-label="+1">+</button>}
          </div>
          <span className="pv-max">{T.t('ficha.de')} <Editavel valor={calc.pvMax} editado={ed.pvMax != null} salvar={edt('pvMax')} exportar={exportar} /></span>
          <div className="pv-barra"><i style={{ width: Math.min(100, (pv / calc.pvMax) * 100) + '%' }} /></div>
          {!exportar && (
            <div className="pv-dano">
              <input type="number" min={0} value={qtd} onChange={(e) => setQtd(e.target.value)} placeholder="0" aria-label={T.t('ficha.qtd')} />
              <button className="botao pequeno perigo" onClick={() => aplicar(-1)}>{T.t('ficha.dano')}</button>
              <button className="botao pequeno" onClick={() => aplicar(1)}>{T.t('ficha.cura')}</button>
            </div>
          )}
        </div>
        <div className="pv-lado">
          <div className="caixa-num pequena"><small>{T.t('ficha.temp')}</small><b>{exportar ? j.temp || 0 : <input type="number" min={0} value={j.temp || 0} onChange={(e) => setJ({ temp: Math.max(0, Number(e.target.value) || 0) })} />}</b></div>
          <div className="caixa-num pequena"><small>{T.t('ficha.dadosVida')}</small><b>{calc.n - (j.dadosUsados || 0)}<i>/{calc.n}d{calc.hd}</i></b>
            {!exportar && <span className="mini-botoes"><button onClick={() => setJ({ dadosUsados: Math.min(calc.n, (j.dadosUsados || 0) + 1) })}>−</button><button onClick={() => setJ({ dadosUsados: Math.max(0, (j.dadosUsados || 0) - 1) })}>+</button></span>}
          </div>
          <div className="caixa-num pequena morte"><small>{T.t('ficha.morte')}</small>
            <span className="morte-linha"><i>✓</i>{[0, 1, 2].map((i) => <button key={i} disabled={exportar} className={'bola' + (i < j.morte.s ? ' cheia ok' : '')} onClick={() => setJ({ morte: { ...j.morte, s: j.morte.s === i + 1 ? i : i + 1 } })} aria-label={T.t('ficha.sucesso')} />)}</span>
            <span className="morte-linha"><i>✗</i>{[0, 1, 2].map((i) => <button key={i} disabled={exportar} className={'bola' + (i < j.morte.f ? ' cheia ruim' : '')} onClick={() => setJ({ morte: { ...j.morte, f: j.morte.f === i + 1 ? i : i + 1 } })} aria-label={T.t('ficha.falha')} />)}</span>
          </div>
        </div>
      </div>

      <div className="p1-atributos">
        {ATRIBUTOS.map((a) => (
          <div key={a} className="atr">
            <small>{T.nome('abilities', a)}</small>
            <b className="atr-mod">{sinal(calc.mods[a])}</b>
            <span className="atr-valor"><Editavel valor={calc.atrib[a]} editado={ed['atr_' + a] != null} salvar={edt('atr_' + a)} exportar={exportar} rotulo={T.nome('abilities', a)} /></span>
            <span className={'atr-save' + (calc.saves.has(a) ? ' prof' : '')} title={T.t('ficha.salvaguarda')}>
              {calc.saves.has(a) ? '◆' : '◇'} {T.t('ficha.resist')} <Editavel valor={calc.salvaguardas[a]} mostrar={sinal(calc.salvaguardas[a])} editado={ed['save_' + a] != null} salvar={edt('save_' + a)} exportar={exportar} />
            </span>
          </div>
        ))}
      </div>

      <div className="p1-estado">
        <div className="linha-estado">
          <span className="caixa-num pequena"><small>{T.t('ficha.passiva')}</small><b><Editavel valor={calc.percPassiva} editado={ed.passiva != null} salvar={edt('passiva')} exportar={exportar} /></b></span>
          <button className={'inspiracao' + (j.inspiracao ? ' sim' : '')} disabled={exportar} onClick={() => setJ({ inspiracao: !j.inspiracao })}>{j.inspiracao ? '★' : '☆'} {T.t('ficha.inspiracao')}</button>
          <span className="exaustao"><small>{T.nome('conditions', 'exhaustion')}</small>
            {[1, 2, 3, 4, 5, 6].map((i) => <button key={i} disabled={exportar} className={'bola' + (i <= (j.exaustao || 0) ? ' cheia ruim' : '')} onClick={() => setJ({ exaustao: j.exaustao === i ? i - 1 : i })} aria-label={String(i)} />)}
          </span>
        </div>
        <div className="condicoes">
          {(exportar ? CONDICOES.filter((x) => j.condicoes.includes(x)) : CONDICOES).map((x) => (
            <button key={x} disabled={exportar} className={'chip mini' + (j.condicoes.includes(x) ? ' sel ruim' : '')} title={T.resumo('conditions', x) || ''}
              onClick={() => setJ({ condicoes: j.condicoes.includes(x) ? j.condicoes.filter((y) => y !== x) : [...j.condicoes, x] })}>{T.nome('conditions', x)}</button>
          ))}
          {exportar && !j.condicoes.length && <span className="sem">{T.t('ficha.semCondicoes')}</span>}
        </div>
      </div>

      {(recs.length > 0 || extras.length > 0) && (
        <div className="p1-recursos">
          <h3>{T.t('ficha.recursos')}</h3>
          {extras.length > 0 && (
            <div className="extras-classe">
              {extras.map(([k, v]) => <span key={k} className="caixa-num pequena"><small>{T.t('cs.' + k)}</small><b>{k.includes('movement') || k === 'aura' ? T.dist(v) : k === 'wild-shape-cr' ? 'ND ' + (v === 0.25 ? '1/4' : v === 0.5 ? '1/2' : v) : v}</b></span>)}
            </div>
          )}
          {recs.map((r) => {
            const u = usados[r.id] || 0
            const resta = r.max - u
            return (
              <div key={r.id} className="recurso">
                <span className="rec-nome">{T.t('rec.' + r.id)} <small>{T.t('rec.descanso.' + r.descanso)}</small></span>
                {r.max <= 10 ? (
                  <span className="rec-bolas">{Array.from({ length: r.max }, (_, i) => (
                    <button key={i} disabled={exportar} className={'bola' + (i < resta ? ' cheia' : '')} onClick={() => setJ({ recursos: { ...usados, [r.id]: i < resta ? r.max - i : r.max - i - 1 } })} aria-label={String(i + 1)} />
                  ))}</span>
                ) : (
                  <span className="rec-num">
                    {!exportar && <button onClick={() => setJ({ recursos: { ...usados, [r.id]: Math.min(r.max, u + 1) } })}>−</button>}
                    <b>{r.max >= 99 ? '∞' : resta}</b><i>/{r.max >= 99 ? '∞' : r.max}</i>
                    {!exportar && <button onClick={() => setJ({ recursos: { ...usados, [r.id]: Math.max(0, u - 1) } })}>+</button>}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      )}
      {!exportar && (
        <div className="descansos">
          <button className="botao pequeno fantasma" onClick={() => descanso('curto')}>☾ {T.t('ficha.descansoCurto')}</button>
          <button className="botao pequeno fantasma" onClick={() => descanso('longo')}>☀ {T.t('ficha.descansoLongo')}</button>
        </div>
      )}
    </Parte>
  )
}

// ---------------------------------------------------------------- parte 2: perícias, ataques, equipamento, características
function Parte2({ f, calc, alterar, exportar }) {
  const T = useT()
  const ed = f.editado || {}
  const edt = (k) => (v) => alterar({ editado: { ...ed, [k]: v } })
  const c = classe(f.classe), r = raca(f.raca), sr = subraca(r, f.subraca)
  const feats = c ? caracteristicasAte(c.id, f.subclasse, f.nivel).filter((x) => !/ability-score-improvement/.test(x.id)) : []
  const opcoes = Object.entries(f.classeEsc.opcoes).filter(([k]) => k !== 'bonus-proficiencies').flatMap(([, v]) => v)
  const traits = [...(r?.traits || []), ...(sr?.traits || [])].filter((t) => !SRD.traits[t]?.parent)
  if (f.racaEsc.ancestral) traits.push(f.racaEsc.ancestral)
  const talentos = niveisASI(f.classe).filter((n) => n <= f.nivel && f.asi[n]?.tipo === 'talento').map((n) => f.asi[n])
  const idiomas = [...(r?.langs || []), ...f.racaEsc.idiomas, ...f.antEsc.idiomas, ...(c?.id === 'druid' ? ['druidic'] : []), ...(c?.id === 'rogue' ? ['thieves-cant'] : [])]
  const nomeIdioma = (l) => (l === 'druidic' ? T.nome('features', 'druidic') : l === 'thieves-cant' ? T.nome('features', 'thieves-cant') : T.nome('languages', l))
  const profsArmas = [...calc.profs].filter((p) => SRD.profs[p]?.type === 'Weapons' || ['simple-weapons', 'martial-weapons'].includes(p))
  const profsArm = [...calc.profs].filter((p) => SRD.profs[p]?.type === 'Armor')
  const ferramentas = [...[...calc.profs].filter((p) => SRD.profs[p] && !['Weapons', 'Armor', 'Skills', 'Saving Throws'].includes(SRD.profs[p].type)), ...f.classeEsc.ferramentas, ...(f.racaEsc.ferramenta ? [f.racaEsc.ferramenta] : [])]
  const [aberta, setAberta] = useState(null)

  return (
    <Parte f={f} n={2} titulo={T.t('ficha.parte2')} exportar={exportar}>
      <div className="p2-grade">
        <div className="p2-pericias">
          <h3>{T.t('ficha.pericias')}</h3>
          {PERICIAS.map((p) => {
            const x = calc.pericias[p.id]
            return (
              <div key={p.id} className={'pericia' + (x.prof ? ' prof' : '')}>
                <span className="marca">{x.esp ? '★' : x.prof ? '●' : '○'}</span>
                <span className="nome">{T.nome('skills', p.id)} <small>{T.abrev(p.ab)}</small></span>
                <span className="valor"><Editavel valor={x.v} mostrar={sinal(x.v)} editado={ed['sk_' + p.id] != null} salvar={edt('sk_' + p.id)} exportar={exportar} /></span>
              </div>
            )
          })}
        </div>
        <div className="p2-direita">
          <h3>{T.t('ficha.ataques')}</h3>
          <div className="ataques">
            {calc.ataques.map((a) => (
              <div key={a.chave} className="ataque">
                <span className="at-nome">{a.id === 'unarmed' ? T.t('ficha.desarmado') : T.nome('weapons', a.id)}{!a.prof && <small className="alerta"> · {T.t('eq.semProfCurto')}</small>}</span>
                <span className="at-bonus">{sinal(a.atk)}</span>
                <span className="at-dano">{a.dado}{a.dano ? (a.dano > 0 ? '+' + a.dano : '−' + Math.abs(a.dano)) : ''} <small>{T.nome('damageTypes', a.tipo)}</small></span>
                {(a.props.length > 0 || a.alcance?.[0]) && <span className="at-props">{[...a.props.filter((p) => p !== 'monk').map((p) => T.nome('props', p) + (p === 'versatile' && a.dois ? ' (' + a.dois + ')' : '')), a.alcance?.[0] ? T.dist(a.alcance[0]) + '/' + T.dist(a.alcance[1]) : null].filter(Boolean).join(' · ')}</span>}
              </div>
            ))}
          </div>
          <h3>{T.t('ficha.profIdiomas')}</h3>
          <dl className="profs">
            {profsArm.length > 0 && <><dt>{T.t('classe.armaduras')}</dt><dd>{profsArm.map((p) => nomeProf(T, p)).join(', ')}</dd></>}
            <dt>{T.t('classe.armas')}</dt><dd>{profsArmas.map((p) => nomeProf(T, p)).join(', ') || '—'}</dd>
            {ferramentas.length > 0 && <><dt>{T.t('ficha.ferramentas')}</dt><dd>{[...new Set(ferramentas)].map((p) => nomeProf(T, p)).join(', ')}{f.antEsc.ferramentas ? ', ' + f.antEsc.ferramentas : ''}</dd></>}
            <dt>{T.t('ficha.idiomas')}</dt><dd>{[...new Set(idiomas)].map(nomeIdioma).join(', ')}{f.extras.idiomas ? ', ' + f.extras.idiomas : ''}</dd>
            {f.extras.profs && <><dt>{T.t('ficha.outras')}</dt><dd>{f.extras.profs}</dd></>}
          </dl>
          <h3>{T.t('ficha.equipamento')}</h3>
          <ul className="equip">
            {f.armadura && <li>{T.nome('armor', f.armadura)}</li>}
            {f.escudo && <li>{T.nome('armor', 'shield')}</li>}
            {f.armas.map((a, i) => <li key={i}>{T.nome('weapons', a.id || a)}</li>)}
            {f.inventario.map((it, i) => <li key={'i' + i}>{it.qtd > 1 ? it.qtd + '× ' : ''}{it.nome}</li>)}
          </ul>
          <div className="moedas-ficha">
            {['pl', 'po', 'pe', 'pp', 'pc'].map((m) => <span key={m}><b>{f.moedas[m] || 0}</b><small>{T.t('moeda.' + m + '.curta')}</small></span>)}
          </div>
        </div>
      </div>

      <div className="p2-caracteristicas">
        <h3>{T.t('ficha.caracteristicas')}</h3>
        <div className="lista-carac">
          {[...feats.map((x) => ['features', x.id, x.lvl]), ...opcoes.map((x) => ['features', x]), ...traits.map((t) => ['traits', t])].map(([sec, id, lvl]) => (
            <div key={sec + id} className="carac">
              <button className="carac-nome" onClick={() => !exportar && setAberta(aberta === id ? null : id)} disabled={exportar}>
                {T.nome(sec, id)}{sec === 'features' && f.classeEsc.livres[id] ? ': ' + f.classeEsc.livres[id] : ''}{lvl ? <small> · {T.t('c.nivelN', { n: lvl })}</small> : sec === 'traits' ? <small> · {T.t('ficha.racial')}</small> : null}
              </button>
              {(T.resumo(sec, id) || aberta === id) && <p>{T.resumo(sec, id) || T.srd(sec, id)}</p>}
            </div>
          ))}
          {f.antecedente && (
            <div className="carac"><span className="carac-nome">{f.antecedente === 'acolyte' ? T.t('ant.abrigo') : T.t('ant.caracteristica')}<small> · {T.t('passo.antecedente')}</small></span>
              <p>{f.antecedente === 'acolyte' ? T.t('ant.abrigoTexto') : f.antEsc.caracteristica}</p></div>
          )}
          {talentos.map((t, i) => (
            <div key={'t' + i} className="carac"><span className="carac-nome">{t.talento === 'custom' ? t.nome : T.nome('feats', t.talento)}<small> · {T.t('ficha.talento')}</small></span><p>{t.talento === 'custom' ? t.desc : T.resumo('feats', t.talento)}</p></div>
          ))}
          {f.extras.caracteristicas.filter((x) => x.nome || x.desc).map((x, i) => (
            <div key={'x' + i} className="carac"><span className="carac-nome">{x.nome}</span><p>{x.desc}</p></div>
          ))}
        </div>
      </div>

      {(f.perso.tracos || f.perso.ideais || f.perso.vinculos || f.perso.defeitos || f.historia) && (
        <div className="p2-perso">
          {['tracos', 'ideais', 'vinculos', 'defeitos'].filter((k) => f.perso[k]).map((k) => <p key={k}><b>{T.t('pe.' + k)}:</b> {f.perso[k]}</p>)}
          {f.historia && <p className="historia">{f.historia}</p>}
        </div>
      )}
    </Parte>
  )
}

// ---------------------------------------------------------------- parte 3: magias
function Parte3({ f, calc, alterar, exportar }) {
  const T = useT()
  const cj = calc.conj
  const j = f.jogo
  const setJ = (p) => alterar({ jogo: { ...j, ...p } })
  const m = f.magias
  const usados = j.espacos || Array(9).fill(0)
  // magias pra mostrar, por nível
  const ids = new Set([...m.truques, ...(cj?.grimorio != null ? m.grimorio : cj?.preparadas != null ? [...m.preparadas, ...(cj?.sempre || [])] : m.conhecidas)])
  if (cj?.preparadas != null && cj?.grimorio == null) (cj.sempre || []).forEach((x) => ids.add(x))
  const porNivel = {}
  for (const id of ids) { const x = magia(id); if (x) (porNivel[x.lvl] = porNivel[x.lvl] || []).push(x) }
  const preparada = (id) => cj?.grimorio == null || m.preparadas.includes(id) || (cj.sempre || []).includes(id)
  const alternarPrep = (id) => {
    if (cj?.grimorio == null || exportar) return
    alterar({ magias: { ...m, preparadas: m.preparadas.includes(id) ? m.preparadas.filter((x) => x !== id) : [...m.preparadas, id] } })
  }
  const niveis = [...new Set([0, ...Object.keys(porNivel).map(Number), ...(cj ? cj.slots.map((q, i) => (q ? i + 1 : 0)).filter(Boolean) : [])])].sort((a, b) => a - b)

  return (
    <Parte f={f} n={3} titulo={T.t('ficha.parte3')} exportar={exportar}>
      {cj && (
        <div className="p3-numeros">
          <div className="caixa-num"><small>{T.t('mag.atributo')}</small><b>{T.abrev(cj.ab)}</b></div>
          <div className="caixa-num"><small>{T.t('mag.cd')}</small><b>{cj.cd}</b></div>
          <div className="caixa-num"><small>{T.t('mag.ataque')}</small><b>{sinal(cj.atk)}</b></div>
          {cj.preparadas != null && <div className="caixa-num"><small>{T.t('mag.prepDia')}</small><b>{m.preparadas.length}<i>/{cj.preparadas}</i></b></div>}
        </div>
      )}
      {calc.magiasRaca.length > 0 && (
        <div className="p3-raca">
          <h4>{T.t('mag.daRaca')}</h4>
          {calc.magiasRaca.map((x) => <LinhaMagia key={x.id} id={x.id} nota={x.nota} T={T} />)}
        </div>
      )}
      {niveis.map((n) => {
        const lista = (porNivel[n] || []).sort((a, b) => T.nome('spells', a.id).localeCompare(T.nome('spells', b.id)))
        const q = n > 0 && cj ? cj.slots[n - 1] : 0
        const custom = f.extras.magias.filter((x) => x.nivel === n && x.nome)
        if (!lista.length && !q && !custom.length) return null
        return (
          <div key={n} className="p3-nivel">
            <div className="p3-nivel-topo">
              <h3>{T.nivelMagia(n)}</h3>
              {q > 0 && (
                <span className="espacos">
                  <small>{cj.pacto ? T.t('mag.pacto') : T.t('mag.espacos')}</small>
                  {Array.from({ length: q }, (_, i) => (
                    <button key={i} disabled={exportar} className={'bola' + (i < q - (usados[n - 1] || 0) ? ' cheia' : '')} aria-label={String(i + 1)}
                      onClick={() => { const u = [...usados]; const resta = q - (u[n - 1] || 0); u[n - 1] = i < resta ? q - i : q - i - 1; setJ({ espacos: u }) }} />
                  ))}
                </span>
              )}
            </div>
            {lista.map((x) => (
              <LinhaMagia key={x.id} id={x.id} T={T} prep={n > 0 && cj?.grimorio != null ? preparada(x.id) : null} sempre={(cj?.sempre || []).includes(x.id)} alternar={() => alternarPrep(x.id)} exportar={exportar} />
            ))}
            {custom.map((x, i) => <div key={'c' + i} className="linha-magia"><span className="lm-nome">{x.nome}</span><p className="lm-resumo">{x.desc}</p></div>)}
          </div>
        )
      })}
    </Parte>
  )
}

function LinhaMagia({ id, T, prep, sempre, alternar, exportar, nota }) {
  const x = magia(id)
  if (!x) return null
  return (
    <div className={'linha-magia' + (prep === false ? ' nao-prep' : '')}>
      <span className="lm-topo">
        {prep != null && <button className={'prep' + (prep ? ' sim' : '')} onClick={alternar} disabled={exportar || sempre} title={T.t('mag.preparada')}>{prep ? '●' : '○'}</button>}
        <span className="lm-nome">{T.nome('spells', id)}</span>
        {x.conc && <span className="etiqueta" title={T.t('mag.concentracao')}>C</span>}
        {x.rit && <span className="etiqueta" title={T.t('mag.ritual')}>R</span>}
        {sempre && <span className="etiqueta fraca">{T.t('mag.sempreCurto')}</span>}
        {nota && <span className="etiqueta fraca">{nota}</span>}
        <span className="lm-info">{T.tempo(x.time)} · {T.distTexto(x.range)}</span>
      </span>
      <p className="lm-resumo">{T.resumo('spells', id) || ''}</p>
    </div>
  )
}
