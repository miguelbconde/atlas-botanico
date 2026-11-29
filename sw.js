/* Atlas Botânico — funciona sem internet depois da primeira visita */
const VERSAO = "atlasbot-5acef22f52";
const ESSENCIAIS = ["./", "app.js", "data/conteudo.js", "data/imagens.js", "estilo.css", "fonts/atkinson-hyperlegible-latin-400-italic.woff2", "fonts/atkinson-hyperlegible-latin-400-normal.woff2", "fonts/atkinson-hyperlegible-latin-700-normal.woff2", "fonts/fraunces-latin-wght-italic.woff2", "fonts/fraunces-latin-wght-normal.woff2", "icones/apple-180.png", "icones/icone-192.png", "icones/icone-512.png", "icones/icone.svg", "icones/mascaravel-512.png", "index.html", "manifest.webmanifest"];
const IMAGENS = ["img/agave-p.webp", "img/agave.webp", "img/alecrim-p.webp", "img/alecrim.webp", "img/amb-aguas-p.webp", "img/amb-aguas.webp", "img/amb-campos-p.webp", "img/amb-campos.webp", "img/amb-desertos-p.webp", "img/amb-desertos.webp", "img/amb-florestas-p.webp", "img/amb-florestas.webp", "img/amb-montanhas-p.webp", "img/amb-montanhas.webp", "img/amb-perto-p.webp", "img/amb-perto.webp", "img/araucaria-p.webp", "img/araucaria.webp", "img/arroz-p.webp", "img/arroz.webp", "img/babosa-p.webp", "img/babosa.webp", "img/banana-p.webp", "img/banana.webp", "img/baoba-p.webp", "img/baoba.webp", "img/buriti-p.webp", "img/buriti.webp", "img/cacau-p.webp", "img/cacau.webp", "img/cafe-p.webp", "img/cafe.webp", "img/cana-p.webp", "img/cana.webp", "img/carvalho-p.webp", "img/carvalho.webp", "img/catleia-p.webp", "img/catleia.webp", "img/cavalinha-p.webp", "img/cavalinha.webp", "img/cha-p.webp", "img/cha.webp", "img/cica-p.webp", "img/cica.webp", "img/dentedeleao-p.webp", "img/dentedeleao.webp", "img/drosera-p.webp", "img/drosera.webp", "img/edelvais-p.webp", "img/edelvais.webp", "img/figoindia-p.webp", "img/figoindia.webp", "img/frailejon-p.webp", "img/frailejon.webp", "img/genciana-p.webp", "img/genciana.webp", "img/ginkgo-p.webp", "img/ginkgo.webp", "img/girassol-p.webp", "img/girassol.webp", "img/goiaba-p.webp", "img/goiaba.webp", "img/ipe-p.webp", "img/ipe.webp", "img/jabuticaba-p.webp", "img/jabuticaba.webp", "img/lavanda-p.webp", "img/lavanda.webp", "img/lepidodendro-p.webp", "img/lepidodendro.webp", "img/lineia-p.webp", "img/lineia.webp", "img/lotus-p.webp", "img/lotus.webp", "img/louro-p.webp", "img/louro.webp", "img/magnolia-p.webp", "img/magnolia.webp", "img/mandioca-p.webp", "img/mandioca.webp", "img/mangue-p.webp", "img/mangue.webp", "img/maracuja-p.webp", "img/maracuja.webp", "img/melocacto-p.webp", "img/melocacto.webp", "img/milfolhas-p.webp", "img/milfolhas.webp", "img/milho-p.webp", "img/milho.webp", "img/musgo-p.webp", "img/musgo.webp", "img/nepenthes-p.webp", "img/nepenthes.webp", "img/oliveira-p.webp", "img/oliveira.webp", "img/papiro-p.webp", "img/papiro.webp", "img/papoula-p.webp", "img/papoula.webp", "img/paubrasil-p.webp", "img/paubrasil.webp", "img/pequi-p.webp", "img/pequi.webp", "img/pinheiro-p.webp", "img/pinheiro.webp", "img/primula-p.webp", "img/primula.webp", "img/quina-p.webp", "img/quina.webp", "img/rododendro-p.webp", "img/rododendro.webp", "img/saguaro-p.webp", "img/saguaro.webp", "img/samambaia-p.webp", "img/samambaia.webp", "img/samambaia2-p.webp", "img/samambaia2.webp", "img/saxifraga-p.webp", "img/saxifraga.webp", "img/seringueira-p.webp", "img/seringueira.webp", "img/sumauma-p.webp", "img/sumauma.webp", "img/tomate-p.webp", "img/tomate.webp", "img/urze-p.webp", "img/urze.webp", "img/vitoriaregia-p.webp", "img/vitoriaregia.webp", "img/welwitschia-p.webp", "img/welwitschia.webp"];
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
