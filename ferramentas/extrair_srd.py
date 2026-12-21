"""Gera src/data/srd.json a partir do 5e-database (SRD 5.1, 2014, inglês).
Uso: python3 ferramentas/extrair_srd.py CAMINHO/5e-database/src/2014/en src/data/srd.json"""
import json, sys, os
base, saida = sys.argv[1], sys.argv[2]
def ld(n): return json.load(open(os.path.join(base, f'5e-SRD-{n}.json')))
def j(x): return '\n\n'.join(x) if isinstance(x, list) else (x or '')
def idx(url): return url.rstrip('/').split('/')[-1]

AB = ['str','dex','con','int','wis','cha']
skills = [{'id': s['index'], 'ab': s['ability_score']['index']} for s in ld('Skills')]
profs = {p['index']: p for p in ld('Proficiencies')}

def prof_ref(pid):
    p = profs[pid]; r = p.get('reference', {}).get('url', '')
    return {'id': pid, 'type': p['type'], 'ref': idx(r) if r else None, 'cat': 'equipment-categories' in r}

# ---------- equipamento
weapons, armor, tools = [], [], []
for e in ld('Equipment'):
    c = e['equipment_category']['index']
    if c == 'weapon':
        weapons.append({'id': e['index'], 'cat': e['weapon_category'].lower(), 'range': e['weapon_range'].lower(),
            'dmg': e.get('damage', {}).get('damage_dice'), 'dtype': e.get('damage', {}).get('damage_type', {}).get('index'),
            'two': e.get('two_handed_damage', {}).get('damage_dice'),
            'r': [e.get('range', {}).get('normal'), e.get('range', {}).get('long')],
            'tr': [e.get('throw_range', {}).get('normal'), e.get('throw_range', {}).get('long')] if e.get('throw_range') else None,
            'props': [p['index'] for p in e.get('properties', [])], 'cost': e['cost'], 'w': e.get('weight')})
    elif c == 'armor':
        a = e['armor_class']
        armor.append({'id': e['index'], 'cat': e['armor_category'].lower(), 'base': a['base'], 'dex': a['dex_bonus'],
            'max': a.get('max_bonus'), 'str': e.get('str_minimum', 0), 'stealth': e.get('stealth_disadvantage', False), 'cost': e['cost'], 'w': e.get('weight')})
    elif c == 'tools':
        tools.append({'id': e['index'], 'cat': e.get('tool_category')})

# ---------- traços e raças
traits = {}
for t in ld('Traits'):
    d = {'desc': j(t.get('desc'))}
    ts = t.get('trait_specific', {})
    if 'subtrait_options' in ts:
        d['options'] = [o['item']['index'] for o in ts['subtrait_options']['from']['options']]
        d['choose'] = ts['subtrait_options']['choose']
    if 'spell_options' in ts:
        d['spells'] = [o['item']['index'] for o in ts['spell_options']['from']['options']]
    if 'damage_type' in ts: d['dtype'] = ts['damage_type']['index']
    if 'breath_weapon' in ts:
        b = ts['breath_weapon']; d['breath'] = {'area': b['area_of_effect'], 'save': b['dc']['dc_type']['index']}
    if 'proficiency_choices' in t:
        pc = t['proficiency_choices']; d['profChoose'] = {'n': pc['choose'], 'from': [o['item']['index'] for o in pc['from']['options']]}
    if 'language_options' in t: d['langChoose'] = t['language_options']['choose']
    if t.get('proficiencies'): d['profs'] = [p['index'] for p in t['proficiencies']]
    if t.get('parent'): d['parent'] = t['parent']['index']
    traits[t['index']] = d

subraces = {s['index']: s for s in ld('Subraces')}
races = []
for r in ld('Races'):
    d = {'id': r['index'], 'speed': r['speed'], 'size': r['size'],
         'bonus': {b['ability_score']['index']: b['bonus'] for b in r['ability_bonuses']},
         'langs': [l['index'] for l in r['languages']], 'traits': [t['index'] for t in r['traits']],
         'profs': [p['index'] for p in r.get('starting_proficiencies', [])],
         'desc': {k: r.get(k, '') for k in ['alignment', 'age', 'size_description', 'language_desc']}, 'sub': []}
    if 'ability_bonus_options' in r:
        o = r['ability_bonus_options']; d['bonusChoose'] = {'n': o['choose'], 'from': [x['ability_score']['index'] for x in o['from']['options']]}
    if 'language_options' in r: d['langChoose'] = r['language_options']['choose']
    if 'starting_proficiency_options' in r:
        o = r['starting_proficiency_options']; d['profChoose'] = {'n': o['choose'], 'from': [x['item']['index'] for x in o['from']['options']]}
    for s in r.get('subraces', []):
        S = subraces[s['index']]
        d['sub'].append({'id': S['index'], 'bonus': {b['ability_score']['index']: b['bonus'] for b in S['ability_bonuses']},
            'traits': [t['index'] for t in S['racial_traits']], 'profs': [p['index'] for p in S.get('starting_proficiencies', [])], 'desc': S.get('desc', '')})
    races.append(d)

# ---------- características
features = {}
for f in ld('Features'):
    d = {'lvl': f['level'], 'cls': f['class']['index'], 'desc': j(f.get('desc'))}
    if f.get('subclass'): d['sub'] = f['subclass']['index']
    if f.get('parent'): d['parent'] = f['parent']['index']
    fs = f.get('feature_specific', {})
    if 'subfeature_options' in fs:
        d['options'] = [o['item']['index'] for o in fs['subfeature_options']['from']['options']]; d['choose'] = fs['subfeature_options']['choose']
    if 'expertise_options' in fs: d['expertise'] = fs['expertise_options']['choose']
    if 'invocations' in fs: d['invocations'] = [i['index'] for i in fs['invocations']]
    for k in ['enemy_type_options', 'terrain_type_options']:
        if k in fs: d['freeChoose'] = fs[k]['choose']
    features[f['index']] = d

# ---------- classes
levels = ld('Levels')
subclasses = ld('Subclasses')
classes = []
for c in ld('Classes'):
    cid = c['index']
    pc = c['proficiency_choices'][0]
    sk = {'n': pc['choose'], 'from': [o['item']['index'] for o in pc['from']['options'] if 'item' in o]}
    extra = []
    for pc2 in c['proficiency_choices'][1:]:
        opts = []
        for o in pc2['from']['options']:
            if 'item' in o: opts.append(o['item']['index'])
            elif 'choice' in o:
                for oo in o['choice']['from'].get('options', []): opts.append(oo['item']['index'])
        extra.append({'n': pc2['choose'], 'from': opts})
    lv = []
    for l in sorted([x for x in levels if x.get('class', {}).get('index') == cid and 'subclass' not in x], key=lambda x: x['level']):
        sc = l.get('spellcasting')
        e = {'prof': l['prof_bonus'], 'asi': l.get('ability_score_bonuses', 0), 'f': [x['index'] for x in l['features']], 'cs': l.get('class_specific', {})}
        if sc:
            e['slots'] = [sc.get(f'spell_slots_level_{i}', 0) for i in range(1, 10)]
            if 'cantrips_known' in sc: e['cantrips'] = sc['cantrips_known']
            if 'spells_known' in sc: e['known'] = sc['spells_known']
        lv.append(e)
    subs = []
    for s in subclasses:
        if s['class']['index'] != cid: continue
        sl = {}
        for l in levels:
            if l.get('subclass', {}).get('index') == s['index']: sl[l['level']] = [x['index'] for x in l['features']]
        sd = {'id': s['index'], 'flavor': s.get('subclass_flavor'), 'desc': j(s.get('desc')), 'levels': sl}
        sp = []
        for x in s.get('spells', []):
            pre = [p for p in x.get('prerequisites', []) if p['type'] == 'level']
            sp.append({'lvl': int(idx(pre[0]['url']).split('-')[-1]) if pre else 1, 'spell': x['spell']['index']})
        if sp: sd['spells'] = sp
        subs.append(sd)
    sub_lvl = min([min(s['levels']) for s in subs if s['levels']] or [3])
    d = {'id': cid, 'hd': c['hit_die'], 'saves': [s['index'] for s in c['saving_throws']], 'skills': sk, 'extraChoices': extra,
         'profs': [prof_ref(p['index']) for p in c['proficiencies'] if not p['index'].startswith('saving-throw')],
         'spellAb': c.get('spellcasting', {}).get('spellcasting_ability', {}).get('index'), 'levels': lv, 'subclasses': subs, 'subLvl': sub_lvl,
         'startEq': [{'item': x['equipment']['index'], 'q': x['quantity']} for x in c.get('starting_equipment', [])],
         'startOpts': [o['desc'] for o in c.get('starting_equipment_options', [])]}
    classes.append(d)

# ---------- magias
spells = []
for s in ld('Spells'):
    d = {'id': s['index'], 'lvl': s['level'], 'school': s['school']['index'], 'time': s['casting_time'], 'range': s['range'],
         'comp': s['components'], 'mat': s.get('material', ''), 'rit': s['ritual'], 'conc': s['concentration'], 'dur': s['duration'],
         'cls': [c['index'] for c in s['classes']], 'sub': [c['index'] for c in s.get('subclasses', [])],
         'desc': j(s['desc']), 'higher': j(s.get('higher_level', []))}
    if s.get('attack_type'): d['atk'] = s['attack_type']
    if s.get('dc'): d['save'] = s['dc']['dc_type']['index']
    dm = s.get('damage', {})
    if isinstance(dm, list): dm = dm[0] if dm else {}
    if dm.get('damage_type'): d['dtype'] = dm['damage_type']['index']
    if dm.get('damage_at_character_level'): d['dmgChar'] = dm['damage_at_character_level']
    if dm.get('damage_at_slot_level'): d['dmgSlot'] = dm['damage_at_slot_level']
    if s.get('heal_at_slot_level'): d['heal'] = s['heal_at_slot_level']
    spells.append(d)

bg = ld('Backgrounds')[0]
backgrounds = [{'id': bg['index'], 'skills': [p['index'].replace('skill-', '') for p in bg['starting_proficiencies']], 'langChoose': bg['language_options']['choose'],
    'feature': {'name': bg['feature']['name'], 'desc': j(bg['feature']['desc'])},
    'eq': [{'item': x['equipment']['index'], 'q': x['quantity']} for x in bg['starting_equipment']]}]
feats = [{'id': f['index'], 'desc': j(f['desc']), 'pre': [{'ab': p['ability_score']['index'], 'min': p['minimum_score']} for p in f.get('prerequisites', [])]} for f in ld('Feats')]
langs = [{'id': l['index'], 'type': l['type']} for l in ld('Languages')]
props = [p['index'] for p in ld('Weapon-Properties')]
conds = [c['index'] for c in ld('Conditions')]
dtypes = [c['index'] for c in ld('Damage-Types')]

out = dict(abilities=AB, skills=skills, races=races, traits=traits, classes=classes, features=features, spells=spells,
           weapons=weapons, armor=armor, tools=tools, backgrounds=backgrounds, feats=feats, languages=langs,
           props=props, conditions=conds, damageTypes=dtypes, profs={k: prof_ref(k) for k in profs})
json.dump(out, open(saida, 'w'), ensure_ascii=False, separators=(',', ':'))
print('ok', {k: len(v) for k, v in out.items()}, os.path.getsize(saida))
