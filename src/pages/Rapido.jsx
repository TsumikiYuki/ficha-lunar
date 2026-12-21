import { useEffect, useMemo, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useT } from '../i18n.js'
import { useFichas } from '../ficha/guardar.js'
import { calcular, origemPericias, especializacoes } from '../ficha/modelo.js'
import { SRD, RACAS, CLASSES, ATRIBUTOS, PERICIAS, ARMADURAS, ARMAS, CONJUNTO_PADRAO, CUSTO_PONTOS, SUGESTAO_ATRIB, PRINCIPAL, classe, raca, subraca, sinal, proficienteArma, IDIOMAS } from '../data/regras.js'
import { autoPreencher } from '../criar/sugestoes.js'
import { opcoesDeClasse } from '../criar/pendencias.js'
import { SeletorMagias } from '../criar/Passos3.jsx'
import Folha from '../ficha/Folha.jsx'
import '../ficha/ficha.css'
import '../criar/criar.css'
import '../criar/rapido.css'

const DIF = { barbarian: 1, fighter: 1, rogue: 1, ranger: 2, paladin: 2, monk: 2, warlock: 2, cleric: 2, sorcerer: 2, bard: 3, druid: 3, wizard: 3 }
const vazioClasse = { subclasse: '', classeEsc: { pericias: [], ferramentas: [], opcoes: {}, especialista: [], livres: {} }, magias: { truques: [], conhecidas: [], grimorio: [], preparadas: [] }, asi: {}, armas: [], armadura: '', escudo: false, equipAuto: false }

export default function Rapido() {
  const T = useT()
  const ir = useNavigate()
  const { atual, alterar, adicionar } = useFichas()
  const [passo, setPasso] = useState(0)
  useEffect(() => { if (!atual) adicionar() }, [atual]) // eslint-disable-line react-hooks/exhaustive-deps
  // ficha nova: já começa com sugestões (Humano Guerreiro), igual app de ficha
  useEffect(() => {
    if (atual && !atual.raca && !atual.classe) alterar(autoPreencher({ ...atual, raca: 'human', classe: 'fighter', metodo: 'padrao', padrao: {} }))
  }, [atual?.id]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { document.title = 'Ficha Lunar · ' + T.t('nav.criar') }, [T])
  const calc = useMemo(() => (atual ? calcular(atual) : null), [atual])
  if (!atual || !calc) return null

  const passos = ['raca', 'classe', 'atributos', 'pericias', 'antecedente', 'equipamento', ...(calc.conj ? ['magias'] : []), 'nome']
  const i = Math.min(passo, passos.length - 1)
  const id = passos[i]
  const mudar = (patch) => alterar((f) => autoPreencher({ ...f, ...(typeof patch === 'function' ? patch(f) : patch) }))
  const fim = () => { alterar((f) => autoPreencher(f)); ir('/ficha') }
  const props = { f: atual, calc, mudar, alterar, T }

  return (
    <div className={'rapido tema-' + (atual.visual?.cor || 'lunar')}>
      <div className="rapido-fundo" aria-hidden="true"><Folha f={atual} calc={calc} alterar={() => {}} exportar /></div>
      <div className="rapido-veu" />
      <div className="janela" role="dialog" aria-modal="true" aria-labelledby="janela-titulo">
        <div className="janela-topo">
          <div className="pontinhos" aria-hidden="true">{passos.map((p, j) => <i key={p} className={j < i ? 'feito' : j === i ? 'atual' : ''} />)}</div>
          <span className="janela-conta">{i + 1}/{passos.length}</span>
        </div>
        <h2 id="janela-titulo">{T.t('r.' + id)}</h2>
        <p className="janela-dica">{T.t('r.' + id + '.dica')}</p>
        <div className="janela-corpo">
          {id === 'raca' && <JRaca {...props} />}
          {id === 'classe' && <JClasse {...props} />}
          {id === 'atributos' && <JAtributos {...props} />}
          {id === 'pericias' && <JPericias {...props} />}
          {id === 'antecedente' && <JAntecedente {...props} />}
          {id === 'equipamento' && <JEquipamento {...props} />}
          {id === 'magias' && <JMagias {...props} />}
          {id === 'nome' && <JNome {...props} />}
        </div>
        <div className="janela-botoes">
          <button className="botao fantasma" onClick={() => (i ? setPasso(i - 1) : ir('/'))}>{T.t('c.voltar')}</button>
          {id !== 'nome' && <button className="link pequeno pular" onClick={() => setPasso(passos.length - 1)}>{T.t('r.pular')}</button>}
          {id !== 'nome'
            ? <button className="botao" onClick={() => setPasso(i + 1)}>{T.t('c.proximo')} →</button>
            : <button className="botao" onClick={fim}>✦ {T.t('r.pronto')}</button>}
        </div>
      </div>
    </div>
  )
}

// opções em lista (radio), uma por linha
function Lista({ opcoes, valor, mudar, nome }) {
  return (
    <div className="lista-radio" role="radiogroup">
      {opcoes.map((o) => (
        <button key={o.id} role="radio" aria-checked={valor === o.id} className={'lr' + (valor === o.id ? ' sel' : '')} onClick={() => mudar(o.id)} name={nome}>
          <span className="lr-bola" />
          <span className="lr-nome">{o.nome}{o.sub && <small>{o.sub}</small>}</span>
          {o.extra && <span className="lr-extra">{o.extra}</span>}
        </button>
      ))}
    </div>
  )
}
const Sel = ({ rotulo, valor, opcoes, mudar }) => (
  <label className="mini-campo"><span>{rotulo}</span>
    <select value={valor} onChange={(e) => mudar(e.target.value)}>{opcoes.map((o) => <option key={o.id} value={o.id}>{o.nome}</option>)}</select>
  </label>
)
const bonusTexto = (T, b) => Object.entries(b || {}).map(([k, v]) => `+${v} ${T.abrev(k)}`).join(' ')

function JRaca({ f, mudar, T }) {
  const r = raca(f.raca), sr = subraca(r, f.subraca)
  const esc = f.racaEsc
  const setEsc = (p) => mudar((g) => ({ racaEsc: { ...g.racaEsc, ...p } }))
  const pc = r?.traits.map((t) => SRD.traits[t]?.profChoose).find(Boolean)
  return (
    <>
      <Lista valor={f.raca} mudar={(id) => id !== f.raca && mudar({ raca: id, subraca: '', racaEsc: { bonus: [], pericias: [], idiomas: [], truque: '', ancestral: '', ferramenta: '' } })}
        opcoes={RACAS.map((x) => ({ id: x.id, nome: x.sub.length === 1 ? T.nome('subraces', x.sub[0].id) : T.nome('races', x.id), extra: bonusTexto(T, { ...x.bonus, ...Object.fromEntries(Object.entries(x.sub[0]?.bonus || {}).map(([k, v]) => [k, (x.bonus[k] || 0) + v])) }) + (x.bonusChoose ? ' +1 +1' : '') }))} />
      {r && <p className="janela-info">{T.resumo('races', r.id)}{sr ? ' ' + (T.resumo('subraces', sr.id) || '') : ''}</p>}
      {r?.bonusChoose && (
        <div className="linha-sel">
          {[0, 1].map((k) => (
            <Sel key={k} rotulo={'+1'} valor={esc.bonus[k] || ''} mudar={(v) => { const b = [...esc.bonus]; b[k] = v; setEsc({ bonus: b.filter((x, j, l) => x && l.indexOf(x) === j) }) }}
              opcoes={r.bonusChoose.from.filter((a) => a === esc.bonus[k] || !esc.bonus.includes(a)).map((a) => ({ id: a, nome: T.nome('abilities', a) }))} />
          ))}
        </div>
      )}
      {pc && (
        <div className="linha-sel">
          {Array.from({ length: pc.n }, (_, k) => (
            <Sel key={k} rotulo={T.t('r.pericia')} valor={esc.pericias[k] || ''} mudar={(v) => { const b = [...esc.pericias]; b[k] = v; setEsc({ pericias: b.filter((x, j, l) => x && l.indexOf(x) === j) }) }}
              opcoes={pc.from.filter((a) => a === esc.pericias[k] || !esc.pericias.includes(a)).map((a) => ({ id: a, nome: T.nome('skills', a.replace('skill-', '')) }))} />
          ))}
        </div>
      )}
      {sr?.id === 'high-elf' && <Sel rotulo={T.t('raca.escolhaTruque')} valor={esc.truque} mudar={(v) => setEsc({ truque: v })} opcoes={SRD.traits['high-elf-cantrip'].spells.map((s) => ({ id: s, nome: T.nome('spells', s) }))} />}
      {r?.id === 'dragonborn' && <Sel rotulo={T.t('raca.escolhaAncestral')} valor={esc.ancestral} mudar={(v) => setEsc({ ancestral: v })} opcoes={SRD.traits['draconic-ancestry'].options.map((s) => ({ id: s, nome: T.nome('traits', s).replace(/^[^:]*:\s*/, '') + ' · ' + T.nome('damageTypes', SRD.traits[s].dtype) }))} />}
      {r?.id === 'dwarf' && <Sel rotulo={T.t('raca.escolhaFerramenta')} valor={esc.ferramenta} mudar={(v) => setEsc({ ferramenta: v })} opcoes={SRD.traits['tool-proficiency'].profChoose.from.map((s) => ({ id: s, nome: T.nome('tools', s) }))} />}
      {esc.idiomas.length > 0 && (
        <div className="linha-sel">
          {esc.idiomas.map((l, k) => (
            <Sel key={k} rotulo={T.t('r.idioma')} valor={l} mudar={(v) => { const b = [...esc.idiomas]; b[k] = v; setEsc({ idiomas: b }) }}
              opcoes={IDIOMAS.filter((x) => !r.langs.includes(x.id) && (x.id === l || !esc.idiomas.includes(x.id))).map((x) => ({ id: x.id, nome: T.nome('languages', x.id) }))} />
          ))}
        </div>
      )}
    </>
  )
}

function JClasse({ f, mudar, T }) {
  const c = classe(f.classe)
  const ops = opcoesDeClasse(f)
  const nivel = (n) => {
    n = Math.max(1, Math.min(20, n))
    mudar((g) => ({ nivel: n, subclasse: n >= (classe(g.classe)?.subLvl || 99) ? g.subclasse : '', asi: {}, magias: { truques: [], conhecidas: [], grimorio: [], preparadas: [] }, classeEsc: { ...g.classeEsc, opcoes: {}, especialista: [] }, pv: { modo: 'media', rolados: {} } }))
  }
  return (
    <>
      <div className="nivel-linha">
        <span>{T.t('campo.nivel')}</span>
        <button className="botao redondo" onClick={() => nivel(f.nivel - 1)}>−</button>
        <b>{f.nivel}</b>
        <button className="botao redondo" onClick={() => nivel(f.nivel + 1)}>+</button>
      </div>
      <Lista valor={f.classe} mudar={(id) => id !== f.classe && mudar((g) => ({ classe: id, ...JSON.parse(JSON.stringify(vazioClasse)), padrao: g.metodo === 'padrao' ? {} : g.padrao }))}
        opcoes={CLASSES.map((x) => ({ id: x.id, nome: T.nome('classes', x.id), sub: 'd' + x.hd + ' · ' + PRINCIPAL[x.id].map((a) => T.abrev(a)).join('/'), extra: <span className={'etiqueta dif-' + DIF[x.id]}>{T.t('dif.' + DIF[x.id])}</span> }))} />
      {c && <p className="janela-info">{T.resumo('classes', c.id)}</p>}
      {c && f.nivel >= c.subLvl && <p className="janela-info"><b>{T.t('classe.subclasse')}:</b> {T.nome('subclasses', f.subclasse || c.subclasses[0].id)}</p>}
      {ops.map((o) => (
        o.livre
          ? <label key={o.fid} className="mini-campo"><span>{T.nome('features', o.fid)}</span><input value={f.classeEsc.livres[o.fid] || ''} placeholder={T.t('classe.livreEx.' + (o.fid.startsWith('favored') ? 'inimigo' : 'terreno'))} onChange={(e) => mudar((g) => ({ classeEsc: { ...g.classeEsc, livres: { ...g.classeEsc.livres, [o.fid]: e.target.value } } }))} /></label>
          : <div key={o.fid} className="linha-sel">
            {Array.from({ length: o.n }, (_, k) => {
              const sel = f.classeEsc.opcoes[o.fid] || []
              return (
                <Sel key={k} rotulo={T.nome('features', o.fid)} valor={sel[k] || ''}
                  mudar={(v) => mudar((g) => { const b = [...(g.classeEsc.opcoes[o.fid] || [])]; b[k] = v; return { classeEsc: { ...g.classeEsc, opcoes: { ...g.classeEsc.opcoes, [o.fid]: b.filter((x, j, l) => x && l.indexOf(x) === j) } } } })}
                  opcoes={o.opcoes.filter((x) => x === sel[k] || !sel.includes(x)).map((x) => ({ id: x, nome: T.nome('features', x).replace(/^[^:]*:\s*/, '') }))} />
              )
            })}
          </div>
      ))}
    </>
  )
}

const rolar4d6 = () => { const d = Array.from({ length: 4 }, () => 1 + Math.floor(Math.random() * 6)); return d.reduce((s, x) => s + x, 0) - Math.min(...d) }

function JAtributos({ f, calc, alterar, T }) {
  const gasto = ATRIBUTOS.reduce((s, a) => s + (CUSTO_PONTOS[f.base[a]] ?? 0), 0)
  const metodo = (m) => {
    if (m === f.metodo) return
    if (m === 'padrao') alterar({ metodo: m, padrao: { ...SUGESTAO_ATRIB[f.classe] } })
    else if (m === 'compra') alterar({ metodo: m, base: Object.fromEntries(ATRIBUTOS.map((a) => [a, 8])) })
    else alterar({ metodo: 'rolado', base: Object.fromEntries(ATRIBUTOS.map((a) => [a, m === 'rolar' ? rolar4d6() : 10])), rolou: m === 'rolar' })
  }
  const atual = f.metodo === 'rolado' ? (f.rolou ? 'rolar' : 'livre') : f.metodo
  const usados = Object.values(f.padrao)
  return (
    <>
      <div className="abas mini">
        {['padrao', 'compra', 'rolar', 'livre'].map((m) => <button key={m} className={atual === m ? 'ativa' : ''} onClick={() => metodo(m)}>{T.t('r.m.' + m)}</button>)}
      </div>
      {f.metodo === 'compra' && <p className={'janela-info pontos' + (gasto > 27 ? ' erro' : '')}>{T.t('atr.pontos', { n: 27 - gasto })}</p>}
      {atual === 'rolar' && <button className="botao pequeno fantasma" onClick={() => alterar({ base: Object.fromEntries(ATRIBUTOS.map((a) => [a, rolar4d6()])) })}>🎲 {T.t('r.rolarDeNovo')}</button>}
      <div className="grade-atr">
        {ATRIBUTOS.map((a) => (
          <div key={a} className="ga">
            <small>{T.nome('abilities', a)}</small>
            <b>{sinal(calc.mods[a])}</b>
            <span className="ga-total">{calc.atrib[a]}{calc.br[a] ? <i> ({T.t('r.racaMais', { n: calc.br[a] })})</i> : null}</span>
            {f.metodo === 'padrao' && (
              <select value={f.padrao[a] ?? ''} onChange={(e) => { const v = Number(e.target.value); const p = { ...f.padrao }; const outro = ATRIBUTOS.find((x) => x !== a && p[x] === v); if (outro) p[outro] = p[a]; p[a] = v; alterar({ padrao: p }) }} aria-label={T.nome('abilities', a)}>
                {CONJUNTO_PADRAO.map((v) => <option key={v} value={v}>{v}{usados.filter((u) => u === v).length && f.padrao[a] !== v ? ' ⇄' : ''}</option>)}
              </select>
            )}
            {f.metodo === 'compra' && (
              <span className="passinho">
                <button onClick={() => alterar({ base: { ...f.base, [a]: Math.max(8, f.base[a] - 1) } })} disabled={f.base[a] <= 8}>−</button>
                <b>{f.base[a]}</b>
                <button onClick={() => alterar({ base: { ...f.base, [a]: Math.min(15, f.base[a] + 1) } })} disabled={f.base[a] >= 15 || CUSTO_PONTOS[f.base[a] + 1] - CUSTO_PONTOS[f.base[a]] > 27 - gasto}>+</button>
              </span>
            )}
            {f.metodo === 'rolado' && <input type="number" min={1} max={30} value={f.base[a]} onChange={(e) => alterar({ base: { ...f.base, [a]: Math.max(1, Math.min(30, Number(e.target.value) || 0)) } })} aria-label={T.nome('abilities', a)} />}
          </div>
        ))}
      </div>
      {f.metodo === 'padrao' && <p className="janela-info">{T.t('r.padraoTroca')}</p>}
    </>
  )
}

function JPericias({ f, calc, mudar, T }) {
  const c = classe(f.classe)
  if (!c) return null
  const esc = f.classeEsc
  const origem = origemPericias({ ...f, classeEsc: { ...esc, pericias: [] } })
  const nEsp = especializacoes(f)
  const alternar = (id) => mudar((g) => {
    const p = g.classeEsc.pericias
    if (p.includes(id)) return { classeEsc: { ...g.classeEsc, pericias: p.filter((x) => x !== id), especialista: g.classeEsc.especialista.filter((x) => x !== id.replace('skill-', '')) } }
    if (p.length >= c.skills.n) return {}
    return { classeEsc: { ...g.classeEsc, pericias: [...p, id] } }
  })
  return (
    <>
      <p className="janela-info"><b>{esc.pericias.length}/{c.skills.n}</b> · {T.t('r.periciasDe', { c: T.nome('classes', c.id) })}</p>
      <div className="lista-check">
        {c.skills.from.map((id) => {
          const s = id.replace('skill-', '')
          const vem = origem[s]
          const sel = esc.pericias.includes(id)
          return (
            <label key={id} className={'lc' + (vem ? ' trava' : '')}>
              <input type="checkbox" checked={sel || !!vem} disabled={!!vem || (!sel && esc.pericias.length >= c.skills.n)} onChange={() => alternar(id)} />
              <span>{T.nome('skills', s)} <small>{T.abrev(SRD.skills.find((x) => x.id === s).ab)}{vem ? ' · ' + T.t('origem.' + vem) : ''}</small></span>
              <b>{sinal(calc.pericias[s].v)}</b>
            </label>
          )
        })}
      </div>
      {nEsp > 0 && (
        <div className="linha-sel">
          {Array.from({ length: nEsp }, (_, k) => (
            <Sel key={k} rotulo={'★ ' + T.t('per.especialista')} valor={esc.especialista[k] || ''}
              mudar={(v) => mudar((g) => { const b = [...g.classeEsc.especialista]; b[k] = v; return { classeEsc: { ...g.classeEsc, especialista: b.filter((x, j, l) => x && l.indexOf(x) === j) } } })}
              opcoes={[...Object.keys(origemPericias(f)), ...(c.id === 'rogue' ? ['thieves-tools'] : [])].filter((x) => x === esc.especialista[k] || !esc.especialista.includes(x)).map((x) => ({ id: x, nome: x === 'thieves-tools' ? T.nome('tools', x) : T.nome('skills', x) }))} />
          ))}
        </div>
      )}
      {c.extraChoices.map((ex, j) => (
        <div key={j} className="linha-sel">
          {Array.from({ length: ex.n }, (_, k) => (
            <Sel key={k} rotulo={T.t('per.ferramentas')} valor={esc.ferramentas[k] || ''}
              mudar={(v) => mudar((g) => { const b = [...g.classeEsc.ferramentas]; b[k] = v; return { classeEsc: { ...g.classeEsc, ferramentas: b.filter((x, i, l) => x && l.indexOf(x) === i) } } })}
              opcoes={ex.from.filter((x) => x === esc.ferramentas[k] || !esc.ferramentas.includes(x)).map((x) => ({ id: x, nome: T.nome('tools', x) }))} />
          ))}
        </div>
      ))}
    </>
  )
}

const ALINH = ['lawful-good', 'neutral-good', 'chaotic-good', 'lawful-neutral', 'neutral', 'chaotic-neutral', 'lawful-evil', 'neutral-evil', 'chaotic-evil']
function JAntecedente({ f, mudar, T }) {
  const esc = f.antEsc
  const outras = origemPericias({ ...f, antecedente: '', antEsc: { ...esc, pericias: [] } })
  return (
    <>
      <Lista valor={f.antecedente} mudar={(id) => mudar((g) => ({ antecedente: id, antEsc: { ...g.antEsc, pericias: [] } }))}
        opcoes={[{ id: 'acolyte', nome: T.nome('backgrounds', 'acolyte'), sub: T.nome('skills', 'insight') + ', ' + T.nome('skills', 'religion') }, { id: 'custom', nome: '✎ ' + T.t('ant.custom'), sub: T.t('r.customSub') }]} />
      {f.antecedente === 'custom' && (
        <>
          <label className="mini-campo"><span>{T.t('ant.nome')}</span><input value={esc.nome} placeholder={T.t('ant.nomeEx')} onChange={(e) => mudar((g) => ({ antEsc: { ...g.antEsc, nome: e.target.value } }))} /></label>
          <div className="linha-sel">
            {[0, 1].map((k) => (
              <Sel key={k} rotulo={T.t('r.pericia')} valor={esc.pericias[k] || ''}
                mudar={(v) => mudar((g) => { const b = [...g.antEsc.pericias]; b[k] = v; return { antEsc: { ...g.antEsc, pericias: b.filter((x, j, l) => x && l.indexOf(x) === j) } } })}
                opcoes={PERICIAS.filter((p) => !outras[p.id] && (p.id === esc.pericias[k] || !esc.pericias.includes(p.id))).map((p) => ({ id: p.id, nome: T.nome('skills', p.id) }))} />
            ))}
          </div>
        </>
      )}
      <Sel rotulo={T.t('ant.alinhamento')} valor={f.alinhamento} mudar={(v) => mudar({ alinhamento: v })} opcoes={[{ id: '', nome: '—' }, ...ALINH.map((a) => ({ id: a, nome: T.nome('alignments', a) }))]} />
    </>
  )
}

function JEquipamento({ f, calc, mudar, T }) {
  const [todas, setTodas] = useState(false)
  const tem = (id) => f.armas.some((a) => (a.id || a) === id)
  const alternar = (id) => mudar((g) => ({ equipAuto: true, armas: tem(id) ? g.armas.filter((a) => (a.id || a) !== id) : [...g.armas, { id, chave: id + Math.random().toString(36).slice(2, 6) }] }))
  const lista = todas ? ARMAS : ARMAS.filter((a) => tem(a.id) || proficienteArma(f, a, calc.profs))
  return (
    <>
      <div className="linha-sel">
        <Sel rotulo={T.t('eq.armadura') + ' · ' + T.t('ficha.ca') + ' ' + calc.ca} valor={f.armadura} mudar={(v) => mudar({ armadura: v, equipAuto: true })}
          opcoes={[{ id: '', nome: T.t('eq.semArmadura') }, ...ARMADURAS.map((a) => ({ id: a.id, nome: T.nome('armor', a.id) + ' (' + T.t('eq.cat.' + a.cat) + ')' }))]} />
      </div>
      <label className="interruptor"><input type="checkbox" checked={!!f.escudo} onChange={(e) => mudar({ escudo: e.target.checked, equipAuto: true })} /><span>{T.nome('armor', 'shield')} (+2)</span></label>
      {calc.semProfArmadura && <p className="aviso-texto">{T.t('eq.semProf')}</p>}
      <p className="janela-info"><b>{T.t('eq.armas')}</b> · {T.t('r.armasDica')}</p>
      <div className="chips">
        {lista.map((a) => <button key={a.id} className={'chip' + (tem(a.id) ? ' sel' : '')} onClick={() => alternar(a.id)}>{tem(a.id) ? '✓ ' : ''}{T.nome('weapons', a.id)} <small>{a.dmg || '—'}</small></button>)}
      </div>
      <button className="link pequeno" onClick={() => setTodas(!todas)}>{todas ? T.t('r.soProf') : T.t('r.todasArmas')}</button>
    </>
  )
}

function JMagias({ f, calc, mudar, T }) {
  const cj = calc.conj
  const m = f.magias
  const [trocar, setTrocar] = useState(null)
  const set = (k) => (v) => mudar((g) => ({ magias: { ...g.magias, [k]: v, ...(k === 'grimorio' ? { preparadas: g.magias.preparadas.filter((x) => v.includes(x)) } : {}) } }))
  const grupos = [
    cj.truques > 0 && ['truques', T.t('mag.truques'), cj.truques, [0]],
    cj.conhecidas != null && cj.max > 0 && ['conhecidas', T.t('mag.conhecidas'), cj.conhecidas, range(cj.max)],
    cj.grimorio != null && ['grimorio', T.t('mag.grimorio'), cj.grimorio, range(cj.max)],
    cj.preparadas != null && cj.max > 0 && ['preparadas', T.t('mag.preparadas'), cj.preparadas, range(cj.max)],
  ].filter(Boolean)
  return (
    <>
      <p className="janela-info">{T.t('mag.cd')} <b>{cj.cd}</b> · {T.t('mag.ataque')} <b>{sinal(cj.atk)}</b> · {T.t('r.jaEscolhi')}</p>
      {grupos.map(([k, nome, total, niveis]) => (
        <div key={k} className="grupo-mag">
          <div className="gm-topo"><b>{nome} {m[k].length}/{total}</b><button className="link pequeno" onClick={() => setTrocar(trocar === k ? null : k)}>{trocar === k ? T.t('c.fechar') : T.t('r.trocar')}</button></div>
          {trocar === k
            ? <SeletorMagias titulo={nome} total={total} escolhidas={m[k]} mudar={set(k)} niveis={niveis} classe={f.classe} limitar={k === 'preparadas' && cj.grimorio != null ? m.grimorio : null} excluir={k === 'preparadas' ? cj.sempre : []} />
            : <div className="chips">{m[k].map((id) => <span key={id} className="chip mini sel" title={T.resumo('spells', id) || ''}>{T.nome('spells', id)}</span>)}</div>}
        </div>
      ))}
    </>
  )
}
const range = (n) => Array.from({ length: n }, (_, i) => i + 1)

function JNome({ f, alterar, T }) {
  return (
    <>
      <label className="mini-campo"><span>{T.t('campo.nome')}</span><input autoFocus value={f.nome} onChange={(e) => alterar({ nome: e.target.value })} placeholder={T.t('comeco.nomeEx')} maxLength={60} /></label>
      <label className="mini-campo"><span>{T.t('campo.jogador')}</span><input value={f.jogador} onChange={(e) => alterar({ jogador: e.target.value })} maxLength={60} /></label>
      <p className="janela-info">{T.t('r.nomeDica')} <Link to="/editar" className="link">{T.t('r.detalhado')}</Link></p>
    </>
  )
}
