"""Acrescenta ao Atlas as 12 plantas novas da coleção Plantas medicinais:
catálogo, manifesto de imagens e trecho da Wikipédia. As imagens já estão em img/c/<slug>.webp e -p.webp."""
import json, re, unicodedata, sys
from PIL import Image
R = '/home/claude/atlas-botanico/'
sys.path.insert(0, '/home/claude/work/med')
from novas import NOVAS, CRED
fila = {e['c']: e['arq'] for e in json.load(open('/home/claude/work/med/fila.json'))}
def slug(s):
    s = unicodedata.normalize('NFD', s).encode('ascii', 'ignore').decode().lower(); return re.sub(r'[^a-z0-9]+', '-', s).strip('-')
def carrega(p):
    s = open(R + p, encoding='utf-8').read(); return s[: s.index('=') + 1], json.loads(s[s.index('=') + 1:].strip().rstrip(';'))
def salva(p, pre, d):
    open(R + p, 'w', encoding='utf-8').write(pre + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';')

pre, cat = carrega('data/catalogo.js')
prei, IMG = carrega('data/imagens.js')
ids = {p['id'] for p in cat}; nomes = {p['c'] for p in cat}
novos = []
for l in NOVAS.strip().split('\n'):
    c, n, f, o, b, nota = l.split(';', 5)
    s = slug(c)
    if c in nomes or s in ids: continue
    k = 'c-' + s
    g, p = Image.open(f'{R}img/c/{s}.webp'), Image.open(f'{R}img/c/{s}-p.webp')
    autor, ano, leg = CRED[c]
    IMG[k] = dict(g=f'img/c/{s}.webp', gw=g.width, gh=g.height, p=f'img/c/{s}-p.webp', pw=p.width, ph=p.height,
                  autor=autor, ano=ano, licenca='Domínio público', fonte='https://commons.wikimedia.org/wiki/' + fila[c].replace(' ', '_'), **({'legenda': leg} if leg else {}))
    novos.append(dict(id=s, n=n, c=c, f=f, o=o, b=b.split(','), nota=nota, i=k))
cat += novos
salva('data/catalogo.js', pre, cat); salva('data/imagens.js', prei, IMG)
print('novas:', len(novos))
