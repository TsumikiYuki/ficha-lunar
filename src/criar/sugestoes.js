// Escolhas automáticas: preenche tudo que falta com uma sugestão boa,
// pra criação rápida ("só apertar Próximo") e pro subir de nível.
import { SRD, classe, raca, subraca, SUGESTAO_ATRIB, PRINCIPAL, EQUIP_SUGERIDO, niveisASI, listaDeMagias, ATRIBUTOS } from '../data/regras.js'
import { calcular, origemPericias, especializacoes, atributosBase, bonusRacial, bonusNiveis } from '../ficha/modelo.js'
import { opcoesDeClasse } from './pendencias.js'

export const PERICIAS_PRIO = {
  barbarian: ['athletics', 'perception', 'survival', 'intimidation', 'nature', 'animal-handling'],
  bard: ['persuasion', 'deception', 'performance', 'insight', 'perception', 'stealth', 'acrobatics', 'arcana', 'history', 'sleight-of-hand', 'investigation'],
  cleric: ['insight', 'medicine', 'religion', 'persuasion', 'history'],
  druid: ['perception', 'insight', 'nature', 'survival', 'medicine', 'animal-handling', 'arcana', 'religion'],
  fighter: ['athletics', 'perception', 'intimidation', 'survival', 'acrobatics', 'insight', 'history', 'animal-handling'],
  monk: ['acrobatics', 'insight', 'stealth', 'athletics', 'religion', 'history'],
  paladin: ['athletics', 'persuasion', 'insight', 'intimidation', 'medicine', 'religion'],
  ranger: ['perception', 'stealth', 'survival', 'nature', 'insight', 'athletics', 'animal-handling', 'investigation'],
  rogue: ['stealth', 'perception', 'acrobatics', 'deception', 'sleight-of-hand', 'investigation', 'insight', 'persuasion', 'athletics', 'intimidation', 'performance'],
  sorcerer: ['persuasion', 'arcana', 'deception', 'insight', 'intimidation', 'religion'],
  warlock: ['deception', 'arcana', 'intimidation', 'investigation', 'history', 'nature', 'religion'],
  wizard: ['arcana', 'investigation', 'history', 'insight', 'medicine', 'religion'],
}
const PERICIAS_GERAL = ['perception', 'insight', 'athletics', 'stealth', 'persuasion', 'arcana', 'survival', 'acrobatics', 'investigation', 'medicine', 'deception', 'intimidation', 'history', 'nature', 'religion', 'performance', 'sleight-of-hand', 'animal-handling']

const TRUQUES_PRIO = {
  bard: ['vicious-mockery', 'minor-illusion', 'light', 'mage-hand', 'prestidigitation', 'message', 'dancing-lights', 'true-strike', 'mending'],
  cleric: ['sacred-flame', 'guidance', 'light', 'spare-the-dying', 'thaumaturgy', 'resistance', 'mending'],
  druid: ['produce-flame', 'guidance', 'shillelagh', 'druidcraft', 'poison-spray', 'resistance', 'mending'],
  sorcerer: ['fire-bolt', 'ray-of-frost', 'mage-hand', 'prestidigitation', 'light', 'minor-illusion', 'shocking-grasp', 'chill-touch', 'acid-splash', 'message', 'poison-spray'],
  warlock: ['eldritch-blast', 'minor-illusion', 'mage-hand', 'prestidigitation', 'chill-touch', 'poison-spray', 'true-strike'],
  wizard: ['fire-bolt', 'mage-hand', 'light', 'prestidigitation', 'minor-illusion', 'ray-of-frost', 'shocking-grasp', 'message', 'chill-touch'],
}
// as magias mais úteis primeiro, por círculo (as que não estão aqui vêm depois, em ordem alfabética)
const MAGIAS_PRIO = [
  'shield', 'magic-missile', 'cure-wounds', 'healing-word', 'bless', 'sleep', 'mage-armor', 'guiding-bolt', 'thunderwave', 'burning-hands', 'faerie-fire', 'hunters-mark', 'detect-magic', 'charm-person', 'command', 'shield-of-faith', 'entangle', 'hellish-rebuke', 'feather-fall', 'find-familiar', 'goodberry', 'sanctuary', 'disguise-self', 'fog-cloud', 'heroism', 'hideous-laughter', 'longstrider', 'inflict-wounds', 'divine-favor', 'false-life', 'expeditious-retreat', 'color-spray', 'protection-from-evil-and-good', 'speak-with-animals', 'comprehend-languages', 'identify',
  'misty-step', 'spiritual-weapon', 'hold-person', 'scorching-ray', 'invisibility', 'shatter', 'aid', 'lesser-restoration', 'mirror-image', 'web', 'suggestion', 'moonbeam', 'pass-without-trace', 'flaming-sphere', 'heat-metal', 'blur', 'spike-growth', 'barkskin', 'darkness', 'prayer-of-healing', 'silence', 'enhance-ability', 'detect-thoughts', 'blindness-deafness', 'magic-weapon', 'branding-smite', 'find-steed', 'enlarge-reduce', 'levitate', 'knock', 'see-invisibility',
  'fireball', 'counterspell', 'spirit-guardians', 'hypnotic-pattern', 'revivify', 'haste', 'dispel-magic', 'fly', 'lightning-bolt', 'mass-healing-word', 'slow', 'call-lightning', 'conjure-animals', 'fear', 'bestow-curse', 'beacon-of-hope', 'vampiric-touch', 'sending', 'tongues', 'daylight', 'stinking-cloud', 'sleet-storm', 'remove-curse',
  'polymorph', 'banishment', 'greater-invisibility', 'dimension-door', 'wall-of-fire', 'death-ward', 'guardian-of-faith', 'ice-storm', 'freedom-of-movement', 'confusion', 'black-tentacles', 'stoneskin', 'blight', 'dominate-beast', 'phantasmal-killer',
  'wall-of-force', 'cone-of-cold', 'greater-restoration', 'mass-cure-wounds', 'hold-monster', 'animate-objects', 'raise-dead', 'telekinesis', 'flame-strike', 'insect-plague', 'scrying', 'dominate-person', 'cloudkill', 'teleportation-circle', 'wall-of-stone',
  'heal', 'chain-lightning', 'disintegrate', 'true-seeing', 'mass-suggestion', 'globe-of-invulnerability', 'sunbeam', 'blade-barrier', 'harm', 'heroes-feast', 'wall-of-ice', 'circle-of-death',
  'teleport', 'plane-shift', 'forcecage', 'finger-of-death', 'resurrection', 'regenerate', 'fire-storm', 'delayed-blast-fireball', 'reverse-gravity', 'etherealness', 'prismatic-spray',
  'dominate-monster', 'power-word-stun', 'sunburst', 'holy-aura', 'antimagic-field', 'maze', 'feeblemind', 'earthquake', 'mind-blank', 'incendiary-cloud',
  'wish', 'time-stop', 'foresight', 'mass-heal', 'true-resurrection', 'meteor-swarm', 'power-word-kill', 'gate', 'shapechange', 'true-polymorph',
]
const ESTILO_PRIO = ['defense', 'archery', 'dueling', 'great-weapon-fighting', 'protection', 'two-weapon-fighting']
const INVOC_PRIO = ['agonizing-blast', 'armor-of-shadows', 'devils-sight', 'repelling-blast', 'eldritch-spear', 'mask-of-many-faces', 'thirsting-blade', 'one-with-shadows', 'ascendant-step', 'misty-visions', 'beguiling-influence', 'witch-sight']
const META_PRIO = ['quickened', 'twinned', 'subtle', 'careful', 'heightened', 'extended', 'empowered', 'distant']

const ordenar = (lista, prio) => [...lista].sort((a, b) => idx(prio, a) - idx(prio, b))
const idx = (prio, x) => { const i = prio.findIndex((p) => x === p || x.endsWith('-' + p) || x.endsWith(p)); return i < 0 ? 999 : i }
const rank = (id) => { const i = MAGIAS_PRIO.indexOf(id); return i < 0 ? 5000 : i }

// melhores magias da classe até o círculo máximo, espalhadas pelos círculos (do mais alto pro mais baixo)
export function melhoresMagias(cid, max, n, excluir = [], dentroDe = null) {
  const porNivel = {}
  for (const m of listaDeMagias(cid)) {
    if (m.lvl < 1 || m.lvl > max || excluir.includes(m.id) || (dentroDe && !dentroDe.includes(m.id))) continue
    ;(porNivel[m.lvl] = porNivel[m.lvl] || []).push(m.id)
  }
  for (const k in porNivel) porNivel[k].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
  const out = []
  let algum = true
  while (out.length < n && algum) {
    algum = false
    for (let lv = max; lv >= 1 && out.length < n; lv--) {
      const x = porNivel[lv]?.shift()
      if (x) { out.push(x); algum = true }
    }
  }
  return out
}

// Preenche o que estiver faltando. Não mexe no que a pessoa já escolheu.
export function autoPreencher(f0) {
  const f = JSON.parse(JSON.stringify(f0))
  const c = classe(f.classe), r = raca(f.raca), sr = subraca(r, f.subraca)
  const prioP = [...(PERICIAS_PRIO[f.classe] || []), ...PERICIAS_GERAL]
  const principais = PRINCIPAL[f.classe] || ['con', 'dex']

  // raça
  if (r) {
    if (r.sub.length && !sr) f.subraca = r.sub[0].id
    if (r.bonusChoose && f.racaEsc.bonus.length < r.bonusChoose.n) {
      const ops = ordenar(r.bonusChoose.from, [...principais.filter((a) => a !== 'cha'), 'con', 'dex', 'wis', 'str', 'int'])
      f.racaEsc.bonus = [...new Set([...f.racaEsc.bonus, ...ops])].slice(0, r.bonusChoose.n)
    }
    const pc = r.traits.map((t) => SRD.traits[t]?.profChoose).find(Boolean)
    if (pc && f.racaEsc.pericias.length < pc.n) {
      const ja = new Set(f.racaEsc.pericias)
      const ops = ordenar(pc.from.filter((x) => !ja.has(x)), prioP.map((p) => 'skill-' + p))
      f.racaEsc.pericias = [...f.racaEsc.pericias, ...ops].slice(0, pc.n)
    }
    const srN = subraca(r, f.subraca)
    const idi = (r.langChoose || 0) + (srN?.traits.includes('extra-language') ? 1 : 0)
    if (idi && f.racaEsc.idiomas.length < idi) {
      const ja = new Set([...r.langs, ...f.racaEsc.idiomas])
      const ops = ['elvish', 'dwarvish', 'draconic', 'halfling', 'gnomish', 'orc', 'giant', 'sylvan', 'celestial', 'infernal'].filter((l) => !ja.has(l))
      f.racaEsc.idiomas = [...f.racaEsc.idiomas, ...ops].slice(0, idi)
    }
    if (srN?.id === 'high-elf' && !f.racaEsc.truque) f.racaEsc.truque = f.classe === 'wizard' ? 'light' : 'fire-bolt'
    if (r.id === 'dragonborn' && !f.racaEsc.ancestral) f.racaEsc.ancestral = 'draconic-ancestry-red'
    if (r.id === 'dwarf' && !f.racaEsc.ferramenta) f.racaEsc.ferramenta = 'smiths-tools'
  }

  if (!c) return f

  // subclasse e opções da classe
  if (f.nivel >= c.subLvl && !f.subclasse) f.subclasse = c.subclasses[0]?.id || ''
  for (const o of opcoesDeClasse(f)) {
    if (o.livre) continue
    const sel = f.classeEsc.opcoes[o.fid] || []
    if (sel.length >= o.n) continue
    const outros = Object.entries(f.classeEsc.opcoes).filter(([k]) => k !== o.fid).flatMap(([, v]) => v)
    const ja = (x) => outros.some((y) => /fighting-style/.test(y) && y.split('fighting-style-')[1] === x.split('fighting-style-')[1])
    const prio = /fighting-style/.test(o.fid) ? (f.classe === 'ranger' ? ['archery', ...ESTILO_PRIO] : ESTILO_PRIO) : o.fid === 'eldritch-invocations' ? INVOC_PRIO : /metamagic/.test(o.fid) ? META_PRIO : []
    const usadasMeta = /metamagic/.test(o.fid) ? Object.entries(f.classeEsc.opcoes).filter(([k]) => /metamagic/.test(k) && k !== o.fid).flatMap(([, v]) => v) : []
    const ops = ordenar(o.opcoes.filter((x) => !sel.includes(x) && !ja(x) && !usadasMeta.includes(x)), prio)
    f.classeEsc.opcoes[o.fid] = [...sel, ...ops].slice(0, o.n)
  }

  // atributos
  if (f.metodo === 'padrao' && ATRIBUTOS.some((a) => f.padrao[a] == null)) f.padrao = { ...SUGESTAO_ATRIB[f.classe] }
  for (const n of niveisASI(f.classe)) {
    if (n > f.nivel) continue
    const e = f.asi[n]
    const soma = e?.tipo === 'atrib' ? Object.values(e.atrib || {}).reduce((s, v) => s + v, 0) : 0
    if (e && !(e.tipo === 'atrib' && soma < 2) && !(e.tipo === 'talento' && !e.talento)) continue
    // valor atual (sem esse nível) pra não passar de 20
    const tmp = { ...f, asi: { ...f.asi, [n]: undefined } }
    const base = atributosBase(tmp), br = bonusRacial(tmp), bn = bonusNiveis({ ...tmp, nivel: n - 1 })
    const val = (a) => base[a] + br[a] + bn[a]
    const ordem = [...principais, 'con', 'dex', 'wis', 'str', 'cha', 'int'].filter((a, i, l) => l.indexOf(a) === i)
    const at = {}
    let resta = 2
    for (const a of ordem) {
      if (!resta) break
      const cabe = Math.min(resta, 20 - val(a))
      if (cabe <= 0) continue
      // número ímpar? sobe só 1 e deixa o outro ponto pra fechar par em outro atributo
      const q = cabe >= 2 && val(a) % 2 === 1 ? 1 : cabe
      at[a] = q; resta -= q
    }
    f.asi[n] = { tipo: 'atrib', atrib: at }
  }

  // antecedente
  if (!f.antecedente) f.antecedente = 'acolyte'
  if (f.antecedente === 'acolyte' && f.antEsc.idiomas.length < 2) {
    const ja = new Set([...(r?.langs || []), ...f.racaEsc.idiomas, ...f.antEsc.idiomas])
    f.antEsc.idiomas = [...f.antEsc.idiomas, ...['celestial', 'elvish', 'dwarvish', 'draconic', 'infernal', 'giant', 'sylvan'].filter((l) => !ja.has(l))].slice(0, 2)
  }
  if (f.antecedente === 'custom' && f.antEsc.pericias.length < 2) {
    const ja = origemPericias({ ...f, antEsc: { ...f.antEsc, pericias: [] } })
    f.antEsc.pericias = [...f.antEsc.pericias, ...prioP.filter((p) => !ja[p] && !f.antEsc.pericias.includes(p))].slice(0, 2)
  }

  // perícias da classe
  if (f.classeEsc.pericias.length < c.skills.n) {
    const ja = origemPericias({ ...f, classeEsc: { ...f.classeEsc, pericias: [] } })
    const ops = ordenar(c.skills.from.filter((x) => !ja[x.replace('skill-', '')] && !f.classeEsc.pericias.includes(x)), prioP.map((p) => 'skill-' + p))
    f.classeEsc.pericias = [...f.classeEsc.pericias, ...ops].slice(0, c.skills.n)
  }
  for (const ex of c.extraChoices) if (f.classeEsc.ferramentas.length < ex.n) f.classeEsc.ferramentas = [...f.classeEsc.ferramentas, ...ex.from.filter((x) => !f.classeEsc.ferramentas.includes(x))].slice(0, ex.n)
  if (f.subclasse === 'lore' && f.nivel >= 3 && (f.classeEsc.opcoes['bonus-proficiencies'] || []).length < 3) {
    const ja = origemPericias({ ...f, classeEsc: { ...f.classeEsc, opcoes: { ...f.classeEsc.opcoes, 'bonus-proficiencies': [] } } })
    f.classeEsc.opcoes['bonus-proficiencies'] = PERICIAS_GERAL.filter((p) => !ja[p]).slice(0, 3)
  }
  const nEsp = especializacoes(f)
  if (f.classeEsc.especialista.length < nEsp) {
    const prof = Object.keys(origemPericias(f))
    const ops = ordenar(prof.filter((p) => !f.classeEsc.especialista.includes(p)), prioP)
    f.classeEsc.especialista = [...f.classeEsc.especialista, ...ops].slice(0, nEsp)
  }

  // equipamento
  if (!f.armas.length && !f.armadura && !f.equipAuto) {
    const s = EQUIP_SUGERIDO[f.classe]
    f.armadura = s.armadura; f.escudo = !!s.escudo
    f.armas = s.armas.map((id) => ({ id, chave: id + Math.random().toString(36).slice(2, 6) }))
    f.equipAuto = true
  }

  // magias
  const k = calcular(f)
  const cj = k.conj
  if (cj) {
    const m = f.magias
    const lista = listaDeMagias(f.classe)
    if (m.truques.length < cj.truques) {
      const prio = TRUQUES_PRIO[f.classe] || []
      const raca = k.magiasRaca.map((x) => x.id)
      const ops = ordenar(lista.filter((x) => x.lvl === 0 && !m.truques.includes(x.id) && !raca.includes(x.id)).map((x) => x.id), prio).sort((a, b) => idx(prio, a) - idx(prio, b))
      m.truques = [...m.truques, ...ops].slice(0, cj.truques)
    }
    if (cj.conhecidas != null && m.conhecidas.length < cj.conhecidas && cj.max > 0)
      m.conhecidas = [...m.conhecidas, ...melhoresMagias(f.classe, cj.max, cj.conhecidas - m.conhecidas.length, m.conhecidas)]
    if (cj.grimorio != null && m.grimorio.length < cj.grimorio)
      m.grimorio = [...m.grimorio, ...melhoresMagias(f.classe, cj.max, cj.grimorio - m.grimorio.length, m.grimorio)]
    if (cj.preparadas != null && m.preparadas.length < cj.preparadas && cj.max > 0) {
      const sempre = cj.sempre || []
      m.preparadas = [...m.preparadas, ...melhoresMagias(f.classe, cj.max, cj.preparadas - m.preparadas.length, [...m.preparadas, ...sempre], cj.grimorio != null ? m.grimorio : null)]
    }
  }
  return f
}
