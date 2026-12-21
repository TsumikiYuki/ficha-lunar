import json, sys, re
srd = json.load(open(sys.argv[1])); tx = json.load(open(sys.argv[2]))
def cut(s, n=320):
    s = re.sub(r'\s+', ' ', (s or '').replace('*','')).strip()
    return s if len(s) <= n else s[:n].rsplit(' ',1)[0] + '…'
def names(cat, i):
    out = {}
    for l in ('pt','en','es'):
        v = tx[l].get(cat, {}).get(i)
        out[l] = v[0] if v else None
    return out
def summ(cat, i, endesc):
    p = tx['pt'].get(cat, {}).get(i); e = tx['es'].get(cat, {}).get(i)
    return {'pt': (p[1] if p and len(p) > 1 else cut(endesc)), 'en': cut(endesc), 'es': (e[1] if e and len(e) > 1 else cut(endesc))}
T = {'pt': {}, 'en': {}, 'es': {}}
def put(key, nm, ds=None):
    for l in T:
        T[l][key] = [nm.get(l) or nm.get('en') or key] + ([ds[l]] if ds else [])
D = {'skills': srd['skills'], 'races': [], 'classes': [], 'feat': {}, 'spells': [], 'weapons': [], 'armor': [], 'langs': [x['id'] for x in srd['languages']]}
for k in ('abilities','skills','languages','damageTypes','props','schools','conditions','alignments','tools'):
    for i, v in tx['en'].get(k, {}).items():
        put(k[:2] + ':' + i, names(k, i), summ(k, i, '') if k == 'conditions' else None)
for r in srd['races']:
    put('ra:' + r['id'], names('races', r['id']), summ('races', r['id'], ''))
    for t in r['traits']: put('tr:' + t, names('traits', t), summ('traits', t, srd['traits'].get(t, {}).get('desc', '')))
    subs = r['sub'] or [None]
    for s in subs:
        b = dict(r['bonus'])
        tr = list(r['traits'])
        if s:
            for a, v in s['bonus'].items(): b[a] = b.get(a, 0) + v
            tr += s['traits']
            put('ra:' + s['id'], names('subraces', s['id']), summ('subraces', s['id'], ''))
            for t in s['traits']: put('tr:' + t, names('traits', t), summ('traits', t, srd['traits'].get(t, {}).get('desc', '')))
        D['races'].append({'id': s['id'] if s else r['id'], 'base': r['id'], 'speed': r['speed'], 'bonus': b, 'traits': tr, 'langs': r['langs']})
for c in srd['classes']:
    put('cl:' + c['id'], names('classes', c['id']), summ('classes', c['id'], ''))
    L = []
    for lv in c['levels']:
        e = {'p': lv['prof'], 'f': lv['f'], 'a': lv['asi']}
        if lv.get('slots') and any(lv['slots']): e['s'] = lv['slots']
        if lv.get('cantrips'): e['c'] = lv['cantrips']
        cs = lv.get('cs') or {}
        keep = {k: v for k, v in cs.items() if k in ('rage_count','rage_damage_bonus','ki_points','sorcery_points','bardic_inspiration_die','action_surges','channel_divinity_charges','invocations_known','unarmored_movement','extra_attacks')}
        if 'martial_arts' in cs: keep['ma'] = '%dd%d' % (cs['martial_arts']['dice_count'], cs['martial_arts']['dice_value'])
        if 'sneak_attack' in cs: keep['sa'] = '%dd%d' % (cs['sneak_attack']['dice_count'], cs['sneak_attack']['dice_value'])
        if keep: e['x'] = keep
        L.append(e)
    subs = []
    for s in c['subclasses']:
        put('sc:' + s['id'], names('subclasses', s['id']))
        subs.append({'id': s['id'], 'lv': s['levels'], 'sp': s.get('spells', [])})
    D['classes'].append({'id': c['id'], 'hd': c['hd'], 'saves': c['saves'], 'sk': {'n': c['skills']['n'], 'from': [x.replace('skill-', '') for x in c['skills']['from']]},
        'profs': [p['id'] for p in c['profs']], 'ab': c.get('spellAb'), 'subLvl': c['subLvl'], 'subs': subs, 'L': L})
for i, f in srd['features'].items():
    put('fe:' + i, names('features', i), summ('features', i, f.get('desc', '')))
    e = {'l': f['lvl']}
    if f.get('options'): e['o'] = f['options']; e['n'] = f.get('choose', 1)
    if f.get('expertise'): e['ex'] = f['expertise']
    if f.get('invocations'): e['inv'] = f['invocations']
    D['feat'][i] = e
for s in srd['spells']:
    put('sp:' + s['id'], names('spells', s['id']), summ('spells', s['id'], s['desc']))
    D['spells'].append([s['id'], s['lvl'], s['cls'], s['school'], s['time'], s['range'], ''.join(s['comp']), s['dur'], 1 if s['conc'] else 0, 1 if s['rit'] else 0])
for w in srd['weapons']:
    put('we:' + w['id'], names('weapons', w['id']))
    D['weapons'].append({'id': w['id'], 'cat': w['cat'], 'rg': w['range'], 'd': w['dmg'], 't': w['dtype'], 'two': w['two'], 'pr': w['props'], 'r': w['r'], 'tr': w['tr']})
for a in srd['armor']:
    put('ar:' + a['id'], names('armor', a['id']))
    D['armor'].append({'id': a['id'], 'cat': a['cat'], 'b': a['base'], 'dex': a['dex'], 'max': a['max'], 'st': a['stealth']})
bg = srd['backgrounds'][0]
put('bg:acolyte', names('backgrounds', 'acolyte'), summ('backgrounds', 'acolyte', bg['feature']['desc']))
D['T'] = T
json.dump(D, open(sys.argv[3], 'w'), ensure_ascii=False, separators=(',', ':'))
