/* Atlas Botânico — funciona sem internet depois da primeira visita */
const VERSAO = "atlasbot-b50e8be448";
const IMGCACHE = "atlasbot-img";
const ESSENCIAIS = ["./", "app.js", "data/biomas.js", "data/catalogo.js", "data/colecoes.js", "data/conteudo.js", "data/embrapa.js", "data/extras.js", "data/fichas.js", "data/imagens.js", "data/medicinal.js", "data/wiki.js", "estilo.css", "fonts/atkinson-hyperlegible-latin-400-italic.woff2", "fonts/atkinson-hyperlegible-latin-400-normal.woff2", "fonts/atkinson-hyperlegible-latin-700-normal.woff2", "fonts/fraunces-latin-wght-italic.woff2", "fonts/fraunces-latin-wght-normal.woff2", "icones/apple-180.png", "icones/icone-192.png", "icones/icone-512.png", "icones/icone.svg", "icones/mascaravel-512.png", "index.html", "manifest.webmanifest", "data/arquivos-img.js"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ESSENCIAIS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO && k !== IMGCACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  const ehImg = url.pathname.includes("/img/");
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(r => r || fetch(req).then(resp => {
    if (resp.ok) { const cp = resp.clone(); caches.open(ehImg ? IMGCACHE : VERSAO).then(c => c.put(req, cp)); }
    return resp;
  }).catch(() => ehImg ? Response.error() : caches.match("./"))));
});
