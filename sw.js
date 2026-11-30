/* Atlas Botânico — funciona sem internet depois da primeira visita */
const VERSAO = "atlasbot-cea3187641";
const ESSENCIAIS = ["./", "app.js", "data/biomas.js", "data/catalogo.js", "data/conteudo.js", "data/fichas.js", "data/imagens.js", "estilo.css", "fonts/atkinson-hyperlegible-latin-400-italic.woff2", "fonts/atkinson-hyperlegible-latin-400-normal.woff2", "fonts/atkinson-hyperlegible-latin-700-normal.woff2", "fonts/fraunces-latin-wght-italic.woff2", "fonts/fraunces-latin-wght-normal.woff2", "icones/apple-180.png", "icones/icone-192.png", "icones/icone-512.png", "icones/icone.svg", "icones/mascaravel-512.png", "index.html", "manifest.webmanifest"];
const IMAGENS = ["img/b/bio-amazonia-p.webp", "img/b/bio-boreal-p.webp", "img/b/bio-caatinga-p.webp", "img/b/bio-manguezais-p.webp", "img/b/bio-mata-atlantica-p.webp", "img/b/bio-mediterraneo-p.webp", "img/b/bio-pampa-p.webp", "img/b/bio-pantanal-p.webp", "img/b/bio-temperada-campos-p.webp", "img/b/bio-temperada-coniferas-p.webp", "img/b/bio-temperada-folhosas-p.webp", "img/b/bio-tropical-savanas-p.webp", "img/b/bio-tropical-seca-p.webp", "img/b/bio-tundra-p.webp"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSAO).then(async c => {
    await c.addAll(ESSENCIAIS);
    // imagens em pequenos lotes, sem travar a instalação se uma falhar
    for (let i = 0; i < IMAGENS.length; i += 8)
      await Promise.all(IMAGENS.slice(i, i + 8).map(u => c.add(u).catch(() => {})));
  }).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req).then(resp => {
    if (resp.ok) { const cp = resp.clone(); caches.open(VERSAO).then(c => c.put(req, cp)); }
    return resp;
  }).catch(() => caches.match("./"))));
});
