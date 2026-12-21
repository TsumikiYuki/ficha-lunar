// Idiomas do site: pt (principal), en, es.
// Textos da interface ficam em textos-ui.js; nomes e resumos das regras em data/textos.json.
import { useEffect, useState } from 'react'
import TEXTOS from './data/textos.json'
import UI from './textos-ui.js'
import { SRD } from './data/regras.js'

export const IDIOMAS_SITE = [
  { id: 'pt', nome: 'Português', curto: 'PT' },
  { id: 'en', nome: 'English', curto: 'EN' },
  { id: 'es', nome: 'Español', curto: 'ES' },
]

function inicial() {
  const q = new URLSearchParams(location.search).get('lang') || new URLSearchParams(location.hash.split('?')[1] || '').get('lang')
  if (q && UI[q]) return q
  try { const s = localStorage.getItem('ficha-lunar-idioma'); if (s && UI[s]) return s } catch { /* */ }
  const nav = (navigator.language || 'pt').slice(0, 2)
  return UI[nav] ? nav : 'pt'
}
let idiomaAtual = inicial()
const ouvintes = new Set()
export function setIdioma(l) {
  idiomaAtual = l
  try { localStorage.setItem('ficha-lunar-idioma', l) } catch { /* */ }
  document.documentElement.lang = l === 'pt' ? 'pt-BR' : l
  ouvintes.forEach((o) => o(l))
}

// textos com {variaveis}
function traduzir(l, chave, vars) {
  let s = UI[l]?.[chave] ?? UI.pt[chave] ?? chave
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.split('{' + k + '}').join(v)
  return s
}

// texto original (inglês) do SRD pra cada seção
function textoSRD(sec, id) {
  if (sec === 'features') return SRD.features[id]?.desc
  if (sec === 'traits') return SRD.traits[id]?.desc
  if (sec === 'spells') { const m = SRD.spells.find((x) => x.id === id); return m ? m.desc + (m.higher ? '\n\n' + m.higher : '') : '' }
  return ''
}

function curto(t) {
  if (!t) return null
  const frases = t.split(/\n/)[0].match(/[^.!?]+[.!?]+/g) || [t]
  let out = ''
  for (const f of frases) { if ((out + f).length > 200 && out) break; out += f }
  return out.trim()
}

export function criarT(l) {
  const t = (chave, vars) => traduzir(l, chave, vars)
  const nome = (sec, id) => TEXTOS[l]?.[sec]?.[id]?.[0] || TEXTOS.en[sec]?.[id]?.[0] || id
  // sem resumo no idioma: começo do texto do SRD (inglês)
  const resumo = (sec, id) => TEXTOS[l]?.[sec]?.[id]?.[1] || (l !== 'pt' ? curto(textoSRD(sec, id)) : null) || null
  const srd = textoSRD
  // distâncias: SRD em pés; PT e ES usam metros (1,5 m a cada 5 pés)
  const dist = (pes) => {
    if (pes == null || pes === '') return '—'
    if (l === 'en') return pes + ' ft'
    const m = (pes / 5) * 1.5
    return (Number.isInteger(m) ? m : m.toFixed(1).replace('.', ',')) + ' m'
  }
  // texto livre do SRD com pés ("90 feet", "Self (15-foot cone)") pra metros
  const distTexto = (s) => {
    if (!s || l === 'en') return s
    const conv = (n) => { const m = (Number(n) / 5) * 1.5; return (Number.isInteger(m) ? m : m.toFixed(1)).toString().replace('.', ',') }
    return s
      .replace(/(\d+)[- ]?(?:feet|foot)/gi, (_, n) => conv(n) + ' m')
      .replace(/(\d+)[- ]?miles?/gi, (_, n) => (Number(n) * 1.5).toString().replace('.', ',') + ' km')
      .replace(/^Self/, t('alc.pessoal')).replace(/^Touch/, t('alc.toque')).replace(/^Sight/, t('alc.visao'))
      .replace(/^Unlimited/, t('alc.ilimitado')).replace(/^Special/, t('alc.especial'))
      .replace(/(\d+)-?m (cone|radius|line|cube|sphere|cylinder|hemisphere)/g, (_, n, f) => n + ' m ' + t('area.' + f))
      .replace(/\((\d+(?:,\d+)?) m[- ](cone|radius|line|cube|sphere|cylinder|hemisphere)\)/g, (_, n, f) => '(' + t('area.' + f) + ' ' + n + ' m)')
  }
  // tempo/duração do SRD
  const tempo = (s) => {
    if (!s || l === 'en') return s
    return s
      .replace(/^Instantaneous$/, t('dur.inst'))
      .replace(/Until dispelled or triggered/, t('dur.dissipartrig'))
      .replace(/Until dispelled/, t('dur.dissipar'))
      .replace(/^Special$/, t('alc.especial'))
      .replace(/Up to /, t('dur.ate') + ' ')
      .replace(/(\d+) bonus action/, (_, n) => n + ' ' + t('tempo.bonus'))
      .replace(/(\d+) reaction/, (_, n) => n + ' ' + t('tempo.reacao'))
      .replace(/(\d+) actions?/, (_, n) => n + ' ' + t('tempo.acao'))
      .replace(/(\d+) rounds?/, (_, n) => n + ' ' + t(n === '1' ? 'tempo.rodada' : 'tempo.rodadas'))
      .replace(/(\d+) minutes?/, (_, n) => n + ' ' + t(n === '1' ? 'tempo.minuto' : 'tempo.minutos'))
      .replace(/(\d+) hours?/, (_, n) => n + ' ' + t(n === '1' ? 'tempo.hora' : 'tempo.horas'))
      .replace(/(\d+) days?/, (_, n) => n + ' ' + t(n === '1' ? 'tempo.dia' : 'tempo.dias'))
  }
  const abrev = (a) => t('ab.' + a)
  const nivelMagia = (n) => (n === 0 ? t('mag.truque') : t('mag.nivelN', { n }))
  const nomeRaca = (f) => (f.subraca ? nome('subraces', f.subraca) : f.raca ? nome('races', f.raca) : '')
  return { l, t, nome, resumo, srd, dist, distTexto, tempo, abrev, nivelMagia, nomeRaca }
}

export function useT() {
  const [l, setL] = useState(idiomaAtual)
  useEffect(() => { ouvintes.add(setL); return () => ouvintes.delete(setL) }, [])
  return criarT(l)
}
