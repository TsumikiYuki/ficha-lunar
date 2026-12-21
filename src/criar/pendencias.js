// O que falta em cada passo do construtor. Cada item: { chave, vars, aviso? } (aviso = só sugestão, não bloqueia)
import { SRD, classe, raca, subraca, niveisASI, CUSTO_PONTOS, ATRIBUTOS, regraMagia } from '../data/regras.js'
import { especializacoes } from '../ficha/modelo.js'

// opções de classe (estilo de luta, ancestral, pacto, metamágica...) que existem até o nível atual
export function opcoesDeClasse(f) {
  const c = classe(f.classe)
  if (!c) return []
  const out = []
  const ver = (fid, lvl) => {
    const d = SRD.features[fid]
    if (!d) return
    if (d.options) out.push({ fid, lvl, n: d.choose || 1, opcoes: d.options })
    if (d.freeChoose) out.push({ fid, lvl, livre: true, n: d.freeChoose })
  }
  for (let i = 1; i <= f.nivel; i++) {
    for (const fid of c.levels[i - 1].f) ver(fid, i)
    const s = c.subclasses.find((x) => x.id === f.subclasse)
    for (const fid of s?.levels[i] || []) ver(fid, i)
  }
  // invocações do bruxo: quantidade pela tabela
  const inv = c.levels[f.nivel - 1].cs?.invocations_known
  if (c.id === 'warlock' && inv) {
    const lista = SRD.features['eldritch-invocations'].invocations.filter((x) => (SRD.features[x]?.lvl || 1) <= f.nivel)
    out.push({ fid: 'eldritch-invocations', lvl: 2, n: inv, opcoes: lista })
  }
  // estilo de luta adicional não pode repetir o primeiro
  return out
}

export function pendencias(f, calc) {
  const p = {}
  const add = (passo, chave, vars, aviso) => (p[passo] = p[passo] || []).push({ chave, vars, aviso })
  const r = raca(f.raca), sr = subraca(r, f.subraca), c = classe(f.classe)

  if (!f.nome.trim()) add('comeco', 'p.nome', null, true)

  if (!r) add('raca', 'p.raca')
  else {
    if (r.sub.length && !sr) add('raca', 'p.subraca')
    if (r.bonusChoose && f.racaEsc.bonus.length < r.bonusChoose.n) add('raca', 'p.bonusRaca', { n: r.bonusChoose.n })
    const pc = r.traits.map((t) => SRD.traits[t]?.profChoose).find(Boolean)
    if (pc && f.racaEsc.pericias.length < pc.n) add('raca', 'p.periciasRaca', { n: pc.n })
    const idi = (r.langChoose || 0) + (sr?.traits.includes('extra-language') ? 1 : 0)
    if (idi && f.racaEsc.idiomas.length < idi) add('raca', 'p.idiomaRaca', { n: idi })
    if (sr?.id === 'high-elf' && !f.racaEsc.truque) add('raca', 'p.truqueRaca')
    if (r.id === 'dragonborn' && !f.racaEsc.ancestral) add('raca', 'p.ancestral')
    if (r.id === 'dwarf' && !f.racaEsc.ferramenta) add('raca', 'p.ferramentaRaca')
  }

  if (!c) add('classe', 'p.classe')
  else {
    if (f.nivel >= c.subLvl && !f.subclasse) add('classe', 'p.subclasse')
    for (const o of opcoesDeClasse(f)) {
      const esc = o.livre ? (f.classeEsc.livres[o.fid] || '').trim() : (f.classeEsc.opcoes[o.fid] || []).length
      if (o.livre ? !esc : esc < o.n) add('classe', 'p.opcao', { fid: o.fid }, o.livre)
    }
  }

  // atributos
  if (f.metodo === 'padrao') {
    if (ATRIBUTOS.some((a) => f.padrao[a] == null)) add('atributos', 'p.padrao')
  } else if (f.metodo === 'compra') {
    const gasto = ATRIBUTOS.reduce((s, a) => s + (CUSTO_PONTOS[f.base[a]] ?? 99), 0)
    if (gasto < 27) add('atributos', 'p.pontosSobrando', { n: 27 - gasto }, true)
    if (gasto > 27) add('atributos', 'p.pontosDemais', { n: gasto - 27 })
  }
  for (const n of niveisASI(f.classe)) {
    if (n > f.nivel) continue
    const e = f.asi[n]
    const soma = e?.tipo === 'atrib' ? Object.values(e.atrib || {}).reduce((s, v) => s + v, 0) : 0
    if (!e || (e.tipo === 'atrib' && soma < 2) || (e.tipo === 'talento' && !e.talento)) add('atributos', 'p.asi', { n })
  }

  if (!f.antecedente) add('antecedente', 'p.antecedente')
  else if (f.antecedente === 'custom' && f.antEsc.pericias.length < 2) add('antecedente', 'p.periciasAnt')
  if (f.antecedente && f.antEsc.idiomas.length < 2 && f.antecedente === 'acolyte') add('antecedente', 'p.idiomasAnt', null, true)

  if (c) {
    if (f.classeEsc.pericias.length < c.skills.n) add('pericias', 'p.periciasClasse', { n: c.skills.n })
    for (const ex of c.extraChoices) if (f.classeEsc.ferramentas.length < ex.n) add('pericias', 'p.ferramentasClasse', { n: ex.n })
    const esp = especializacoes(f)
    if (f.classeEsc.especialista.length < esp) add('pericias', 'p.especialista', { n: esp })
    const bp = SRD.features['bonus-proficiencies']
    if (f.subclasse === 'lore' && f.nivel >= 3 && (f.classeEsc.opcoes['bonus-proficiencies'] || []).length < 3) add('pericias', 'p.loreBonus')
  }

  if (!f.armas.length && !f.armadura) add('equipamento', 'p.equipamento', null, true)
  if (calc.semProfArmadura) add('equipamento', 'p.semProf', null, true)

  if (calc.conj) {
    const m = f.magias, rg = calc.conj
    if (m.truques.length < rg.truques) add('magias', 'p.truques', { n: rg.truques - m.truques.length })
    if (rg.conhecidas != null && m.conhecidas.length < rg.conhecidas) add('magias', 'p.conhecidas', { n: rg.conhecidas - m.conhecidas.length })
    if (rg.grimorio != null && m.grimorio.length < rg.grimorio) add('magias', 'p.grimorio', { n: rg.grimorio - m.grimorio.length })
    if (rg.preparadas != null && m.preparadas.length < rg.preparadas) add('magias', 'p.preparadas', { n: rg.preparadas - m.preparadas.length }, true)
  }
  return p
}
