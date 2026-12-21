// Regras do SRD 5.1 (2014) usadas pelo criador. Os dados vêm de srd.json (gerado do 5e-database).
import SRD from './srd.json'

export { SRD }
export const ATRIBUTOS = SRD.abilities // ['str','dex','con','int','wis','cha']
export const RACAS = SRD.races
export const CLASSES = SRD.classes
export const ARMAS = SRD.weapons
export const ARMADURAS = SRD.armor.filter((a) => a.cat !== 'shield')
export const ESCUDO = SRD.armor.find((a) => a.cat === 'shield')
export const MAGIAS = SRD.spells
export const PERICIAS = SRD.skills

export const porId = (lista, id) => lista.find((x) => x.id === id)
export const classe = (id) => porId(CLASSES, id)
export const raca = (id) => porId(RACAS, id)
export const subraca = (r, id) => r?.sub.find((s) => s.id === id)
export const magia = (id) => porId(MAGIAS, id)
export const arma = (id) => porId(ARMAS, id)
export const armadura = (id) => porId(SRD.armor, id)

export const mod = (v) => Math.floor((v - 10) / 2)
export const sinal = (n) => (n >= 0 ? '+' + n : '−' + Math.abs(n))

// ---------- atributos
export const CUSTO_PONTOS = { 8: 0, 9: 1, 10: 2, 11: 3, 12: 4, 13: 5, 14: 7, 15: 9 }
export const CONJUNTO_PADRAO = [15, 14, 13, 12, 10, 8]
export const IDIOMAS = SRD.languages

// atributo principal de cada classe (pra sugestões)
export const PRINCIPAL = {
  barbarian: ['str', 'con'], bard: ['cha', 'dex'], cleric: ['wis', 'con'], druid: ['wis', 'con'],
  fighter: ['str', 'con'], monk: ['dex', 'wis'], paladin: ['str', 'cha'], ranger: ['dex', 'wis'],
  rogue: ['dex', 'int'], sorcerer: ['cha', 'con'], warlock: ['cha', 'con'], wizard: ['int', 'con'],
}
// distribuição sugerida do conjunto padrão por classe
export const SUGESTAO_ATRIB = {
  barbarian: { str: 15, con: 14, dex: 13, wis: 12, cha: 10, int: 8 },
  bard: { cha: 15, dex: 14, con: 13, wis: 12, int: 10, str: 8 },
  cleric: { wis: 15, con: 14, str: 13, cha: 12, dex: 10, int: 8 },
  druid: { wis: 15, con: 14, dex: 13, int: 12, cha: 10, str: 8 },
  fighter: { str: 15, con: 14, dex: 13, wis: 12, cha: 10, int: 8 },
  monk: { dex: 15, wis: 14, con: 13, str: 12, int: 10, cha: 8 },
  paladin: { str: 15, cha: 14, con: 13, wis: 12, dex: 10, int: 8 },
  ranger: { dex: 15, wis: 14, con: 13, str: 12, int: 10, cha: 8 },
  rogue: { dex: 15, int: 14, con: 13, wis: 12, cha: 10, str: 8 },
  sorcerer: { cha: 15, con: 14, dex: 13, wis: 12, int: 10, str: 8 },
  warlock: { cha: 15, con: 14, dex: 13, wis: 12, int: 10, str: 8 },
  wizard: { int: 15, con: 14, dex: 13, wis: 12, cha: 10, str: 8 },
}

// ---------- níveis
export const nivelDe = (c, n) => c?.levels[Math.max(1, Math.min(20, n)) - 1]
export const profPorNivel = (n) => Math.ceil(n / 4) + 1

// Características da classe e subclasse até o nível (na ordem), sem as "opções" (subfeatures).
export function caracteristicasAte(cid, sid, n) {
  const c = classe(cid)
  if (!c) return []
  const out = []
  for (let i = 1; i <= n; i++) {
    for (const f of c.levels[i - 1].f) {
      const d = SRD.features[f]
      if (d && !d.parent) out.push({ id: f, lvl: i })
    }
    const s = c.subclasses.find((x) => x.id === sid)
    if (s && s.levels[i]) for (const f of s.levels[i]) out.push({ id: f, lvl: i, sub: true })
  }
  return out
}

// níveis em que a classe ganha Incremento no Valor de Habilidade
export function niveisASI(cid) {
  const c = classe(cid)
  if (!c) return []
  return c.levels.map((l, i) => (l.f.some((f) => f.includes('ability-score-improvement')) ? i + 1 : 0)).filter(Boolean)
}

// ---------- perícias
export const periciaAtrib = (id) => PERICIAS.find((p) => p.id === id)?.ab
export const skillDeProf = (p) => p.replace(/^skill-/, '')

// ---------- proficiência com armas e armaduras
export function profsDe(ficha) {
  const c = classe(ficha.classe)
  const r = raca(ficha.raca)
  const sr = subraca(r, ficha.subraca)
  const lista = [...(c?.profs || []).map((p) => p.id), ...(r?.profs || []), ...(sr?.profs || [])]
  const traits = [...(r?.traits || []), ...(sr?.traits || [])]
  for (const t of traits) for (const p of SRD.traits[t]?.profs || []) lista.push(p)
  if (ficha.subclasse === 'life') lista.push('heavy-armor')
  return new Set(lista)
}

export function proficienteArma(ficha, a, profs = profsDe(ficha)) {
  if (!a) return false
  if (profs.has(a.cat + '-weapons')) return true
  return Object.values(SRD.profs).some((p) => profs.has(p.id) && p.ref === a.id && !p.cat)
}
export function proficienteArmadura(ficha, a, profs = profsDe(ficha)) {
  if (!a) return true
  if (a.cat === 'shield') return profs.has('shields')
  return profs.has('all-armor') || profs.has(a.cat + '-armor')
}

// arma de monge: espada curta ou arma simples corpo a corpo sem duas mãos/pesada
export const armaDeMonge = (a) => a.id === 'shortsword' || (a.cat === 'simple' && a.range === 'melee' && !a.props.includes('two-handed') && !a.props.includes('heavy'))

// ---------- magia
export const CONJURADORES = ['bard', 'cleric', 'druid', 'paladin', 'ranger', 'sorcerer', 'warlock', 'wizard']
export const PREPARA = { cleric: 'nivel', druid: 'nivel', wizard: 'nivel', paladin: 'metade' }

export function listaDeMagias(cid) {
  return MAGIAS.filter((m) => m.cls.includes(cid))
}
// maior nível de magia que a ficha consegue conjurar
export function nivelMaxMagia(cid, n) {
  const l = nivelDe(classe(cid), n)
  if (!l?.slots) return 0
  let m = 0
  l.slots.forEach((q, i) => { if (q > 0) m = i + 1 })
  return m
}

export function regraMagia(ficha, modConj) {
  const c = classe(ficha.classe)
  const n = ficha.nivel
  const l = nivelDe(c, n)
  if (!c?.spellAb || !l) return null
  const truques = l.cantrips || 0
  let conhecidas = null, preparadas = null, grimorio = null
  if (PREPARA[c.id] === 'nivel') preparadas = Math.max(1, modConj + n)
  else if (PREPARA[c.id] === 'metade') preparadas = Math.max(1, modConj + Math.floor(n / 2))
  else conhecidas = l.known || 0
  if (c.id === 'wizard') grimorio = 6 + 2 * (n - 1)
  const max = nivelMaxMagia(c.id, n)
  return { truques, conhecidas, preparadas, grimorio, max, slots: l.slots || [], pacto: c.id === 'warlock' }
}

// magias sempre preparadas da subclasse (domínio, juramento, círculo)
export function magiasDaSubclasse(ficha) {
  const c = classe(ficha.classe)
  const s = c?.subclasses.find((x) => x.id === ficha.subclasse)
  if (!s?.spells) return []
  return s.spells.filter((x) => x.lvl <= ficha.nivel).map((x) => x.spell).filter((id) => magia(id))
}

// ---------- equipamento inicial sugerido (simplificado e legível)
export const EQUIP_SUGERIDO = {
  barbarian: { armadura: '', armas: ['greataxe', 'handaxe', 'javelin'] },
  bard: { armadura: 'leather-armor', armas: ['rapier', 'dagger'] },
  cleric: { armadura: 'scale-mail', escudo: true, armas: ['mace', 'crossbow-light'] },
  druid: { armadura: 'leather-armor', escudo: true, armas: ['scimitar'] },
  fighter: { armadura: 'chain-mail', escudo: true, armas: ['longsword', 'crossbow-light', 'handaxe'] },
  monk: { armadura: '', armas: ['shortsword', 'dart'] },
  paladin: { armadura: 'chain-mail', escudo: true, armas: ['longsword', 'javelin'] },
  ranger: { armadura: 'scale-mail', armas: ['shortsword', 'longbow'] },
  rogue: { armadura: 'leather-armor', armas: ['rapier', 'shortbow', 'dagger'] },
  sorcerer: { armadura: '', armas: ['crossbow-light', 'dagger'] },
  warlock: { armadura: 'leather-armor', armas: ['crossbow-light', 'dagger'] },
  wizard: { armadura: '', armas: ['quarterstaff', 'dagger'] },
}

// ---------- recursos da classe (contadores na ficha)
export function recursos(ficha, calc) {
  const c = classe(ficha.classe)
  const l = nivelDe(c, ficha.nivel)
  const cs = l?.cs || {}
  const n = ficha.nivel
  const out = []
  const add = (id, max, descanso) => { if (max > 0) out.push({ id, max, descanso }) }
  switch (c?.id) {
    case 'barbarian': add('rage', cs.rage_count === 9999 ? 99 : cs.rage_count, 'longo'); break
    case 'bard': add('bardic-inspiration', Math.max(1, calc.mods.cha), n >= 5 ? 'curto' : 'longo'); break
    case 'cleric': if (n >= 2) add('channel-divinity', cs.channel_divinity_charges, 'curto'); break
    case 'druid': if (n >= 2) add('wild-shape', n >= 20 ? 99 : 2, 'curto'); break
    case 'fighter':
      add('second-wind', 1, 'curto')
      if (n >= 2) add('action-surge', cs.action_surges, 'curto')
      if (n >= 9) add('indomitable', cs.indomitable_uses, 'longo')
      break
    case 'monk': if (n >= 2) add('ki', cs.ki_points, 'curto'); break
    case 'paladin':
      add('divine-sense', 1 + Math.max(0, calc.mods.cha), 'longo')
      add('lay-on-hands', 5 * n, 'longo')
      if (n >= 3) add('channel-divinity', 1, 'curto')
      break
    case 'sorcerer': if (n >= 2) add('sorcery-points', cs.sorcery_points, 'longo'); break
    case 'wizard': add('arcane-recovery', 1, 'longo'); break
    default:
  }
  const r = raca(ficha.raca)
  if (r?.id === 'dragonborn') add('breath-weapon', 1, 'curto')
  if (r?.id === 'half-orc') add('relentless-endurance', 1, 'longo')
  return out
}

// texto da classe extra (dados por nível): ataque furtivo, artes marciais etc.
export function extrasDaClasse(ficha) {
  const c = classe(ficha.classe)
  const cs = nivelDe(c, ficha.nivel)?.cs || {}
  const out = []
  if (cs.rage_damage_bonus) out.push(['rage-damage', '+' + cs.rage_damage_bonus])
  if (cs.brutal_critical_dice) out.push(['brutal-critical', '+' + cs.brutal_critical_dice])
  if (cs.bardic_inspiration_die) out.push(['bardic-die', 'd' + cs.bardic_inspiration_die])
  if (cs.martial_arts) out.push(['martial-arts', cs.martial_arts.dice_count + 'd' + cs.martial_arts.dice_value])
  if (cs.unarmored_movement) out.push(['unarmored-movement', cs.unarmored_movement])
  if (cs.sneak_attack) out.push(['sneak-attack', cs.sneak_attack.dice_count + 'd' + cs.sneak_attack.dice_value])
  if (cs.invocations_known) out.push(['invocations', cs.invocations_known])
  if (cs.metamagic_known) out.push(['metamagic', cs.metamagic_known])
  if (cs.extra_attacks) out.push(['attacks', cs.extra_attacks + 1])
  if (cs.favored_enemies) out.push(['favored-enemies', cs.favored_enemies])
  if (cs.favored_terrain) out.push(['favored-terrain', cs.favored_terrain])
  if (cs.wild_shape_max_cr !== undefined && ficha.nivel >= 2) out.push(['wild-shape-cr', cs.wild_shape_max_cr])
  if (cs.aura_range) out.push(['aura', cs.aura_range])
  return out
}
