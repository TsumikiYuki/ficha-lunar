// A ficha salva (só as escolhas) e o cálculo de tudo que sai delas.
import {
  SRD, ATRIBUTOS, classe, raca, subraca, nivelDe, mod, profsDe, proficienteArma, proficienteArmadura,
  armadura, arma, armaDeMonge, periciaAtrib, skillDeProf, regraMagia, magiasDaSubclasse, niveisASI,
} from '../data/regras.js'

const id = () => Math.random().toString(36).slice(2, 10)
const zeros = () => Object.fromEntries(ATRIBUTOS.map((a) => [a, 0]))

export function fichaNova(dados = {}) {
  const base = {
    id: id(), criada: Date.now(), versao: 1,
    nome: '', jogador: '', nivel: 1, alinhamento: '', divindade: '',
    raca: '', subraca: '', classe: '', subclasse: '', antecedente: '',
    metodo: 'padrao', base: Object.fromEntries(ATRIBUTOS.map((a) => [a, 8])), padrao: {},
    racaEsc: { bonus: [], pericias: [], idiomas: [], truque: '', ancestral: '', ferramenta: '' },
    classeEsc: { pericias: [], ferramentas: [], opcoes: {}, especialista: [], livres: {} },
    antEsc: { pericias: [], idiomas: [], ferramentas: '', nome: '', caracteristica: '' },
    asi: {}, // { '4': { tipo: 'atrib', atrib: { str: 2 } } | { tipo: 'talento', talento: 'grappler'|'custom', nome, desc } }
    pv: { modo: 'media', rolados: {} },
    armadura: '', escudo: false, armas: [],
    magias: { truques: [], conhecidas: [], grimorio: [], preparadas: [] },
    extras: { talentos: [], caracteristicas: [], magias: [], profs: '', idiomas: '' },
    inventario: [], moedas: { pc: 0, pp: 0, pe: 0, po: 0, pl: 0 },
    aparencia: { idade: '', altura: '', peso: '', olhos: '', pele: '', cabelo: '' },
    perso: { tracos: '', ideais: '', vinculos: '', defeitos: '' },
    historia: '', notas: '', aliados: '',
    jogo: { pv: null, temp: 0, dadosUsados: 0, espacos: Array(9).fill(0), recursos: {}, condicoes: [], exaustao: 0, morte: { s: 0, f: 0 }, inspiracao: false },
    editado: {},
    visual: { cor: 'lunar', escurecer: 55, fonte: 'cinzel' },
    passo: 0,
  }
  const f = { ...base, ...dados }
  for (const k of ['racaEsc', 'classeEsc', 'antEsc', 'pv', 'magias', 'extras', 'moedas', 'aparencia', 'perso', 'jogo', 'visual', 'base'])
    f[k] = { ...base[k], ...(dados[k] || {}) }
  if (!dados.id) f.id = id()
  return f
}

// pontos de atributo gastos na compra
export function atributosBase(f) {
  if (f.metodo === 'padrao') return Object.fromEntries(ATRIBUTOS.map((a) => [a, f.padrao[a] ?? 8]))
  return { ...f.base }
}

export function bonusRacial(f) {
  const r = raca(f.raca), sr = subraca(r, f.subraca)
  const b = zeros()
  for (const [k, v] of Object.entries(r?.bonus || {})) b[k] += v
  for (const [k, v] of Object.entries(sr?.bonus || {})) b[k] += v
  if (r?.bonusChoose) for (const a of f.racaEsc.bonus.slice(0, r.bonusChoose.n)) b[a] += 1
  return b
}

export function bonusNiveis(f) {
  const b = zeros()
  for (const n of niveisASI(f.classe)) {
    if (n > f.nivel) continue
    const e = f.asi[n]
    if (e?.tipo === 'atrib') for (const [k, v] of Object.entries(e.atrib || {})) b[k] += v
  }
  return b
}

// conjunto de perícias proficientes, com a origem de cada uma
export function origemPericias(f) {
  const out = {}
  const add = (s, o) => { if (s) out[s] = out[s] || o }
  const c = classe(f.classe), r = raca(f.raca), sr = subraca(r, f.subraca)
  for (const p of f.classeEsc.pericias) add(skillDeProf(p), 'classe')
  for (const p of [...(r?.profs || []), ...(sr?.profs || [])]) if (p.startsWith('skill-')) add(skillDeProf(p), 'raca')
  for (const t of [...(r?.traits || []), ...(sr?.traits || [])]) for (const p of SRD.traits[t]?.profs || []) if (p.startsWith('skill-')) add(skillDeProf(p), 'raca')
  for (const p of f.racaEsc.pericias) add(skillDeProf(p), 'raca')
  if (f.antecedente === 'acolyte') for (const p of SRD.backgrounds[0].skills) add(p, 'antecedente')
  else for (const p of f.antEsc.pericias) add(skillDeProf(p), 'antecedente')
  for (const p of f.classeEsc.opcoes['bonus-proficiencies'] || []) add(skillDeProf(p), 'classe')
  if ((f.classeEsc.opcoes['eldritch-invocations'] || []).includes('eldritch-invocation-beguiling-influence')) {
    add('deception', 'classe'); add('persuasion', 'classe')
  }
  return out
}

// quantas especializações a ficha tem direito
export function especializacoes(f) {
  const c = classe(f.classe)
  if (!c) return 0
  let n = 0
  for (let i = 1; i <= f.nivel; i++) for (const x of c.levels[i - 1].f) if (SRD.features[x]?.expertise) n += SRD.features[x].expertise
  return n
}

const temFeature = (f, idF) => {
  const c = classe(f.classe)
  if (!c) return false
  for (let i = 1; i <= f.nivel; i++) {
    if (c.levels[i - 1].f.includes(idF)) return true
    const s = c.subclasses.find((x) => x.id === f.subclasse)
    if (s?.levels[i]?.includes(idF)) return true
  }
  return false
}
const opcoesEscolhidas = (f) => Object.values(f.classeEsc.opcoes).flat()

export function calcular(f) {
  const c = classe(f.classe), r = raca(f.raca), sr = subraca(r, f.subraca)
  const n = Math.max(1, Math.min(20, f.nivel || 1))
  const lvl = nivelDe(c, n)
  const prof = lvl?.prof ?? Math.ceil(n / 4) + 1
  const base = atributosBase(f), br = bonusRacial(f), bn = bonusNiveis(f)
  const ed = f.editado || {}
  const atrib = {}, mods = {}
  for (const a of ATRIBUTOS) {
    let v = base[a] + br[a] + bn[a]
    if (c?.id === 'barbarian' && n >= 20 && (a === 'str' || a === 'con')) v += 4
    const lim = c?.id === 'barbarian' && n >= 20 && (a === 'str' || a === 'con') ? 24 : 20
    v = Math.min(v, Math.max(lim, base[a] + br[a]))
    if (ed['atr_' + a] != null) v = Number(ed['atr_' + a])
    atrib[a] = v
    mods[a] = mod(v)
  }

  // salvaguardas
  const saves = new Set(c?.saves || [])
  if (temFeature(f, 'diamond-soul')) ATRIBUTOS.forEach((a) => saves.add(a))
  if (temFeature(f, 'slippery-mind')) saves.add('wis')
  const salvaguardas = Object.fromEntries(ATRIBUTOS.map((a) => [a, ed['save_' + a] != null ? Number(ed['save_' + a]) : mods[a] + (saves.has(a) ? prof : 0)]))

  // perícias
  const origem = origemPericias(f)
  const esp = new Set(f.classeEsc.especialista)
  const pauPraToda = c?.id === 'bard' && n >= 2
  const atleta = f.subclasse === 'champion' && n >= 7
  const pericias = {}
  for (const p of SRD.skills) {
    const ab = p.ab
    let v = mods[ab]
    if (origem[p.id]) v += esp.has(p.id) ? prof * 2 : prof
    else if (pauPraToda) v += Math.floor(prof / 2)
    else if (atleta && ['str', 'dex', 'con'].includes(ab)) v += Math.ceil(prof / 2)
    if (ed['sk_' + p.id] != null) v = Number(ed['sk_' + p.id])
    pericias[p.id] = { v, prof: !!origem[p.id], esp: esp.has(p.id), origem: origem[p.id] }
  }
  const percPassiva = ed.passiva != null ? Number(ed.passiva) : 10 + pericias.perception.v

  // armadura e CA
  const profs = profsDe(f)
  const arm = armadura(f.armadura)
  const usaEscudo = !!f.escudo
  let ca = 10 + mods.dex, formula = 'base'
  if (arm) {
    if (arm.cat === 'light') ca = arm.base + mods.dex
    else if (arm.cat === 'medium') ca = arm.base + Math.min(2, mods.dex)
    else ca = arm.base
    formula = 'armadura'
  } else {
    const ops = [[10 + mods.dex, 'base']]
    if (c?.id === 'barbarian') ops.push([10 + mods.dex + mods.con, 'barbaro'])
    if (c?.id === 'monk' && !usaEscudo) ops.push([10 + mods.dex + mods.wis, 'monge'])
    if (f.subclasse === 'draconic') ops.push([13 + mods.dex, 'draconico'])
    const melhor = ops.sort((a, b) => b[0] - a[0])[0]
    ca = melhor[0]; formula = melhor[1]
  }
  if (usaEscudo) ca += 2
  const estilos = opcoesEscolhidas(f)
  if (arm && estilos.some((x) => /fighting-style-defense$/.test(x))) ca += 1
  ca += Number(ed.bonusCA || 0)
  const caFinal = ed.ca != null ? Number(ed.ca) : ca
  const semProfArmadura = (arm && !proficienteArmadura(f, arm, profs)) || (usaEscudo && !profs.has('shields'))

  // deslocamento (em pés, a interface converte)
  let desl = r?.speed || 30
  const pesada = arm?.cat === 'heavy'
  if (c?.id === 'barbarian' && n >= 5 && !pesada) desl += 10
  const csl = lvl?.cs || {}
  if (c?.id === 'monk' && !arm && !usaEscudo && csl.unarmored_movement) desl += csl.unarmored_movement
  if (pesada && arm.str > atrib.str && r?.id !== 'dwarf') desl -= 10
  const deslocamento = ed.desl != null ? Number(ed.desl) : desl

  // iniciativa
  let ini = mods.dex
  if (pauPraToda) ini += Math.floor(prof / 2)
  else if (atleta) ini += Math.ceil(prof / 2)
  ini += Number(ed.bonusIni || 0)
  const iniciativa = ed.ini != null ? Number(ed.ini) : ini

  // PV
  const hd = c?.hd || 8
  let pv = hd + mods.con
  for (let i = 2; i <= n; i++) {
    const rol = f.pv.modo === 'rolado' && f.pv.rolados[i] ? Number(f.pv.rolados[i]) : hd / 2 + 1
    pv += Math.max(1, rol + mods.con)
  }
  if (sr?.id === 'hill-dwarf') pv += n
  if (f.subclasse === 'draconic') pv += n
  pv += Number(ed.bonusPV || 0)
  const pvMax = ed.pvMax != null ? Number(ed.pvMax) : Math.max(1, pv)

  // ataques
  const ataques = []
  const md = csl.martial_arts
  const dueling = estilos.some((x) => /fighting-style-dueling$/.test(x))
  const archery = estilos.some((x) => /fighting-style-archery$/.test(x))
  for (const item of f.armas) {
    const a = arma(item.id || item)
    if (!a) continue
    const fin = a.props.includes('finesse')
    const monge = c?.id === 'monk' && armaDeMonge(a)
    let ab = a.range === 'ranged' ? 'dex' : 'str'
    if (fin || monge) ab = mods.dex > mods.str ? 'dex' : 'str'
    const pr = proficienteArma(f, a, profs) || (monge)
    let atk = mods[ab] + (pr ? prof : 0) + (a.range === 'ranged' && archery ? 2 : 0) + Number(item.bonus || 0)
    let dado = a.dmg
    if (monge && md && dadoMedio(md.dice_count + 'd' + md.dice_value) > dadoMedio(a.dmg || '1d1')) dado = md.dice_count + 'd' + md.dice_value
    let dmgB = mods[ab] + Number(item.bonusDano || 0)
    if (dueling && a.range === 'melee' && !a.props.includes('two-handed')) dmgB += 2
    ataques.push({ chave: item.chave || a.id, id: a.id, nome: item.nome || '', atk: item.atk != null ? Number(item.atk) : atk, dado, dano: dmgB, tipo: a.dtype, dois: a.two, alcance: a.range === 'ranged' ? a.r : a.tr, props: a.props, prof: pr, ab })
  }
  // golpe desarmado
  {
    const ab = c?.id === 'monk' && mods.dex > mods.str ? 'dex' : 'str'
    const monge = c?.id === 'monk' && md
    const dado = monge ? md.dice_count + 'd' + md.dice_value : String(Math.max(1, 1 + mods[ab]))
    ataques.push({ chave: 'unarmed', id: 'unarmed', atk: mods[ab] + prof, dado, dano: monge ? mods[ab] : 0, tipo: 'bludgeoning', props: [], prof: true, ab })
  }

  // magia
  const abC = c?.spellAb
  const modConj = abC ? mods[abC] : 0
  const reg = abC ? regraMagia(f, modConj) : null
  const conj = abC ? { ab: abC, cd: 8 + prof + modConj, atk: prof + modConj, ...reg, sempre: magiasDaSubclasse(f) } : null
  // magia de raça
  const magiasRaca = []
  if (sr?.id === 'high-elf' && f.racaEsc.truque) magiasRaca.push({ id: f.racaEsc.truque, ab: 'int' })
  if (r?.id === 'tiefling') {
    magiasRaca.push({ id: 'thaumaturgy', ab: 'cha' })
    if (n >= 3) magiasRaca.push({ id: 'hellish-rebuke', ab: 'cha', nota: '1/dia, 2º' })
    if (n >= 5) magiasRaca.push({ id: 'darkness', ab: 'cha', nota: '1/dia' })
  }

  // dados de vida
  const dadosVida = { dado: hd, total: n }

  return {
    n, prof, atrib, mods, base, br, bn, salvaguardas, saves, pericias, percPassiva,
    ca: caFinal, caFormula: formula, semProfArmadura, deslocamento, iniciativa, pvMax, ataques,
    conj, magiasRaca, dadosVida, profs, hd,
  }
}

export function dadoMedio(d) {
  const m = /^(\d+)d(\d+)$/.exec(d || '')
  return m ? Number(m[1]) * (Number(m[2]) + 1) / 2 : Number(d) || 0
}
