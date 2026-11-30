import os, sys, hashlib, json
app = sys.argv[1]
arqs = []
for raiz, _, fs in os.walk(app):
    for f in fs:
        p = os.path.relpath(os.path.join(raiz, f), app)
        if p.startswith(("ferramentas/", ".git/")) or p in ("sw.js", "_headers", "README.md", "LEIAME.txt") or p.endswith(".json") or p.endswith(".svg") and "icones" not in p: continue
        arqs.append(p)
arqs.sort()
h = hashlib.sha1()
for p in arqs: h.update(open(os.path.join(app, p), "rb").read())
ver = h.hexdigest()[:10]
essenciais = [p for p in arqs if not p.startswith("img/") and not p.startswith(".") and p != "data/arquivos-img.js"]
imagens = [p for p in arqs if p.startswith("img/")]
# lista de todas as imagens, que a página baixa aos poucos para um cache próprio (não versionado)
open(os.path.join(app, "data/arquivos-img.js"), "w").write("window.ARQ_IMG=" + json.dumps(imagens, separators=(",", ":")) + ";\n")
essenciais.append("data/arquivos-img.js")
sw = f"""/* Atlas Botânico — funciona sem internet depois da primeira visita */
const VERSAO = "atlasbot-{ver}";
const IMGCACHE = "atlasbot-img";
const ESSENCIAIS = {json.dumps(["./"] + essenciais)};
self.addEventListener("install", e => {{
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ESSENCIAIS)).then(() => self.skipWaiting()));
}});
self.addEventListener("activate", e => {{
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO && k !== IMGCACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
}});
self.addEventListener("fetch", e => {{
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  const ehImg = url.pathname.includes("/img/");
  e.respondWith(caches.match(req, {{ ignoreSearch: true }}).then(r => r || fetch(req).then(resp => {{
    if (resp.ok) {{ const cp = resp.clone(); caches.open(ehImg ? IMGCACHE : VERSAO).then(c => c.put(req, cp)); }}
    return resp;
  }}).catch(() => ehImg ? Response.error() : caches.match("./"))));
}});
"""
open(os.path.join(app, "sw.js"), "w").write(sw)
print(ver, len(essenciais), len(imagens))
