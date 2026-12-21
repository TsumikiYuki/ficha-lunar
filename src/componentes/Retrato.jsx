import { useEffect, useState } from 'react'
import { lerFundo } from '../ficha/fundos.js'

// Retrato do personagem (fica no IndexedDB). Sem foto: a inicial do nome.
const cache = new Map()
export function useImagem(chave, versao) {
  const [url, setUrl] = useState(cache.get(chave) || null)
  useEffect(() => {
    let vivo = true
    lerFundo(chave).then((u) => { cache.set(chave, u || null); if (vivo) setUrl(u || null) })
    return () => { vivo = false }
  }, [chave, versao])
  return url
}
export const limparCache = (chave) => cache.delete(chave)

export default function Retrato({ ficha, tamanho = 96, className = '' }) {
  const url = useImagem(ficha.id + ':foto', ficha.visual?.fotoV)
  const ini = (ficha.nome || '?').trim().charAt(0).toUpperCase() || '?'
  return (
    <div className={'retrato ' + className} style={{ width: tamanho, height: tamanho }}>
      {url ? <img src={url} alt="" /> : <span style={{ fontSize: tamanho * 0.42 }}>{ini}</span>}
    </div>
  )
}
