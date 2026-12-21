import { useEffect, useState } from 'react'
import { fichaNova } from './modelo.js'

// As fichas ficam salvas no navegador (localStorage). Exportar/importar gera um .json.
const CHAVE = 'ficha-lunar-v1'

function ler() {
  try {
    const d = JSON.parse(localStorage.getItem(CHAVE))
    if (d && Array.isArray(d.lista)) return { lista: d.lista.map((f) => fichaNova(f)), atual: d.atual }
  } catch { /* nada salvo ainda */ }
  return { lista: [], atual: null }
}

let estadoGlobal = ler()
const ouvintes = new Set()
function definir(fn) {
  estadoGlobal = typeof fn === 'function' ? fn(estadoGlobal) : fn
  try { localStorage.setItem(CHAVE, JSON.stringify(estadoGlobal)) } catch { /* cheio */ }
  ouvintes.forEach((o) => o(estadoGlobal))
}

export function useFichas() {
  const [estado, setEstado] = useState(estadoGlobal)
  useEffect(() => { ouvintes.add(setEstado); return () => ouvintes.delete(setEstado) }, [])
  const atual = estado.lista.find((f) => f.id === estado.atual) || null

  const alterar = (patch, idF = atual?.id) => definir((e) => ({
    ...e,
    lista: e.lista.map((f) => (f.id === idF ? { ...f, ...(typeof patch === 'function' ? patch(f) : patch), mudou: Date.now() } : f)),
  }))
  const escolher = (idF) => definir((e) => ({ ...e, atual: idF }))
  const adicionar = (dados = {}) => {
    const f = fichaNova({ ...dados, id: undefined })
    definir((e) => ({ lista: [...e.lista, f], atual: f.id }))
    return f
  }
  const apagar = (idF = atual?.id) => definir((e) => {
    const lista = e.lista.filter((f) => f.id !== idF)
    return { lista, atual: lista[0]?.id || null }
  })
  return { lista: estado.lista, atual, alterar, escolher, adicionar, apagar }
}
