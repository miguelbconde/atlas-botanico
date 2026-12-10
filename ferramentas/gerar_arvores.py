"""Gera as imagens 'A árvore inteira' (img/arv/) e as entradas arv-<id> em data/imagens.js.
Uso: python3 ferramentas/gerar_arvores.py <manifesto.json> <pasta-base-das-fontes>
O manifesto liga cada planta (id do catálogo) a um arquivo do Wikimedia Commons, com créditos e recorte opcional.
"""
import json, os, sys, urllib.parse
from PIL import Image
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
man = json.load(open(sys.argv[1])); base = sys.argv[2]
p_img = os.path.join(RAIZ, "data/imagens.js")
s = open(p_img, encoding="utf-8").read(); pre = s[: s.index("=") + 1]
IMG = json.loads(s[s.index("=") + 1:].strip().rstrip(";"))
os.makedirs(os.path.join(RAIZ, "img/arv"), exist_ok=True)
feitos = 0
for pid, v in man.items():
    src = os.path.join(base, v["src"])
    if not os.path.exists(src): continue
    im = Image.open(src).convert("RGB")
    if v.get("crop"):
        a, b, c, d = v["crop"]; W, H = im.size
        im = im.crop((int(a * W), int(b * H), int(c * W), int(d * H)))
    def salva(img, nome, maxw, maxh, q):
        img = img.copy(); img.thumbnail((maxw, maxh), Image.LANCZOS)
        img.save(os.path.join(RAIZ, nome), "WEBP", quality=q, method=6); return img.size
    gw, gh = salva(im, f"img/arv/{pid}.webp", 1000, 1400, 80)
    pw, ph = salva(im, f"img/arv/{pid}-p.webp", 800, 560, 74)
    zw, zh = salva(im, f"img/arv/{pid}-z.webp", 1920, 2600, 82)
    IMG["arv-" + pid] = {"g": f"img/arv/{pid}.webp", "gw": gw, "gh": gh, "p": f"img/arv/{pid}-p.webp", "pw": pw, "ph": ph,
        "z": f"img/arv/{pid}-z.webp", "zw": zw, "zh": zh, "autor": v["autor"], "ano": v["ano"], "legenda": v["legenda"],
        "licenca": v["licenca"], "fonte": "https://commons.wikimedia.org/wiki/File:" + urllib.parse.quote(v["file"].replace(" ", "_"))}
    feitos += 1
# tira entradas de árvores que saíram do manifesto
for k in [k for k in IMG if k.startswith("arv-") and k[4:] not in man]: del IMG[k]
open(p_img, "w", encoding="utf-8").write(pre + json.dumps(IMG, ensure_ascii=False, separators=(",", ":")) + ";\n")
print("árvores:", feitos)
