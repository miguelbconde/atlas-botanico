"""Acrescenta ao Atlas as 20 plantas novas das coleções (Aterro, Jardim Botânico, Frutas do Brasil):
catálogo, manifesto de imagens e trecho da Wikipédia. As imagens já estão em img/c/<slug>.webp e -p.webp."""
import json, re, unicodedata, sys
from PIL import Image
R = '/home/claude/atlas-botanico/'
sys.path.insert(0, '/home/claude/work/col')
from novas import NOVAS
fila = {e['c']: e['arq'] for e in json.load(open('/home/claude/work/col/fila.json'))}
D = 'Descourtilz, Flore médicale des Antilles'
CRED = {
 'Allagoptera arenaria': ('Coleção Brasiliana Iconográfica', '', 'Diversas espécies de guriri, sob o antigo nome Diplothemium'),
 'Attalea speciosa': ('Carl F. P. von Martius, Historia naturalis palmarum', 'c. 1850', 'Sob o nome antigo Orbignya phalerata'),
 'Coccoloba uvifera': ("Curtis's Botanical Magazine", '1832', ''),
 'Durio zibethinus': ('Desenho de artista de Bencoolen, Sumatra, British Library', 'c. 1824', ''),
 'Euterpe edulis': ('Coleção Brasiliana Iconográfica', '', ''),
 'Parkinsonia aculeata': (D, '1821', ''),
 'Psidium cattleyanum': ('John Lindley, Collectanea botanica', '1821', ''),
 'Cassia grandis': ('Nikolaus Joseph von Jacquin, Fragmenta botanica', 'c. 1805', ''),
 'Citrus sinensis': (D, '1827', ''),
 'Corypha umbraculifera': ('Anton Kerner von Marilaun, Pflanzenleben', '1913', 'A palmeira em flor, no Sri Lanka'),
 'Inga edulis': ('Paul Taubert, Die natürlichen Pflanzenfamilien', '1891', ''),
 'Vachellia seyal': ('Paul Taubert, Die natürlichen Pflanzenfamilien', '1891', 'Sob o nome antigo Acacia seyal'),
 'Byrsonima crassifolia': ('Jean-Baptiste Aublet, Histoire des plantes de la Guiane françoise', '1775', 'Sob o nome antigo Malpighia crassifolia'),
 'Carica papaya': (D, '1821', ''),
 'Roystonea oleracea': (D, '1827', ''),
 'Spondias mombin': ('Icones plantarum medico-oeconomico-technologicarum', '1804', ''),
 'Talipariti tiliaceum': (D, '1822', ''),
 'Hura crepitans': (D, '1822', ''),
 'Schinus terebinthifolia': ('Georg Marcgrave, Historia naturalis Brasiliae', '1648', ''),
 'Khaya senegalensis': (D, '1828', 'Com o nome antigo de acajou bâtard'),
}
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
