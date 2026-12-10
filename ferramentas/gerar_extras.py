"""Gera as pranchas adicionais das fichas (img/ext/) — entradas ext-<chave> em data/imagens.js e o índice data/extras.js.
Uso: python3 ferramentas/gerar_extras.py <manifesto.json> <pasta-base-das-fontes>
Manifesto: {chave: {id, src, file, autor, ano, legenda, licenca, crop?, principal?}}; "id" é o id da planta no catálogo.
Com "principal": true, a imagem vira a prancha principal da ficha (c-<id>, em img/c/) em vez de prancha adicional.
As pranchas se somam à prancha principal da ficha; nada é substituído.
"""
import json, os, sys, urllib.parse
from PIL import Image
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
man = json.load(open(sys.argv[1])); base = sys.argv[2]
p_img = os.path.join(RAIZ, "data/imagens.js")
s = open(p_img, encoding="utf-8").read(); pre = s[: s.index("=") + 1]
IMG = json.loads(s[s.index("=") + 1:].strip().rstrip(";"))
os.makedirs(os.path.join(RAIZ, "img/ext"), exist_ok=True)
EXTRAS = {}
def apara(im, limiar=70):
    """Tira a moldura escura que alguns escaneamentos trazem (fundo preto em volta do papel)."""
    g = im.convert("L"); W, H = g.size; px = g.load()
    def media_col(x): return sum(px[x, y] for y in range(0, H, 7)) / len(range(0, H, 7))
    def media_lin(y): return sum(px[x, y] for x in range(0, W, 7)) / len(range(0, W, 7))
    a = 0
    while a < W // 6 and media_col(a) < limiar: a += 1
    c = W - 1
    while c > W * 5 // 6 and media_col(c) < limiar: c -= 1
    b = 0
    while b < H // 6 and media_lin(b) < limiar: b += 1
    d = H - 1
    while d > H * 5 // 6 and media_lin(d) < limiar: d -= 1
    m = 4  # pequena folga para dentro, para não sobrar fio escuro
    return im.crop((min(a + m, W), min(b + m, H), max(c - m, 0), max(d - m, 0))) if (a or b or c < W - 1 or d < H - 1) else im
for chave, v in man.items():
    src = os.path.join(base, v["src"])
    if not os.path.exists(src): print("falta", src); continue
    principal = v.get("principal")
    nome = v["id"] if principal else chave.replace("~", "-")
    pasta, pref = ("img/c", "c-") if principal else ("img/ext", "ext-")
    im = Image.open(src).convert("RGB")
    if v.get("apara", True): im = apara(im)
    if v.get("crop"):
        a, b, c, d = v["crop"]; W, H = im.size
        im = im.crop((int(a * W), int(b * H), int(c * W), int(d * H)))
    def salva(img, arq, maxw, maxh, q):
        img = img.copy(); img.thumbnail((maxw, maxh), Image.LANCZOS)
        img.save(os.path.join(RAIZ, arq), "WEBP", quality=q, method=6); return img.size
    gw, gh = salva(im, f"{pasta}/{nome}.webp", 1000, 1400, 80)
    pw, ph = salva(im, f"{pasta}/{nome}-p.webp", 800, 560, 74)
    zw, zh = salva(im, f"{pasta}/{nome}-z.webp", 1920, 2600, 82)
    IMG[pref + nome] = {"g": f"{pasta}/{nome}.webp", "gw": gw, "gh": gh, "p": f"{pasta}/{nome}-p.webp", "pw": pw, "ph": ph,
        "z": f"{pasta}/{nome}-z.webp", "zw": zw, "zh": zh, "autor": v["autor"], "ano": v["ano"], "legenda": v["legenda"],
        "licenca": v["licenca"], "fonte": "https://commons.wikimedia.org/wiki/File:" + urllib.parse.quote(v["file"].replace(" ", "_"))}
    if not principal: EXTRAS.setdefault(v["id"], []).append("ext-" + nome)
validas = {"ext-" + k.replace("~", "-") for k, v in man.items() if not v.get("principal")}
for k in [k for k in IMG if k.startswith("ext-") and k not in validas]: del IMG[k]
open(p_img, "w", encoding="utf-8").write(pre + json.dumps(IMG, ensure_ascii=False, separators=(",", ":")) + ";\n")
open(os.path.join(RAIZ, "data/extras.js"), "w", encoding="utf-8").write(
    "window.EXTRAS=" + json.dumps(EXTRAS, ensure_ascii=False, separators=(",", ":")) + ";\n")
print("pranchas adicionais:", sum(len(x) for x in EXTRAS.values()), "em", len(EXTRAS), "fichas")
