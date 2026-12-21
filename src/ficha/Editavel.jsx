import { useEffect, useRef, useState } from 'react'
import { useT } from '../i18n.js'

// Qualquer número da ficha: clique pra digitar outro valor (item mágico, bênção, regra da mesa…).
// O valor digitado fica por cima do automático; apague e dê Enter pra voltar ao automático.
export default function Editavel({ valor, mostrar, editado, salvar, exportar, rotulo, className = '' }) {
  const T = useT()
  const [editando, setEditando] = useState(false)
  const [texto, setTexto] = useState('')
  const campo = useRef(null)
  useEffect(() => { if (editando) campo.current?.select() }, [editando])
  const exibido = mostrar ?? valor
  if (exportar) return <span className={className}>{exibido}</span>
  const confirmar = () => {
    setEditando(false)
    const t = texto.trim().replace('−', '-').replace(/^\+/, '')
    salvar(t === '' ? null : Number(t))
  }
  if (editando) {
    return (
      <input ref={campo} className={'edt-campo ' + className} value={texto} inputMode="numeric" aria-label={T.t('edt.editar') + ' ' + (rotulo || '')}
        size={Math.max(2, texto.length + 1)} onChange={(e) => setTexto(e.target.value)} onBlur={confirmar}
        onKeyDown={(e) => { if (e.key === 'Enter') confirmar(); if (e.key === 'Escape') setEditando(false) }} />
    )
  }
  return (
    <span role="button" tabIndex={0} className={'edt ' + (editado ? 'editado ' : '') + className}
      title={editado ? T.t('edt.editado') : T.t('edt.clique')}
      onClick={() => { setTexto(String(valor)); setEditando(true) }}
      onKeyDown={(e) => { if (e.key === 'Enter') { setTexto(String(valor)); setEditando(true) } }}>
      {exibido}
    </span>
  )
}
