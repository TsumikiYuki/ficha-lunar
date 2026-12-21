import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useT } from '../i18n.js'
import { SRD, classe, niveisASI, sinal } from '../data/regras.js'
import { calcular } from './modelo.js'
import { autoPreencher } from '../criar/sugestoes.js'
import { EscolhaASI } from '../criar/Passos2.jsx'

// Subir de nível numa janela só: PV, incremento de atributo e magias novas já vêm sugeridos.
export default function SubirNivel({ f, calc, alterar, fechar }) {
  const T = useT()
  const c = classe(f.classe)
  const novo = f.nivel + 1
  const [futuro, setFuturo] = useState(() => autoPreencher({ ...f, nivel: novo }))
  const [modo, setModo] = useState('media')
  const [rolado, setRolado] = useState(null)
  const media = c.hd / 2 + 1
  const dado = modo === 'media' ? media : modo === 'max' ? c.hd : rolado
  const extra = (f.subraca === 'hill-dwarf' ? 1 : 0) + (futuro.subclasse === 'draconic' ? 1 : 0)
  const calcNovo = useMemo(() => calcular(futuro), [futuro])
  const ganho = dado == null ? null : Math.max(1, dado + calcNovo.mods.con) + extra + (calcNovo.mods.con - calc.mods.con) * f.nivel
  const feats = [
    ...c.levels[novo - 1].f.filter((x) => !SRD.features[x]?.parent && !/ability-score-improvement/.test(x)),
    ...(c.subclasses.find((s) => s.id === futuro.subclasse)?.levels[novo] || []),
  ]
  const asi = niveisASI(c.id).includes(novo)
  const novasMagias = ['truques', 'conhecidas', 'grimorio', 'preparadas'].flatMap((k) => futuro.magias[k].filter((x) => !f.magias[k].includes(x)))
  const novasOpcoes = Object.entries(futuro.classeEsc.opcoes).flatMap(([k, v]) => v.filter((x) => !(f.classeEsc.opcoes[k] || []).includes(x)))

  const aplicar = () => {
    if (ganho == null) return
    const pv = f.jogo.pv == null ? calc.pvMax : f.jogo.pv
    const rolados = {}
    for (let i = 2; i < novo; i++) rolados[i] = f.pv.modo === 'rolado' && f.pv.rolados[i] ? f.pv.rolados[i] : media
    rolados[novo] = dado
    alterar({ ...futuro, pv: { modo: 'rolado', rolados }, jogo: { ...f.jogo, pv: Math.min(pv + ganho, calcular({ ...futuro, pv: { modo: 'rolado', rolados } }).pvMax) } })
    fechar()
  }

  return (
    <div className="modal-fundo" role="dialog" aria-modal="true" aria-labelledby="sn-titulo" onClick={(e) => e.target === e.currentTarget && fechar()}>
      <div className="modal">
        <button className="modal-x" onClick={fechar} aria-label={T.t('c.fechar')}>×</button>
        <p className="sobretitulo">{T.t('sn.sobre')}</p>
        <h2 id="sn-titulo">{T.nome('classes', c.id)} {f.nivel} → {novo}</h2>

        <div className="bloco">
          <h3>{T.t('sn.pv')}</h3>
          <div className="abas mini">
            <button className={modo === 'max' ? 'ativa' : ''} onClick={() => setModo('max')}>{T.t('sn.max', { n: c.hd })}</button>
            <button className={modo === 'media' ? 'ativa' : ''} onClick={() => setModo('media')}>{T.t('sn.media', { n: media })}</button>
            <button className={modo === 'rolar' ? 'ativa' : ''} onClick={() => { setModo('rolar'); setRolado(1 + Math.floor(Math.random() * c.hd)) }}>🎲 {T.t('sn.rolar', { d: c.hd })}</button>
          </div>
          {modo === 'rolar' && (
            <div className="linha-botoes">
              <input type="number" min={1} max={c.hd} value={rolado ?? ''} onChange={(e) => setRolado(e.target.value === '' ? null : Math.max(1, Math.min(c.hd, Number(e.target.value))))} aria-label={T.t('sn.digite')} />
              <button className="link pequeno" onClick={() => setRolado(1 + Math.floor(Math.random() * c.hd))}>{T.t('r.rolarDeNovo')}</button>
            </div>
          )}
          {ganho != null && <p className="destaque">{T.t('sn.ganhoPv', { d: dado, con: sinal(calcNovo.mods.con), n: ganho, max: calc.pvMax + ganho })}</p>}
        </div>

        {asi && (
          <div className="bloco">
            <h3>{T.t('sn.asi')}</h3>
            <EscolhaASI n={novo} f={futuro} alterar={(p) => setFuturo((g) => ({ ...g, ...p }))} />
          </div>
        )}

        <div className="bloco">
          <h3>{T.t('sn.ganha')}</h3>
          {calcNovo.prof > calc.prof && <p className="destaque">{T.t('sn.prof', { n: calcNovo.prof })}</p>}
          <div className="chips">
            {feats.map((x) => <span key={x} className="chip mini" title={T.resumo('features', x) || ''}>{T.nome('features', x)}</span>)}
            {novasOpcoes.map((x) => <span key={x} className="chip mini" title={T.resumo('features', x) || ''}>✦ {T.nome('features', x)}</span>)}
          </div>
          {!feats.length && !novasOpcoes.length && <p className="campo-dica">{T.t('sn.nada')}</p>}
          {novasMagias.length > 0 && (
            <>
              <p className="campo-dica" style={{ marginTop: 8 }}>{T.t('sn.magiasNovas')}</p>
              <div className="chips">{novasMagias.map((x) => <span key={x} className="chip mini sel">{T.nome('spells', x)}</span>)}</div>
            </>
          )}
          {(novasMagias.length > 0 || novasOpcoes.length > 0) && <p className="campo-dica">{T.t('sn.trocarDepois')} <Link className="link" to="/editar" onClick={fechar}>{T.t('ficha.editar')}</Link></p>}
        </div>

        <div className="modal-acoes">
          <button className="botao fantasma" onClick={fechar}>{T.t('c.cancelar')}</button>
          <button className="botao" disabled={ganho == null} onClick={aplicar}>▲ {T.t('sn.subir', { n: novo })}</button>
        </div>
      </div>
    </div>
  )
}
