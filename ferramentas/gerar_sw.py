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
essenciais = [p for p in arqs if not p.startswith("img/") and not p.startswith(".")]
imagens = [p for p in arqs if p.startswith("img/") and p.startswith("img/b/") and p.endswith("-p.webp")]  # miniaturas e paisagens; pranchas grandes são guardadas quando abertas
sw = f"""/* Atlas Botânico — funciona sem internet depois da primeira visita */
const VERSAO = "atlasbot-{ver}";
const ESSENCIAIS = {json.dumps(["./"] + essenciais)};
const IMAGENS = {json.dumps(imagens)};
self.addEventListener("install", e => {{
  e.waitUntil(caches.open(VERSAO).then(async c => {{
    await c.addAll(ESSENCIAIS);
    // imagens em pequenos lotes, sem travar a instalação se uma falhar
    for (let i = 0; i < IMAGENS.length; i += 8)
      await Promise.all(IMAGENS.slice(i, i + 8).map(u => c.add(u).catch(() => {{}})));
  }}).then(() => self.skipWaiting()));
}});
self.addEventListener("activate", e => {{
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
}});
self.addEventListener("fetch", e => {{
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.match(req, {{ ignoreSearch: true }}).then(r => r || fetch(req).then(resp => {{
    if (resp.ok) {{ const cp = resp.clone(); caches.open(VERSAO).then(c => c.put(req, cp)); }}
    return resp;
  }}).catch(() => caches.match("./"))));
}});
"""
open(os.path.join(app, "sw.js"), "w").write(sw)
print(ver, len(essenciais), len(imagens))
