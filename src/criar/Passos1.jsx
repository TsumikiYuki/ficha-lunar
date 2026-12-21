import { useT } from '../i18n.js'
import { SRD, RACAS, CLASSES, classe, raca, subraca, ATRIBUTOS, IDIOMAS, MAGIAS, caracteristicasAte, PRINCIPAL } from '../data/regras.js'
import { Dica, Regra, Chips, Campo, Contador } from '../componentes/Comuns.jsx'
import { opcoesDeClasse } from './pendencias.js'

export function nomeProf(T, id) {
  const p = SRD.profs[id]
  if (['light-armor', 'medium-armor', 'heavy-armor', 'all-armor', 'shields', 'simple-weapons', 'martial-weapons'].includes(id)) return T.t('prof.' + id)
  if (p?.ref && !p.cat) {
    if (SRD.weapons.some((w) => w.id === p.ref)) return T.nome('weapons', p.ref)
    if (SRD.armor.some((w) => w.id === p.ref)) return T.nome('armor', p.ref)
    return T.nome('tools', p.ref)
  }
  return T.nome('tools', id) || id
}

const bonusTexto = (T, b) => Object.entries(b || {}).map(([k, v]) => `+${v} ${T.abrev(k)}`).join(' · ')

// ---------------------------------------------------------------- 1. começo
export function PassoComeco({ f, alterar }) {
  const T = useT()
  return (
    <div className="passo-conteudo">
      <Dica titulo={T.t('comeco.dicaT')}>{T.t('comeco.dica')}</Dica>
      <div className="grade-2">
        <Campo rotulo={T.t('campo.nome')} dica={T.t('comeco.nomeDica')}>
          <input value={f.nome} onChange={(e) => alterar({ nome: e.target.value })} placeholder={T.t('comeco.nomeEx')} maxLength={60} />
        </Campo>
        <Campo rotulo={T.t('campo.jogador')}>
          <input value={f.jogador} onChange={(e) => alterar({ jogador: e.target.value })} maxLength={60} />
        </Campo>
      </div>
      <div className="nivel-escolha">
        <span className="campo-rotulo">{T.t('campo.nivel')}</span>
        <div className="passo-nivel">
          <button className="botao redondo" onClick={() => alterar({ nivel: Math.max(1, f.nivel - 1) })} aria-label="−">−</button>
          <output aria-live="polite">{f.nivel}</output>
          <button className="botao redondo" onClick={() => alterar({ nivel: Math.min(20, f.nivel + 1) })} aria-label="+">+</button>
        </div>
        <p className="campo-dica">{T.t('comeco.nivelDica')}</p>
      </div>
      <div className="explica">
        <h3>{T.t('comeco.comoT')}</h3>
        <ol className="lista-passos">
          {['raca', 'classe', 'atributos', 'antecedente', 'pericias', 'equipamento', 'magias'].map((p) => (
            <li key={p}><b>{T.t('passo.' + p)}</b> — {T.t('comeco.oque.' + p)}</li>
          ))}
        </ol>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- 2. raça
export function PassoRaca({ f, alterar }) {
  const T = useT()
  const r = raca(f.raca), sr = subraca(r, f.subraca)
  const esc = f.racaEsc
  const mudarEsc = (p) => alterar({ racaEsc: { ...esc, ...p } })
  const escolherRaca = (id) => {
    if (id === f.raca) return
    const nova = raca(id)
    alterar({ raca: id, subraca: nova.sub.length === 1 ? nova.sub[0].id : '', racaEsc: { bonus: [], pericias: [], idiomas: [], truque: '', ancestral: '', ferramenta: '' } })
  }
  const traits = [...(r?.traits || []), ...(sr?.traits || [])].filter((t) => !SRD.traits[t]?.parent)
  const pc = r?.traits.map((t) => SRD.traits[t]?.profChoose).find(Boolean)
  const idi = (r?.langChoose || 0) + (sr?.traits.includes('extra-language') ? 1 : 0)
  const conhecidos = new Set(r?.langs || [])

  return (
    <div className="passo-conteudo">
      <Dica>{T.t('raca.dica')}</Dica>
      <div className="cartoes">
        {RACAS.map((x) => (
          <button key={x.id} className={'cartao' + (f.raca === x.id ? ' sel' : '')} onClick={() => escolherRaca(x.id)} aria-pressed={f.raca === x.id}>
            <span className="cartao-nome">{T.nome('races', x.id)}</span>
            <span className="cartao-texto">{T.resumo('races', x.id)}</span>
            <span className="cartao-pe">
              <span className="etiqueta">{bonusTexto(T, x.bonus)}{x.bonusChoose ? ' · ' + T.t('raca.maisDois') : ''}</span>
              <span className="etiqueta fraca">{T.dist(x.speed)}</span>
            </span>
          </button>
        ))}
      </div>

      {r && (
        <div className="detalhe">
          <h2>{T.nome('races', r.id)}</h2>
          {r.sub.length > 0 && (
            <div className="bloco">
              <h3>{T.t('raca.subraca')}</h3>
              <div className="cartoes pequenos">
                {r.sub.map((s) => (
                  <button key={s.id} className={'cartao' + (f.subraca === s.id ? ' sel' : '')} onClick={() => alterar({ subraca: s.id })} aria-pressed={f.subraca === s.id}>
                    <span className="cartao-nome">{T.nome('subraces', s.id)}</span>
                    <span className="cartao-texto">{T.resumo('subraces', s.id)}</span>
                  </button>
                ))}
              </div>
              <p className="campo-dica">{T.t('raca.subDica')}</p>
            </div>
          )}

          <div className="bloco">
            <h3>{T.t('raca.ganha')}</h3>
            <ul className="fatos">
              <li><b>{T.t('ficha.atributos')}:</b> {bonusTexto(T, { ...r.bonus, ...Object.fromEntries(Object.entries(sr?.bonus || {}).map(([k, v]) => [k, (r.bonus[k] || 0) + v])) })}{r.bonusChoose ? ' + ' + T.t('raca.doisMais1') : ''}</li>
              <li><b>{T.t('ficha.deslocamento')}:</b> {T.dist(r.speed)}</li>
              <li><b>{T.t('raca.tamanho')}:</b> {T.t('tam.' + r.size)}</li>
              <li><b>{T.t('ficha.idiomas')}:</b> {r.langs.map((l) => T.nome('languages', l)).join(', ')}{idi ? ' + ' + T.t('raca.idiomaEscolha', { n: idi }) : ''}</li>
            </ul>
            <div className="regras">{traits.map((t) => <Regra key={t} sec="traits" id={t} />)}</div>
          </div>

          {r.bonusChoose && (
            <div className="bloco escolha">
              <h3>{T.t('raca.escolhaBonus')} <Contador atual={esc.bonus.length} total={r.bonusChoose.n} /></h3>
              <Chips opcoes={r.bonusChoose.from.map((id) => ({ id }))} escolhidos={esc.bonus} max={r.bonusChoose.n} mudar={(v) => mudarEsc({ bonus: v })} rotulo={(o) => '+1 ' + T.nome('abilities', o.id)} />
            </div>
          )}
          {pc && (
            <div className="bloco escolha">
              <h3>{T.t('raca.escolhaPericias')} <Contador atual={esc.pericias.length} total={pc.n} /></h3>
              <Chips opcoes={pc.from.map((id) => ({ id }))} escolhidos={esc.pericias} max={pc.n} mudar={(v) => mudarEsc({ pericias: v })} rotulo={(o) => T.nome('skills', o.id.replace('skill-', ''))} />
            </div>
          )}
          {idi > 0 && (
            <div className="bloco escolha">
              <h3>{T.t('raca.escolhaIdioma')} <Contador atual={esc.idiomas.length} total={idi} /></h3>
              <Chips opcoes={IDIOMAS.filter((l) => !conhecidos.has(l.id)).map((l) => ({ id: l.id }))} escolhidos={esc.idiomas} max={idi} mudar={(v) => mudarEsc({ idiomas: v })} rotulo={(o) => T.nome('languages', o.id)} />
            </div>
          )}
          {sr?.id === 'high-elf' && (
            <div className="bloco escolha">
              <h3>{T.t('raca.escolhaTruque')}</h3>
              <Chips opcoes={SRD.traits['high-elf-cantrip'].spells.map((id) => ({ id }))} escolhidos={esc.truque ? [esc.truque] : []} max={1} mudar={(v) => mudarEsc({ truque: v[0] || '' })} rotulo={(o) => T.nome('spells', o.id)} dica={(id) => T.resumo('spells', id)} />
              {esc.truque && <p className="campo-dica">{T.resumo('spells', esc.truque)}</p>}
            </div>
          )}
          {r.id === 'dragonborn' && (
            <div className="bloco escolha">
              <h3>{T.t('raca.escolhaAncestral')}</h3>
              <Chips opcoes={SRD.traits['draconic-ancestry'].options.map((id) => ({ id }))} escolhidos={esc.ancestral ? [esc.ancestral] : []} max={1} mudar={(v) => mudarEsc({ ancestral: v[0] || '' })} rotulo={(o) => T.nome('traits', o.id).replace(/^[^:]*:\s*/, '')} dica={(id) => T.resumo('traits', id)} />
              {esc.ancestral && <p className="campo-dica">{T.resumo('traits', esc.ancestral)}</p>}
            </div>
          )}
          {r.id === 'dwarf' && (
            <div className="bloco escolha">
              <h3>{T.t('raca.escolhaFerramenta')}</h3>
              <Chips opcoes={SRD.traits['tool-proficiency'].profChoose.from.map((id) => ({ id }))} escolhidos={esc.ferramenta ? [esc.ferramenta] : []} max={1} mudar={(v) => mudarEsc({ ferramenta: v[0] || '' })} rotulo={(o) => T.nome('tools', o.id)} />
            </div>
          )}
        </div>
      )}
      <p className="nota-srd">{T.t('raca.outras')}</p>
    </div>
  )
}

// ---------------------------------------------------------------- 3. classe
const DIFICULDADE = { barbarian: 1, fighter: 1, rogue: 1, ranger: 2, paladin: 2, monk: 2, warlock: 2, cleric: 2, sorcerer: 2, bard: 3, druid: 3, wizard: 3 }

export function PassoClasse({ f, alterar }) {
  const T = useT()
  const c = classe(f.classe)
  const escolher = (id) => {
    if (id === f.classe) return
    const nova = classe(id)
    alterar({
      classe: id, subclasse: nova.subLvl <= f.nivel ? nova.subclasses[0]?.id || '' : '',
      classeEsc: { pericias: [], ferramentas: [], opcoes: {}, especialista: [], livres: {} },
      magias: { truques: [], conhecidas: [], grimorio: [], preparadas: [] }, asi: {},
    })
  }
  const feats = c ? caracteristicasAte(c.id, f.subclasse, f.nivel) : []

  return (
    <div className="passo-conteudo">
      <Dica>{T.t('classe.dica')}</Dica>
      <div className="cartoes">
        {CLASSES.map((x) => (
          <button key={x.id} className={'cartao classe-' + x.id + (f.classe === x.id ? ' sel' : '')} onClick={() => escolher(x.id)} aria-pressed={f.classe === x.id}>
            <span className="cartao-nome">{T.nome('classes', x.id)}</span>
            <span className="cartao-texto">{T.resumo('classes', x.id)}</span>
            <span className="cartao-pe">
              <span className={'etiqueta dif-' + DIFICULDADE[x.id]}>{T.t('dif.' + DIFICULDADE[x.id])}</span>
              <span className="etiqueta fraca">d{x.hd} · {PRINCIPAL[x.id].map((a) => T.abrev(a)).join('/')}</span>
            </span>
          </button>
        ))}
      </div>

      {c && (
        <div className="detalhe">
          <h2>{T.nome('classes', c.id)}</h2>
          <ul className="fatos">
            <li><b>{T.t('classe.dadoVida')}:</b> d{c.hd} · {T.t('classe.pvNivel1', { n: c.hd })}</li>
            <li><b>{T.t('classe.principal')}:</b> {PRINCIPAL[c.id].map((a) => T.nome('abilities', a)).join(', ')}</li>
            <li><b>{T.t('ficha.salvaguardas')}:</b> {c.saves.map((a) => T.nome('abilities', a)).join(', ')}</li>
            <li><b>{T.t('classe.armaduras')}:</b> {c.profs.filter((p) => p.type === 'Armor').map((p) => nomeProf(T, p.id)).join(', ') || T.t('classe.nenhuma')}</li>
            <li><b>{T.t('classe.armas')}:</b> {c.profs.filter((p) => p.type === 'Weapons').map((p) => nomeProf(T, p.id)).join(', ')}</li>
            {c.spellAb && <li><b>{T.t('classe.magia')}:</b> {T.t('classe.magiaCom', { ab: T.nome('abilities', c.spellAb) })}</li>}
          </ul>

          {f.nivel >= c.subLvl ? (
            <div className="bloco escolha">
              <h3>{T.t('classe.subclasse')}</h3>
              <div className="cartoes pequenos">
                {c.subclasses.map((s) => (
                  <button key={s.id} className={'cartao' + (f.subclasse === s.id ? ' sel' : '')} onClick={() => alterar({ subclasse: s.id })} aria-pressed={f.subclasse === s.id}>
                    <span className="cartao-nome">{T.nome('subclasses', s.id)}</span>
                  </button>
                ))}
                <div className="cartao vazio">{T.t('classe.outrasSub')}</div>
              </div>
            </div>
          ) : <p className="campo-dica">{T.t('classe.subDepois', { n: c.subLvl })}</p>}

          <OpcoesClasse f={f} alterar={alterar} />

          <div className="bloco">
            <h3>{T.t('classe.caracteristicas', { n: f.nivel })}</h3>
            <div className="regras">
              {feats.map((x) => <Regra key={x.id} sec="features" id={x.id} nivel={x.lvl} />)}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function OpcoesClasse({ f, alterar }) {
  const T = useT()
  const ops = opcoesDeClasse(f)
  if (!ops.length) return null
  const esc = f.classeEsc
  const set = (fid, v) => alterar({ classeEsc: { ...esc, opcoes: { ...esc.opcoes, [fid]: v } } })
  const setLivre = (fid, v) => alterar({ classeEsc: { ...esc, livres: { ...esc.livres, [fid]: v } } })
  // estilos de luta já escolhidos em outro lugar ficam bloqueados
  const todos = Object.entries(esc.opcoes)
  return (
    <div className="bloco escolha">
      <h3>{T.t('classe.escolhas')}</h3>
      {ops.map((o) => {
        const sel = esc.opcoes[o.fid] || []
        const bloq = {}
        for (const [k, v] of todos) if (k !== o.fid) for (const x of v) {
          const sufixo = x.replace(/^.*fighting-style-/, '')
          for (const op of o.opcoes || []) if (op.endsWith('fighting-style-' + sufixo) && /fighting-style/.test(x)) bloq[op] = T.t('classe.jaTem')
        }
        return (
          <div key={o.fid} className="opcao-classe">
            <h4>{T.nome('features', o.fid)} {!o.livre && <Contador atual={sel.length} total={o.n} />}</h4>
            {T.resumo('features', o.fid) && <p className="campo-dica">{T.resumo('features', o.fid)}</p>}
            {o.livre ? (
              <input value={esc.livres[o.fid] || ''} onChange={(e) => setLivre(o.fid, e.target.value)} placeholder={T.t('classe.livreEx.' + (o.fid.startsWith('favored') ? 'inimigo' : 'terreno'))} />
            ) : (
              <>
                <Chips opcoes={o.opcoes.map((id) => ({ id }))} escolhidos={sel} max={o.n} mudar={(v) => set(o.fid, v)} bloqueados={bloq}
                  rotulo={(x) => T.nome('features', x).replace(/^[^:]*:\s*/, '')} dica={(id) => T.resumo('features', id)} />
                {sel.map((x) => <p key={x} className="campo-dica escolhido"><b>{T.nome('features', x).replace(/^[^:]*:\s*/, '')}:</b> {T.resumo('features', x)}</p>)}
              </>
            )}
          </div>
        )
      })}
    </div>
  )
}

export { ATRIBUTOS, MAGIAS }
