import { Link } from 'react-router-dom'
import { useT } from '../i18n.js'
import { ATRIBUTOS, sinal } from '../data/regras.js'
import Retrato from '../componentes/Retrato.jsx'

// Painel lateral do construtor: a ficha se formando enquanto a pessoa escolhe.
export default function Resumo({ f, calc, totalPend }) {
  const T = useT()
  return (
    <aside className="resumo" aria-label={T.t('c.resumo')}>
      <div className="resumo-topo">
        <Retrato ficha={f} tamanho={56} />
        <div>
          <strong>{f.nome || T.t('ficha.semNome')}</strong>
          <small>{[T.nomeRaca(f), f.classe && T.nome('classes', f.classe) + ' ' + f.nivel].filter(Boolean).join(' · ') || T.t('c.escolhaAinda')}</small>
        </div>
      </div>
      <div className="resumo-atr">
        {ATRIBUTOS.map((a) => (
          <div key={a}><small>{T.abrev(a)}</small><b>{sinal(calc.mods[a])}</b><i>{calc.atrib[a]}</i></div>
        ))}
      </div>
      <div className="resumo-num">
        <div><small>{T.t('ficha.ca')}</small><b>{calc.ca}</b></div>
        <div><small>{T.t('ficha.pv')}</small><b>{calc.pvMax}</b></div>
        <div><small>{T.t('ficha.iniciativaCurta')}</small><b>{sinal(calc.iniciativa)}</b></div>
        <div><small>{T.t('ficha.prof')}</small><b>+{calc.prof}</b></div>
      </div>
      <p className={'resumo-pend' + (totalPend ? '' : ' ok')}>{totalPend ? T.t('c.faltamN', { n: totalPend }) : '✦ ' + T.t('c.tudoCerto')}</p>
      <Link to="/ficha" className="botao pequeno fantasma largo">{T.t('c.espiarFicha')}</Link>
    </aside>
  )
}
