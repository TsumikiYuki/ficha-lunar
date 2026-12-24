import json, re, sys
sys.path.insert(0, '.')
from b1 import B as B1
from b2 import B as B2, modelo
from b3 import B as B3, DRAG
pt = json.load(open('/home/claude/novo/site/texto-pt.json'))
T = {}
T.update(B1); T.update(B2); T.update(B3)
for m in ('b4', 'b5', 'b6'):
    try: T.update(__import__(m).B)
    except ImportError: pass
def pega(k):
    if k in T: return T[k]
    md = modelo(k)
    if md: return md
    m = re.match(r'fe:dragon-ancestor-(\w+)---', k)
    if m and m.group(1) in DRAG:
        ja, zh, dja, dzh = DRAG[m.group(1)]
        return ('祖先：' + ja + '（' + dja + '）', '祖先は' + ja + '：［' + dja + '］ダメージ。', '祖先：' + zh + '（' + dzh + '）', '你的祖先是' + zh + '：' + dzh + '伤害。')
    return None
falta = [k for k in pt if not pega(k)]
if '--check' in sys.argv:
    cats = {}
    for k in falta: cats[k.split(':')[0]] = cats.get(k.split(':')[0], 0) + 1
    print('faltam', len(falta), cats, [k for k in falta if not k.startswith('sp:')][:20])
else:
    en = json.load(open('/home/claude/novo/site/texto-en.json'))
    for i, l in ((0, 'ja'), (2, 'zh')):
        out = {}
        for k, v in pt.items():
            t = pega(k)
            if t: out[k] = [t[i], t[i + 1]] if len(v) > 1 else [t[i]]
            else: out[k] = en[k]  # sem tradução ainda: inglês
        json.dump(out, open(f'/home/claude/novo/site/texto-{l}.json', 'w'), ensure_ascii=False, separators=(',', ':'))
        print(l, len(out), 'traduzidos', len(pt) - len(falta))
