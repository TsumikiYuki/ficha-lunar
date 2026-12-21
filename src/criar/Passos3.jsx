import { useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useT } from '../i18n.js'
import { SRD, ARMADURAS, ARMAS, MAGIAS, EQUIP_SUGERIDO, classe, proficienteArma, proficienteArmadura, sinal, listaDeMagias } from '../data/regras.js'
import { Dica, Chips, Campo, Contador, TextoSRD } from '../componentes/Comuns.jsx'
import Retrato, { limparCache } from '../componentes/Retrato.jsx'
import { prepararFundo, salvarFundo, apagarFundo } from '../ficha/fundos.js'
import { TEMAS, FONTES } from '../ficha/temas.js'

// ---------------------------------------------------------------- 7. equipamento
const ITENS_RAPIDOS = ['mochila', 'saco', 'racoes', 'corda', 'tochas', 'odre', 'pederneira', 'roupas', 'kitCura', 'simbolo', 'foco', 'livro']

export function PassoEquipamento({ f, alterar, calc }) {
  const T = useT()
  const sug = EQUIP_SUGERIDO[f.classe]
  const usarSugestao = () => alterar({ armadura: sug.armadura, escudo: !!sug.escudo, armas: sug.armas.map((id) => ({ id, chave: id + Math.random().toString(36).slice(2, 6) })) })
  const temArma = (id) => f.armas.some((a) => (a.id || a) === id)
  const alternarArma = (id) => alterar({ armas: temArma(id) ? f.armas.filter((a) => (a.id || a) !== id) : [...f.armas, { id, chave: id + Math.random().toString(36).slice(2, 6) }] })
  const grupos = [['simple', 'melee'], ['simple', 'ranged'], ['martial', 'melee'], ['martial', 'ranged']]
  const inv = f.inventario
  const setInv = (v) => alterar({ inventario: v })
  const addItem = (nome) => setInv([...inv, { nome, qtd: 1 }])

  return (
    <div className="passo-conteudo">
      <Dica>{T.t('eq.dica')}</Dica>
      {sug && <div className="faixa"><p>{T.t('eq.sugestaoTexto')}</p><button className="botao pequeno" onClick={usarSugestao}>✦ {T.t('eq.usarSugestao')}</button></div>}

      <div className="bloco">
        <h3>{T.t('eq.armadura')} <span className="etiqueta">{T.t('ficha.ca')} {calc.ca}</span></h3>
        <div className="cartoes armaduras">
          <button className={'cartao' + (!f.armadura ? ' sel' : '')} onClick={() => alterar({ armadura: '' })}>
            <span className="cartao-nome">{T.t('eq.semArmadura')}</span>
            <span className="cartao-texto">{T.t('eq.semArmaduraTexto.' + (calc.caFormula === 'base' || calc.caFormula === 'armadura' ? 'base' : calc.caFormula))}</span>
          </button>
          {ARMADURAS.map((a) => {
            const pr = proficienteArmadura(f, a, calc.profs)
            return (
              <button key={a.id} className={'cartao' + (f.armadura === a.id ? ' sel' : '') + (pr ? '' : ' sem-prof')} onClick={() => alterar({ armadura: a.id })}>
                <span className="cartao-nome">{T.nome('armor', a.id)}</span>
                <span className="cartao-texto">{T.t('eq.cat.' + a.cat)} · CA {a.base}{a.dex ? (a.max ? ' + ' + T.abrev('dex') + ' (máx. ' + a.max + ')' : ' + ' + T.abrev('dex')) : ''}</span>
                <span className="cartao-pe">
                  {!pr && <span className="etiqueta alerta">{T.t('eq.semProf')}</span>}
                  {a.str > 0 && <span className="etiqueta fraca">{T.abrev('str')} {a.str}</span>}
                  {a.stealth && <span className="etiqueta fraca">{T.t('eq.furtDesv')}</span>}
                </span>
              </button>
            )
          })}
        </div>
        <label className="interruptor">
          <input type="checkbox" checked={!!f.escudo} onChange={(e) => alterar({ escudo: e.target.checked })} />
          <span>{T.nome('armor', 'shield')} (+2 {T.t('ficha.ca')}){!calc.profs.has('shields') && <em> · {T.t('eq.semProf')}</em>}</span>
        </label>
        {calc.semProfArmadura && <p className="aviso-texto">{T.t('eq.avisoSemProf')}</p>}
      </div>

      <div className="bloco">
        <h3>{T.t('eq.armas')}</h3>
        {grupos.map(([cat, alc]) => (
          <div key={cat + alc} className="grupo-armas">
            <h4>{T.t('eq.grupo.' + cat + '.' + alc)}</h4>
            <div className="chips">
              {ARMAS.filter((a) => a.cat === cat && a.range === alc).map((a) => {
                const pr = proficienteArma(f, a, calc.profs) || (f.classe === 'monk' && a.id === 'shortsword')
                return (
                  <button key={a.id} className={'chip' + (temArma(a.id) ? ' sel' : '') + (pr ? '' : ' sem-prof')} onClick={() => alternarArma(a.id)} aria-pressed={temArma(a.id)}
                    title={a.props.map((p) => T.nome('props', p)).join(', ')}>
                    {temArma(a.id) ? '✓ ' : ''}{T.nome('weapons', a.id)} <small>{a.dmg || '—'}{!pr ? ' · ' + T.t('eq.semProfCurto') : ''}</small>
                  </button>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="bloco">
        <h3>{T.t('eq.mochila')}</h3>
        <div className="chips">
          {ITENS_RAPIDOS.map((k) => <button key={k} className="chip" onClick={() => addItem(T.t('item.' + k))}>+ {T.t('item.' + k)}</button>)}
        </div>
        <ListaInventario itens={inv} mudar={setInv} />
        <div className="moedas">
          {['pc', 'pp', 'pe', 'po', 'pl'].map((m) => (
            <Campo key={m} rotulo={T.t('moeda.' + m)}>
              <input type="number" min={0} value={f.moedas[m] || 0} onChange={(e) => alterar({ moedas: { ...f.moedas, [m]: Math.max(0, Number(e.target.value) || 0) } })} />
            </Campo>
          ))}
        </div>
      </div>
    </div>
  )
}

export function ListaInventario({ itens, mudar }) {
  const T = useT()
  const [novo, setNovo] = useState('')
  const add = () => { if (novo.trim()) { mudar([...itens, { nome: novo.trim(), qtd: 1 }]); setNovo('') } }
  return (
    <div className="inventario">
      {itens.map((it, i) => (
        <div key={i} className="inv-linha">
          <input className="inv-qtd" type="number" min={0} value={it.qtd} onChange={(e) => mudar(itens.map((x, j) => (j === i ? { ...x, qtd: Number(e.target.value) || 0 } : x)))} aria-label={T.t('eq.qtd')} />
          <input className="inv-nome" value={it.nome} onChange={(e) => mudar(itens.map((x, j) => (j === i ? { ...x, nome: e.target.value } : x)))} aria-label={T.t('eq.item')} />
          <button className="botao-x" onClick={() => mudar(itens.filter((_, j) => j !== i))} aria-label={T.t('c.remover')}>×</button>
        </div>
      ))}
      <div className="inv-linha nova">
        <input value={novo} onChange={(e) => setNovo(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} placeholder={T.t('eq.novoItem')} />
        <button className="botao pequeno" onClick={add}>+ {T.t('c.adicionar')}</button>
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- 8. magias
export function PassoMagias({ f, alterar, calc }) {
  const T = useT()
  const cj = calc.conj
  const m = f.magias
  const set = (p) => alterar({ magias: { ...m, ...p } })
  const c = classe(f.classe)
  const sempre = cj?.sempre || []
  const [outras, setOutras] = useState(false)

  return (
    <div className="passo-conteudo">
      <Dica>{T.t('mag.dica')}</Dica>
      {cj && (
        <div className="numeros-magia">
          <div><small>{T.t('mag.atributo')}</small><b>{T.nome('abilities', cj.ab)}</b></div>
          <div><small>{T.t('mag.cd')}</small><b>{cj.cd}</b></div>
          <div><small>{T.t('mag.ataque')}</small><b>{sinal(cj.atk)}</b></div>
          <div className="espacos-resumo"><small>{cj.pacto ? T.t('mag.espacosPacto') : T.t('mag.espacos')}</small>
            <b>{cj.slots.map((q, i) => (q ? <span key={i}>{q}× {i + 1}º</span> : null))}{!cj.slots.some(Boolean) && '—'}</b>
          </div>
        </div>
      )}
      {cj && <p className="campo-dica">{T.t('mag.tipo.' + (cj.grimorio != null ? 'mago' : cj.preparadas != null ? 'prepara' : 'conhece'), { c: T.nome('classes', c.id) })}</p>}

      {calc.magiasRaca.length > 0 && (
        <div className="bloco">
          <h3>{T.t('mag.daRaca')}</h3>
          {calc.magiasRaca.map((x) => <p key={x.id} className="campo-dica"><b>{T.nome('spells', x.id)}</b>{x.nota ? ' (' + x.nota + ')' : ''} — {T.resumo('spells', x.id)}</p>)}
        </div>
      )}
      {sempre.length > 0 && (
        <div className="bloco">
          <h3>{T.t('mag.sempre')}</h3>
          <p className="campo-dica">{sempre.map((id) => T.nome('spells', id)).join(', ')}</p>
        </div>
      )}

      {cj && (
        <>
          <label className="interruptor"><input type="checkbox" checked={outras} onChange={(e) => setOutras(e.target.checked)} /><span>{T.t('mag.outrasClasses')}</span></label>
          {cj.truques > 0 && (
            <SeletorMagias titulo={T.t('mag.truques')} total={cj.truques} escolhidas={m.truques} mudar={(v) => set({ truques: v })} niveis={[0]} classe={outras ? null : c.id} />
          )}
          {cj.conhecidas != null && cj.max > 0 && (
            <SeletorMagias titulo={T.t('mag.conhecidas')} total={cj.conhecidas} escolhidas={m.conhecidas} mudar={(v) => set({ conhecidas: v })} niveis={range(1, cj.max)} classe={outras ? null : c.id} />
          )}
          {cj.grimorio != null && (
            <SeletorMagias titulo={T.t('mag.grimorio')} total={cj.grimorio} escolhidas={m.grimorio} mudar={(v) => set({ grimorio: v, preparadas: m.preparadas.filter((x) => v.includes(x)) })} niveis={range(1, cj.max)} classe={outras ? null : c.id} />
          )}
          {cj.preparadas != null && cj.max > 0 && (
            <SeletorMagias titulo={T.t('mag.preparadas')} total={cj.preparadas} escolhidas={m.preparadas} mudar={(v) => set({ preparadas: v })} niveis={range(1, cj.max)}
              classe={outras ? null : c.id} limitar={cj.grimorio != null ? m.grimorio : null} excluir={sempre} dicaTotal={T.t('mag.preparadasDica')} />
          )}
          {cj.max === 0 && <p className="campo-dica">{T.t('mag.semEspacosAinda')}</p>}
        </>
      )}
    </div>
  )
}
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i)

export function SeletorMagias({ titulo, total, escolhidas, mudar, niveis, classe: cid, limitar, excluir = [], dicaTotal }) {
  const T = useT()
  const [nivel, setNivel] = useState(niveis[0])
  const [busca, setBusca] = useState('')
  const [aberta, setAberta] = useState(null)
  const nv = niveis.includes(nivel) ? nivel : niveis[0]
  const lista = useMemo(() => {
    const base = cid ? listaDeMagias(cid) : MAGIAS
    const q = busca.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    return base.filter((x) => (q ? niveis.includes(x.lvl) : x.lvl === nv) && (!limitar || limitar.includes(x.id)) && !excluir.includes(x.id))
      .filter((x) => !q || (T.nome('spells', x.id) + ' ' + x.id).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(q))
      .sort((a, b) => a.lvl - b.lvl || T.nome('spells', a.id).localeCompare(T.nome('spells', b.id)))
  }, [cid, busca, nv, niveis, limitar, excluir, T])
  const alternar = (id) => {
    if (escolhidas.includes(id)) mudar(escolhidas.filter((x) => x !== id))
    else if (escolhidas.length < total) mudar([...escolhidas, id])
  }
  return (
    <div className="bloco escolha seletor-magias">
      <h3>{titulo} <Contador atual={escolhidas.length} total={total} /></h3>
      {dicaTotal && <p className="campo-dica">{dicaTotal}</p>}
      {escolhidas.length > 0 && (
        <div className="chips escolhidas">
          {escolhidas.map((id) => <button key={id} className="chip sel" onClick={() => alternar(id)}>✓ {T.nome('spells', id)} <small>×</small></button>)}
        </div>
      )}
      <div className="filtros">
        {niveis.length > 1 && (
          <div className="abas mini">
            {niveis.map((n) => <button key={n} className={nv === n && !busca ? 'ativa' : ''} onClick={() => { setNivel(n); setBusca('') }}>{T.nivelMagia(n)}</button>)}
          </div>
        )}
        <input className="busca" type="search" value={busca} onChange={(e) => setBusca(e.target.value)} placeholder={T.t('mag.buscar')} />
      </div>
      {limitar && !limitar.length && <p className="campo-dica">{T.t('mag.grimorioVazio')}</p>}
      <div className="lista-magias">
        {lista.map((x) => {
          const sel = escolhidas.includes(x.id)
          return (
            <div key={x.id} className={'magia' + (sel ? ' sel' : '')}>
              <button className="magia-topo" onClick={() => alternar(x.id)} disabled={!sel && escolhidas.length >= total} aria-pressed={sel}>
                <span className="magia-check">{sel ? '✓' : '+'}</span>
                <span className="magia-nome">{T.nome('spells', x.id)}</span>
                <span className="magia-tags">
                  {busca && <span className="etiqueta fraca">{T.nivelMagia(x.lvl)}</span>}
                  <span className="etiqueta fraca">{T.nome('schools', x.school)}</span>
                  {x.conc && <span className="etiqueta" title={T.t('mag.concentracao')}>C</span>}
                  {x.rit && <span className="etiqueta" title={T.t('mag.ritual')}>R</span>}
                </span>
              </button>
              <p className="magia-resumo">{T.resumo('spells', x.id) || ''}</p>
              <p className="magia-info">{T.tempo(x.time)} · {T.distTexto(x.range)} · {x.comp.join(', ')} · {T.tempo(x.dur)}</p>
              <button className="link pequeno" onClick={() => setAberta(aberta === x.id ? null : x.id)}>{aberta === x.id ? '▾ ' : '▸ '}{T.t('c.textoCompleto')}</button>
              {aberta === x.id && <TextoSRD sec="spells" id={x.id} abertoInicial />}
            </div>
          )
        })}
        {!lista.length && <p className="campo-dica">{T.t('mag.nada')}</p>}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------- 9. detalhes e visual
export function PassoDetalhes({ f, alterar }) {
  const T = useT()
  const foto = useRef(null)
  const fundo = useRef(null)
  const [erro, setErro] = useState('')
  const subir = async (e, tipo) => {
    const a = e.target.files?.[0]
    e.target.value = ''
    if (!a) return
    try {
      const url = await prepararFundo(a, tipo === 'foto' ? 700 : 1400)
      await salvarFundo(f.id + ':' + tipo, url)
      limparCache(f.id + ':' + tipo)
      alterar({ visual: { ...f.visual, [tipo + 'V']: Date.now(), ['tem' + tipo]: true } })
      setErro('')
    } catch (x) { setErro(x.message === 'gif-grande' ? T.t('erro.gifGrande') : T.t('erro.imagem')) }
  }
  const tirar = async (tipo) => {
    await apagarFundo(f.id + ':' + tipo).catch(() => {})
    limparCache(f.id + ':' + tipo)
    alterar({ visual: { ...f.visual, [tipo + 'V']: Date.now(), ['tem' + tipo]: false } })
  }
  const setV = (p) => alterar({ visual: { ...f.visual, ...p } })
  const ap = f.aparencia, pe = f.perso
  const ex = f.extras

  return (
    <div className="passo-conteudo">
      <Dica>{T.t('det.dica')}</Dica>

      <div className="bloco visual">
        <h3>{T.t('det.visual')}</h3>
        <div className="visual-grade">
          <div className="visual-foto">
            <Retrato ficha={f} tamanho={120} />
            <button className="botao pequeno" onClick={() => foto.current?.click()}>{T.t('det.foto')}</button>
            {f.visual.temfoto && <button className="link pequeno" onClick={() => tirar('foto')}>{T.t('det.tirarFoto')}</button>}
            <input ref={foto} type="file" accept="image/*" hidden onChange={(e) => subir(e, 'foto')} />
          </div>
          <div>
            <span className="campo-rotulo">{T.t('det.cor')}</span>
            <div className="temas">
              {TEMAS.map((t) => (
                <button key={t.id} className={'tema-bolinha' + (f.visual.cor === t.id ? ' sel' : '')} style={{ background: t.amostra }} onClick={() => setV({ cor: t.id })} title={T.t('tema.' + t.id)} aria-label={T.t('tema.' + t.id)} aria-pressed={f.visual.cor === t.id} />
              ))}
            </div>
            <span className="campo-rotulo">{T.t('det.fonte')}</span>
            <div className="chips">
              {FONTES.map((x) => <button key={x.id} className={'chip' + (f.visual.fonte === x.id ? ' sel' : '')} style={{ fontFamily: x.css }} onClick={() => setV({ fonte: x.id })}>{f.nome || 'Aelith'}</button>)}
            </div>
            <span className="campo-rotulo">{T.t('det.fundo')}</span>
            <div className="linha-botoes">
              <button className="botao pequeno" onClick={() => fundo.current?.click()}>{T.t('det.subirFundo')}</button>
              {f.visual.temfundo && <button className="link pequeno" onClick={() => tirar('fundo')}>{T.t('det.tirarFundo')}</button>}
              <input ref={fundo} type="file" accept="image/*" hidden onChange={(e) => subir(e, 'fundo')} />
            </div>
            {f.visual.temfundo && (
              <label className="campo">
                <span className="campo-rotulo">{T.t('det.escurecer', { n: f.visual.escurecer })}</span>
                <input type="range" min={0} max={90} value={f.visual.escurecer} onChange={(e) => setV({ escurecer: Number(e.target.value) })} />
              </label>
            )}
            {erro && <p className="aviso-texto">{erro}</p>}
          </div>
        </div>
      </div>

      <div className="bloco">
        <h3>{T.t('det.aparencia')}</h3>
        <div className="grade-3">
          {Object.keys(ap).map((k) => (
            <Campo key={k} rotulo={T.t('ap.' + k)}><input value={ap[k]} onChange={(e) => alterar({ aparencia: { ...ap, [k]: e.target.value } })} /></Campo>
          ))}
        </div>
      </div>
      <div className="bloco">
        <h3>{T.t('det.personalidade')}</h3>
        <div className="grade-2">
          {Object.keys(pe).map((k) => (
            <Campo key={k} rotulo={T.t('pe.' + k)} dica={T.t('pe.' + k + '.ex')}><textarea rows={2} value={pe[k]} onChange={(e) => alterar({ perso: { ...pe, [k]: e.target.value } })} /></Campo>
          ))}
        </div>
        <Campo rotulo={T.t('det.historia')}><textarea rows={5} value={f.historia} onChange={(e) => alterar({ historia: e.target.value })} placeholder={T.t('det.historiaEx')} /></Campo>
        <Campo rotulo={T.t('det.aliados')}><textarea rows={2} value={f.aliados} onChange={(e) => alterar({ aliados: e.target.value })} /></Campo>
      </div>

      <div className="bloco">
        <h3>{T.t('det.extras')}</h3>
        <p className="campo-dica">{T.t('det.extrasDica')}</p>
        <ListaLivre titulo={T.t('det.extraCarac')} itens={ex.caracteristicas} mudar={(v) => alterar({ extras: { ...ex, caracteristicas: v } })} />
        <ListaLivre titulo={T.t('det.extraMagias')} itens={ex.magias} comNivel mudar={(v) => alterar({ extras: { ...ex, magias: v } })} />
        <div className="grade-2">
          <Campo rotulo={T.t('det.extraProfs')}><input value={ex.profs} onChange={(e) => alterar({ extras: { ...ex, profs: e.target.value } })} /></Campo>
          <Campo rotulo={T.t('det.extraIdiomas')}><input value={ex.idiomas} onChange={(e) => alterar({ extras: { ...ex, idiomas: e.target.value } })} /></Campo>
        </div>
      </div>
    </div>
  )
}

export function ListaLivre({ titulo, itens, mudar, comNivel }) {
  const T = useT()
  const add = () => mudar([...itens, { nome: '', desc: '', nivel: comNivel ? 1 : undefined }])
  return (
    <div className="lista-livre">
      <h4>{titulo}</h4>
      {itens.map((it, i) => (
        <div key={i} className="ll-item">
          <div className="ll-linha">
            <input value={it.nome} onChange={(e) => mudar(itens.map((x, j) => (j === i ? { ...x, nome: e.target.value } : x)))} placeholder={T.t('campo.nome')} />
            {comNivel && (
              <select value={it.nivel} onChange={(e) => mudar(itens.map((x, j) => (j === i ? { ...x, nivel: Number(e.target.value) } : x)))}>
                {range(0, 9).map((n) => <option key={n} value={n}>{T.nivelMagia(n)}</option>)}
              </select>
            )}
            <button className="botao-x" onClick={() => mudar(itens.filter((_, j) => j !== i))} aria-label={T.t('c.remover')}>×</button>
          </div>
          <textarea rows={2} value={it.desc} onChange={(e) => mudar(itens.map((x, j) => (j === i ? { ...x, desc: e.target.value } : x)))} placeholder={T.t('campo.efeito')} />
        </div>
      ))}
      <button className="botao pequeno fantasma" onClick={add}>+ {T.t('c.adicionar')}</button>
    </div>
  )
}

// ---------------------------------------------------------------- 10. pronto
export function PassoPronto({ f, calc, pend, irPara, passos }) {
  const T = useT()
  const ir = useNavigate()
  const faltas = passos.map(([id]) => [id, (pend[id] || [])]).filter(([, v]) => v.length)
  return (
    <div className="passo-conteudo pronto">
      <div className="pronto-cartao">
        <Retrato ficha={f} tamanho={110} />
        <div>
          <h2>{f.nome || T.t('ficha.semNome')}</h2>
          <p>{[T.nomeRaca(f), f.classe && T.nome('classes', f.classe) + ' ' + f.nivel].filter(Boolean).join(' · ')}</p>
          <div className="pronto-numeros">
            <span><small>{T.t('ficha.ca')}</small><b>{calc.ca}</b></span>
            <span><small>{T.t('ficha.pv')}</small><b>{calc.pvMax}</b></span>
            <span><small>{T.t('ficha.iniciativa')}</small><b>{sinal(calc.iniciativa)}</b></span>
            <span><small>{T.t('ficha.deslocamento')}</small><b>{T.dist(calc.deslocamento)}</b></span>
          </div>
        </div>
      </div>
      {faltas.length ? (
        <div className="pendencias">
          <strong>{T.t('pronto.falta')}</strong>
          <ul>
            {faltas.map(([id, v]) => v.map((p, i) => (
              <li key={id + i} className={p.aviso ? 'aviso' : ''}>
                <button className="link" onClick={() => irPara(id)}>{T.t('passo.' + id)}</button>: {T.t(p.chave, { ...p.vars, fid: p.vars?.fid ? T.nome('features', p.vars.fid) : '' })}
              </li>
            )))}
          </ul>
        </div>
      ) : <p className="tudo-certo">✦ {T.t('pronto.tudoCerto')}</p>}
      <button className="botao grande" onClick={() => ir('/ficha')}>✦ {T.t('c.verFicha')}</button>
      <p className="campo-dica">{T.t('pronto.dica')}</p>
    </div>
  )
}
