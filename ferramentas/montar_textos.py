"""Junta os nomes em inglês do SRD com as traduções (traducoes/*.txt) em src/data/textos.json.
Uso: python3 ferramentas/montar_textos.py CAMINHO/5e-database/src/2014/en"""
import json, os, sys, glob
base = sys.argv[1]
raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def ld(n): return json.load(open(os.path.join(base, f'5e-SRD-{n}.json')))

def ler(arq):
    sec = None; out = {}
    for linha in open(arq, encoding='utf-8'):
        linha = linha.rstrip('\n')
        if not linha.strip() or linha.startswith('#'): continue
        if linha.startswith('['): sec = linha.strip('[]'); continue
        p = linha.split('|')
        out[(sec, p[0])] = p[1:]
    return out

T = {}
for a in sorted(glob.glob(os.path.join(raiz, 'traducoes', 'geral.txt'))): T.update(ler(a))
F = {};  [F.update({k[1]: v for k, v in ler(a).items()}) for a in sorted(glob.glob(os.path.join(raiz, 'traducoes', 'caracteristicas_*.txt')))]
S = {};  [S.update({k[1]: v for k, v in ler(a).items()}) for a in sorted(glob.glob(os.path.join(raiz, 'traducoes', 'magias_*.txt')))]

en_nomes = {
 'abilities': {a['index']: a['full_name'] for a in ld('Ability-Scores')},
 'skills': {a['index']: a['name'] for a in ld('Skills')},
 'races': {a['index']: a['name'] for a in ld('Races')},
 'subraces': {a['index']: a['name'] for a in ld('Subraces')},
 'traits': {a['index']: a['name'] for a in ld('Traits')},
 'classes': {a['index']: a['name'] for a in ld('Classes')},
 'subclasses': {a['index']: a['name'] for a in ld('Subclasses')},
 'languages': {a['index']: a['name'] for a in ld('Languages')},
 'damageTypes': {a['index']: a['name'] for a in ld('Damage-Types')},
 'conditions': {a['index']: a['name'] for a in ld('Conditions')},
 'props': {a['index']: a['name'] for a in ld('Weapon-Properties')},
 'schools': {a['index']: a['name'] for a in ld('Magic-Schools')},
 'backgrounds': {a['index']: a['name'] for a in ld('Backgrounds')},
 'feats': {a['index']: a['name'] for a in ld('Feats')},
 'alignments': {a['index']: a['name'] for a in ld('Alignments')},
}
eq = ld('Equipment')
en_nomes['weapons'] = {e['index']: e['name'] for e in eq if e['equipment_category']['index'] == 'weapon'}
en_nomes['armor'] = {e['index']: e['name'] for e in eq if e['equipment_category']['index'] == 'armor'}
en_nomes['tools'] = {e['index']: e['name'] for e in eq if e['equipment_category']['index'] == 'tools'}
for k in ['herbalism-kit', 'disguise-kit', 'forgery-kit', 'poisoners-kit']:
    en_nomes['tools'][k] = next((e['name'] for e in eq if e['index'] == k), k)
en_nomes['backgrounds']['custom'] = 'Custom background'

out = {'en': {}, 'pt': {}, 'es': {}}
faltando = []
for sec, nomes in en_nomes.items():
    for l in out: out[l][sec] = {}
    for i, n in nomes.items():
        out['en'][sec][i] = [n]
        t = T.get((sec, i))
        if not t: faltando.append(f'{sec}:{i}'); continue
        out['pt'][sec][i] = [t[0]] + ([t[2]] if len(t) > 2 and t[2] else [])
        out['es'][sec][i] = [t[1]]

# características: grupos de mesmo nome + mesmo texto recebem a mesma tradução
feats = ld('Features')
grupo = {}
for f in feats:
    grupo.setdefault((f['name'], ' '.join(f.get('desc', []))[:200]), []).append(f['index'])
for l in out: out[l]['features'] = {}
for ids in grupo.values():
    t = next((F[i] for i in ids if i in F), None)
    for i in ids:
        nome = next(f['name'] for f in feats if f['index'] == i)
        out['en']['features'][i] = [nome]
        if not t: faltando.append('features:' + i); continue
        out['pt']['features'][i] = [t[0], t[2]]
        out['es']['features'][i] = [t[1]]

for l in out: out[l]['spells'] = {}
for s in ld('Spells'):
    i = s['index']; out['en']['spells'][i] = [s['name']]
    t = S.get(i)
    if not t: faltando.append('spells:' + i); continue
    out['pt']['spells'][i] = [t[0], t[2]]
    out['es']['spells'][i] = [t[1]]

json.dump(out, open(os.path.join(raiz, 'src/data/textos.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
print('faltando:', len(faltando), faltando[:40])
