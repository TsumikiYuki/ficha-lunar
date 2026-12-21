import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useT } from '../i18n.js'
import { SRD, classe, niveisASI, regraMagia, sinal } from '../data/regras.js'
import { calcular } from './modelo.js'
import { Regra } from '../componentes/Comuns.jsx'

export default function SubirNivel({ f, calc, alterar, fechar }) {
  const T = useT()
  const ir = useNavigate()
  const c = classe(f.classe)
  const novo = f.nivel + 1
  const [modo, setModo] = useState('media')
  const [rolado, setRolado] = useState(null)
  const media = c.hd / 2 + 1
  const dado = modo === 'media' ? media : rolado
  const ganho = dado == null ? null : Math.max(1, dado + calc.mods.con) + (f.subraca === 'hill-dwarf' ? 1 : 0) + (f.subclasse === 'draconic' ? 1 : 0)
  const feats = [
    ...c.levels[novo - 1].f.filter((x) => !SRD.features[x]?.parent),
    ...(c.subclasses.find((s) => s.id === f.subclasse)?.levels[novo] || []),
  ]
  const asi = niveisASI(c.id).includes(novo)
  const precisaSub = novo === c.subLvl && !f.subclasse
  const futuro = { ...f, nivel: novo }
  const calcNovo = calcular(futuro)
  const regA = calc.conj ? regraMagia(f, calc.mods[c.spellAb]) : null
  const regB = calcNovo.conj ? regraMagia(futuro, calcNovo.mods[c.spellAb]) : null
  const difMagia = regB && regA ? {
    truques: regB.truques - regA.truques,
    conhecidas: (regB.conhecidas ?? 0) - (regA.conhecidas ?? 0),
    grimorio: (regB.grimorio ?? 0) - (regA.grimorio ?? 0),
    max: regB.max > regA.max ? regB.max : 0,
  } : null

  const aplicar = (depois) => {
    if (ganho == null) return
    const pv = f.jogo.pv == null ? calc.pvMax : f.jogo.pv
    alterar({
      nivel: novo,
      pv: { modo: 'rolado', rolados: { ...Object.fromEntries(Array.from({ length: f.nivel - 1 }, (_, i) => [i + 2, f.pv.modo === 'rolado' && f.pv.rolados[i + 2] ? f.pv.rolados[i + 2] : media])), [novo]: dado } },
      jogo: { ...f.jogo, pv: pv + ganho },
      subclasse: precisaSub ? c.subclasses[0]?.id || '' : f.subclasse,
      passo: depois ? depois : f.passo,
    })
    fechar()
    if (depois != null) ir('/criar')
  }
  const passoDe = (id) => {
    const ordem = ['comeco', 'raca', 'classe', 'atributos', 'antecedente', 'pericias', 'equipamento', 'magias', 'detalhes', 'pronto']
    return ordem.indexOf(id)
  }

  return (
    <div className="modal-fundo" role="dialog" aria-modal="true" aria-labelledby="sn-titulo" onClick={(e) => e.target === e.currentTarget && fechar()}>
      <div className="modal">
        <button className="modal-x" onClick={fechar} aria-label={T.t('c.fechar')}>×</button>
        <p className="sobretitulo">{T.t('sn.sobre')}</p>
        <h2 id="sn-titulo">{T.t('ficha.nivel')} {f.nivel} → {novo}</h2>

        <div className="bloco">
          <h3>{T.t('sn.ganha')}</h3>
          {calcNovo.prof > calc.prof && <p className="destaque">{T.t('sn.prof', { n: calcNovo.prof })}</p>}
          <div className="regras">{feats.map((x) => <Regra key={x} sec="features" id={x} />)}</div>
          {!feats.length && <p className="campo-dica">{T.t('sn.nada')}</p>}
        </div>

        <div className="bloco">
          <h3>{T.t('sn.pv')}</h3>
          <div className="abas mini">
            <button className={modo === 'media' ? 'ativa' : ''} onClick={() => setModo('media')}>{T.t('sn.media', { n: media })}</button>
            <button className={modo === 'rolar' ? 'ativa' : ''} onClick={() => setModo('rolar')}>{T.t('sn.rolar', { d: c.hd })}</button>
          </div>
          {modo === 'rolar' && (
            <div className="linha-botoes">
              <button className="botao pequeno" onClick={() => setRolado(1 + Math.floor(Math.random() * c.hd))}>🎲 1d{c.hd}</button>
              <input type="number" min={1} max={c.hd} value={rolado ?? ''} onChange={(e) => setRolado(e.target.value === '' ? null : Math.max(1, Math.min(c.hd, Number(e.target.value))))} placeholder={T.t('sn.digite')} aria-label={T.t('sn.digite')} />
            </div>
          )}
          {ganho != null && <p className="destaque">{T.t('sn.ganhoPv', { d: dado, con: sinal(calc.mods.con), n: ganho, max: calc.pvMax + ganho })}</p>}
        </div>

        {(asi || precisaSub || difMagia) && (
          <div className="bloco">
            <h3>{T.t('sn.escolhas')}</h3>
            <ul className="fatos">
              {precisaSub && <li>{T.t('sn.subclasse')}</li>}
              {asi && <li>{T.t('sn.asi')}</li>}
              {difMagia?.truques > 0 && <li>{T.t('sn.truques', { n: difMagia.truques })}</li>}
              {difMagia?.conhecidas > 0 && <li>{T.t('sn.conhecidas', { n: difMagia.conhecidas })}</li>}
              {difMagia?.grimorio > 0 && <li>{T.t('sn.grimorio', { n: difMagia.grimorio })}</li>}
              {difMagia?.max > 0 && <li>{T.t('sn.novoCirculo', { n: difMagia.max })}</li>}
            </ul>
          </div>
        )}

        <div className="modal-acoes">
          <button className="botao fantasma" onClick={fechar}>{T.t('c.cancelar')}</button>
          {(asi || precisaSub || difMagia)
            ? <button className="botao" disabled={ganho == null} onClick={() => aplicar(passoDe(precisaSub ? 'classe' : asi ? 'atributos' : 'magias'))}>{T.t('sn.subirEEscolher')}</button>
            : null}
          <button className={'botao' + ((asi || precisaSub || difMagia) ? ' fantasma' : '')} disabled={ganho == null} onClick={() => aplicar(null)}>▲ {T.t('sn.subir', { n: novo })}</button>
        </div>
      </div>
    </div>
  )
}
