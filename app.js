(function () {
  "use strict";
  const A = window.AMBIENTES, P = window.PLANTAS, H = window.HISTORIA, IMG = window.IMAGENS || {};
  const $ = (s, r = document) => r.querySelector(s);
  const main = $("#conteudo");
  const amb = id => A.find(a => a.id === id);
  const pl = id => P.find(p => p.id === id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- memória local (com proteção) ---------- */
  const guarda = {
    ler(k, pad) { try { const v = localStorage.getItem("atlasbot:" + k); return v === null ? pad : JSON.parse(v); } catch (e) { return pad; } },
    gravar(k, v) { try { localStorage.setItem("atlasbot:" + k, JSON.stringify(v)); } catch (e) {} }
  };
  let favs = guarda.ler("favoritas", []);
  const ajustes = Object.assign({ letra: "normal", tema: "claro", movimento: "normal" }, guarda.ler("ajustes", {}));
  function aplicaAjustes() {
    const h = document.documentElement;
    h.dataset.letra = ajustes.letra; h.dataset.tema = ajustes.tema; h.dataset.movimento = ajustes.movimento;
    const m = $('meta[name="theme-color"]');
    if (m) m.content = ajustes.tema === "escuro" ? "#141a16" : "#e9ede4";
  }
  aplicaAjustes();

  /* ---------- ícones (traço) ---------- */
  const ic = {
    casa: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    paisagem: '<path d="M2 19l6-8 4 5 3-3 7 6z"/><circle cx="17" cy="6" r="2.5"/>',
    folhas: '<path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15z"/><path d="M5 19c4-5 8-8 11-10"/>',
    coracao: '<path d="M12 20s-7-4.5-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.5-9 9-9 9z"/>',
    voltar: '<path d="M15 5l-7 7 7 7"/>',
    seguir: '<path d="M9 5l7 7-7 7"/>',
    lupa: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    mais: '<path d="M12 5v14M5 12h14"/>', menos: '<path d="M5 12h14"/>',
    fechar: '<path d="M6 6l12 12M18 6L6 18"/>',
    pausa: '<path d="M8 5v14M16 5v14"/>', tocar: '<path d="M7 5l12 7-12 7z"/>',
    pino: '<path d="M12 21s-6-6.2-6-11a6 6 0 0 1 12 0c0 4.8-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
    ajustes: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    olho: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
  };
  const svg = (n, extra = "") => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${ic[n]}</svg>`;

  /* ---------- imagens ---------- */
  function imgTag(id, tam = "g", alt = "", extra = "") {
    const im = IMG[id];
    if (!im) return "";
    const src = tam === "p" ? im.p : im.g;
    return `<img src="${src}" alt="${esc(alt)}" width="${tam === "p" ? im.pw : im.gw}" height="${tam === "p" ? im.ph : im.gh}" loading="lazy" decoding="async" ${extra}>`;
  }
  const credito = id => IMG[id] ? `${IMG[id].legenda ? esc(IMG[id].legenda) + ". " : ""}${esc(IMG[id].autor)}${IMG[id].ano ? ", " + esc(IMG[id].ano) : ""}. ${esc(IMG[id].licenca)}.` : "";

  /* ---------- planta do dia ---------- */
  function plantaDoDia() {
    const d = new Date(); const n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5) + d.getFullYear() * 7;
    const com = P.filter(p => IMG[p.id]);
    return com[n % com.length];
  }
  function saudacao() {
    const h = new Date().getHours();
    const s = h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
    const dia = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
    return `${s}. Hoje é ${dia}.`;
  }

  const folhaHerbario = (p, botaoZoom = true) => `
    <figure class="folha-herbario">
      <span class="fita a" aria-hidden="true"></span><span class="fita b" aria-hidden="true"></span>
      ${botaoZoom ? `<button class="prancha" data-lupa="${p.id}" aria-label="Ver a ilustração de ${esc(p.nome)} em tamanho maior">${imgTag(p.id, "g", "Ilustração botânica de " + p.nome, 'loading="eager"')}</button>`
                  : imgTag(p.id, "g", "Ilustração botânica de " + p.nome)}
      <figcaption class="etiqueta">
        <div class="nome">${esc(p.nome)}</div>
        <div class="cientifico">${esc(p.cientifico)}</div>
        <div class="familia">Família das ${esc(p.familia.toLowerCase())}<br>${esc(amb(p.ambiente).nome)}</div>
      </figcaption>
    </figure>`;

  const gradePranchas = lista => `<ul class="pranchas">${lista.map(p => `
      <li><a href="#/planta/${p.id}"><div class="mini">${imgTag(p.id, "p", "")}</div><strong>${esc(p.nome)}</strong><span class="cientifico nota">${esc(p.cientifico)}</span></a></li>`).join("")}</ul>`;

  /* ---------- telas ---------- */
  const telas = {
    inicio() {
      const p = plantaDoDia();
      return {
        titulo: "Atlas Botânico", nav: "inicio", html: `
        <p class="saudacao">${saudacao()}</p>
        <section class="hoje" aria-labelledby="t-hoje">
          <h2 id="t-hoje" class="sr">Planta de hoje</h2>
          <div class="hoje-grade">
            ${folhaHerbario(p)}
            <div>
              <p class="nota" style="margin-top:1rem">A planta de hoje</p>
              <h1>${esc(p.nome)}</h1>
              <p class="resumo">${esc(p.resumo)}</p>
              <a class="botao cheio" href="#/planta/${p.id}">Conhecer esta planta ${svg("seguir")}</a>
            </div>
          </div>
        </section>
        <section class="bloco" aria-labelledby="t-amb">
          <h2 id="t-amb">Passear pelos ambientes</h2>
          ${listaAmbientes()}
        </section>
        <section class="bloco" aria-labelledby="t-mais">
          <h2 id="t-mais">Para ver com calma</h2>
          <div class="linha-botoes">
            <a class="botao" href="#/contemplar">${svg("olho")} Folhear as pranchas</a>
            <a class="botao" href="#/historia">${svg("relogio")} A história das plantas</a>
          </div>
        </section>`
      };
    },
    ambientes() {
      return { titulo: "Ambientes", nav: "ambientes", html: `<h1 style="margin:.8rem 0 1.2rem">Ambientes</h1>
        <p class="abertura">Cada lugar da Terra tem suas plantas. Escolha um ambiente para passear.</p>${listaAmbientes()}` };
    },
    ambiente(id) {
      const a = amb(id); if (!a) return telas.inicio();
      const lista = P.filter(p => p.ambiente === id);
      return {
        titulo: a.nome, nav: "ambientes", cor: a.cor, html: `
        ${voltar()}
        <figure class="paisagem">${imgTag("amb-" + id, "g", "Paisagem: " + a.nome, 'loading="eager"')}
          <figcaption>${credito("amb-" + id)}</figcaption></figure>
        <header class="titulo-ambiente"><h1>${esc(a.nome)}</h1><p>${esc(a.frase)}</p></header>
        <p class="abertura">${esc(a.intro)}</p>
        <section class="bloco"><h2>Como as plantas vivem aqui</h2>
          <ul class="topicos">${a.topicos.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>
        <section class="bloco"><h2>Plantas deste ambiente</h2>${gradePranchas(lista)}</section>`
      };
    },
    planta(id) {
      const p = pl(id); if (!p) return telas.inicio();
      const a = amb(p.ambiente);
      const irmas = P.filter(x => x.ambiente === p.ambiente);
      const i = irmas.indexOf(p);
      const ant = irmas[(i - 1 + irmas.length) % irmas.length], prox = irmas[(i + 1) % irmas.length];
      const fav = favs.includes(p.id);
      return {
        titulo: p.nome, nav: "todas", cor: a.cor, html: `
        ${voltar()}
        ${folhaHerbario(p)}
        <p class="credito">Ilustração: ${credito(p.id)}</p>
        <header class="cabeca-planta"><h1>${esc(p.nome)}</h1><div class="cientifico">${esc(p.cientifico)}</div></header>
        <div class="linha-botoes">
          <button class="botao favorita" data-fav="${p.id}" aria-pressed="${fav}">${svg("coracao")} <span>${fav ? "Está nas favoritas" : "Guardar nas favoritas"}</span></button>
          <button class="botao" data-lupa="${p.id}">${svg("lupa")} Ver a ilustração maior</button>
        </div>
        <p class="resumo">${esc(p.resumo)}</p>
        <p class="onde">${svg("pino")} <span>${esc(p.onde)}. <a href="#/ambiente/${a.id}">Ambiente: ${esc(a.nome.toLowerCase())}</a></span></p>
        <section class="bloco"><h2>Três coisas para saber</h2>
          <ul class="topicos">${p.fatos.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>
        <div class="cartao curiosidade"><h3>Curiosidade</h3><p>${esc(p.curiosidade)}</p></div>
        ${p.brasil ? `<div class="cartao brasil"><h3>No Brasil</h3><p>${esc(p.brasil)}</p></div>` : ""}
        <nav class="vizinhos" aria-label="Outras plantas deste ambiente">
          <a class="botao" href="#/planta/${ant.id}"><small>${svg("voltar")} Anterior</small><b>${esc(ant.nome)}</b></a>
          <a class="botao prox" href="#/planta/${prox.id}"><small>Próxima ${svg("seguir")}</small><b>${esc(prox.nome)}</b></a>
        </nav>`
      };
    },
    todas() {
      const ord = [...P].sort((x, y) => x.nome.localeCompare(y.nome, "pt"));
      return { titulo: "Todas as plantas", nav: "todas", html: `
        <h1 style="margin:.8rem 0 1rem">Todas as plantas</h1>
        <label for="busca" class="nota">Procurar pelo nome</label>
        <input id="busca" class="busca" type="search" placeholder="Por exemplo: café" autocomplete="off">
        <p class="nota" id="contagem" aria-live="polite">${ord.length} plantas, em ordem alfabética.</p>
        <div id="resultado">${gradePranchas(ord)}</div>` };
    },
    favoritas() {
      const lista = favs.map(pl).filter(Boolean);
      return { titulo: "Favoritas", nav: "favoritas", html: `
        <h1 style="margin:.8rem 0 1rem">Minhas favoritas</h1>
        ${lista.length ? gradePranchas(lista) : `<div class="vazio"><p>Você ainda não guardou nenhuma planta.</p>
          <p>Na página de cada planta há um botão <b>Guardar nas favoritas</b>. As plantas guardadas aparecem aqui.</p>
          <a class="botao cheio" href="#/todas">Ver todas as plantas</a></div>`}` };
    },
    historia() {
      return { titulo: "A história das plantas", nav: "inicio", html: `
        ${voltar()}
        <h1 style="margin:.6rem 0 .6rem">A história das plantas</h1>
        <p class="abertura">Uma viagem de 470 milhões de anos, das primeiras plantinhas sobre as pedras até as hortas de hoje.</p>
        <ol class="tempo">${H.map((m, i) => `<li><span class="marco" aria-hidden="true">${i + 1}</span>
          <div class="quando">Há ${esc(m.quando)}</div><h2 style="font-size:1.35rem;margin:.1rem 0 .4rem">${esc(m.titulo)}</h2><p>${esc(m.texto)}</p>
          ${IMG[m.img] ? `<figure>${imgTag(m.img, "p", "")}</figure>` : ""}</li>`).join("")}</ol>` };
    },
    ajustes() {
      const b = (grupo, val, rot, cls = "") => `<button class="${cls}" data-ajuste="${grupo}" data-valor="${val}" aria-pressed="${ajustes[grupo] === val}">${rot}</button>`;
      return { titulo: "Ajustes", nav: "", html: `
        ${voltar()}
        <h1 style="margin:.6rem 0 1.2rem">Ajustes</h1>
        <section class="bloco"><h2>Tamanho da letra</h2><p class="nota">Toque na opção mais confortável. A mudança vale para o app inteiro.</p>
          <div class="escolhas">${b("letra", "normal", "Aa", "a1")}${b("letra", "grande", "Aa", "a2")}${b("letra", "enorme", "Aa", "a3")}</div></section>
        <section class="bloco"><h2>Cores da tela</h2>
          <div class="escolhas">${b("tema", "claro", "Clara")}${b("tema", "escuro", "Escura")}${b("tema", "contraste", "Mais contraste")}</div></section>
        <section class="bloco"><h2>Movimento</h2><p class="nota">Ao passar as pranchas, elas deslizam devagar de uma para outra. Se isso incomodar, escolha Parado.</p>
          <div class="escolhas" style="grid-template-columns:1fr 1fr">${b("movimento", "normal", "Suave")}${b("movimento", "menos", "Parado")}</div></section>
        <section class="bloco"><h2>Ter o atlas na tela do celular</h2>
          ${instalavel ? `<button class="botao cheio" id="instalar">Colocar na tela inicial</button>` :
            `<p>No Android, toque nos três pontinhos do navegador e escolha <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.</p>
             <p>No iPhone ou iPad, toque no botão <b>Compartilhar</b> (o quadrado com a seta para cima) e escolha <b>Adicionar à Tela de Início</b>.</p>`}
          <p class="nota">Depois da primeira visita, o atlas funciona mesmo sem internet.</p></section>
        <section class="bloco"><h2>Sobre o atlas</h2>
          <p>Textos escritos para este atlas. As ilustrações são pranchas botânicas e pinturas antigas em domínio público, reunidas no Wikimedia Commons.</p>
          <a class="botao" href="#/creditos">Ver os créditos das imagens</a></section>` };
    },
    creditos() {
      const itens = Object.entries(IMG).map(([k, v]) => {
        const nome = k.startsWith("amb-") ? "Paisagem: " + (amb(k.slice(4)) || {}).nome : (pl(k) ? pl(k).nome : (k[0].toUpperCase() + k.slice(1)));
        return `<li><b>${esc(nome)}</b> — ${credito(k)} <a href="${esc(v.fonte)}" rel="noopener" target="_blank">Ver original</a></li>`;
      }).join("");
      return { titulo: "Créditos", nav: "", html: `${voltar()}<h1 style="margin:.6rem 0 1rem">Créditos das imagens</h1><ul class="creditos">${itens}</ul>` };
    }
  };

  const listaAmbientes = () => `<ul class="ambientes">${A.map(a => `
    <li><a class="ambiente-faixa" href="#/ambiente/${a.id}" style="--cor:${a.cor}">
      ${imgTag("amb-" + a.id, "p", "")}<div><strong>${esc(a.nome)}</strong><span>${esc(a.frase)}</span></div></a></li>`).join("")}</ul>`;
  const voltar = () => `<button class="botao voltar" data-voltar>${svg("voltar")} Voltar</button>`;

  /* ---------- roteamento ---------- */
  let ultimaRota = null;
  function rota() {
    const partes = location.hash.replace(/^#\/?/, "").split("/");
    const nome = partes[0] || "inicio";
    if (nome === "contemplar") { abreContemplar(); return; }
    fechaCamadas();
    const t = (telas[nome] || telas.inicio)(partes[1]);
    main.innerHTML = t.html;
    main.style.setProperty("--cor", t.cor || "var(--anil)");
    document.title = t.titulo === "Atlas Botânico" ? "Atlas Botânico" : t.titulo + " · Atlas Botânico";
    document.querySelectorAll(".nav a").forEach(a => { if (a.dataset.nav === t.nav) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    if (ultimaRota !== null) { window.scrollTo(0, 0); const h = main.querySelector("h1"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
    ultimaRota = location.hash;
    if (nome === "todas") ligaBusca();
  }
  window.addEventListener("hashchange", rota);

  function ligaBusca() {
    const inp = $("#busca"), res = $("#resultado"), cont = $("#contagem");
    const norm = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    inp.addEventListener("input", () => {
      const q = norm(inp.value.trim());
      const ord = [...P].sort((x, y) => x.nome.localeCompare(y.nome, "pt"))
        .filter(p => !q || norm(p.nome + " " + p.cientifico + " " + p.familia).includes(q));
      res.innerHTML = ord.length ? gradePranchas(ord) : `<div class="vazio"><p>Nenhuma planta com esse nome. Tente escrever só o começo, por exemplo: <b>mang</b>.</p></div>`;
      cont.textContent = q ? `${ord.length} ${ord.length === 1 ? "planta encontrada" : "plantas encontradas"}.` : `${P.length} plantas, em ordem alfabética.`;
    });
  }

  /* ---------- cliques ---------- */
  document.addEventListener("click", e => {
    const t = e.target.closest("button,a"); if (!t) return;
    if (t.hasAttribute("data-voltar")) { if (history.length > 1 && ultimaRota) history.back(); else location.hash = "#/"; }
    else if (t.dataset.fav) {
      const id = t.dataset.fav, ja = favs.includes(id);
      favs = ja ? favs.filter(x => x !== id) : [...favs, id]; guarda.gravar("favoritas", favs);
      t.setAttribute("aria-pressed", !ja); t.querySelector("span").textContent = !ja ? "Está nas favoritas" : "Guardar nas favoritas";
    }
    else if (t.dataset.lupa) abreLupa(t.dataset.lupa);
    else if (t.dataset.ajuste) {
      ajustes[t.dataset.ajuste] = t.dataset.valor; guarda.gravar("ajustes", ajustes); aplicaAjustes();
      t.parentElement.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === t));
    }
    else if (t.id === "instalar" && eventoInstalar) { eventoInstalar.prompt(); eventoInstalar = null; }
  });

  /* ---------- lupa ---------- */
  let camada = null;
  function fechaCamadas() { if (camada) { camada.remove(); camada = null; document.body.style.overflow = ""; clearInterval(relogioSlides); } }
  function abreLupa(id) {
    const p = pl(id), im = IMG[id]; if (!im) return;
    let zoom = 1;
    const div = document.createElement("div");
    div.className = "lupa"; div.setAttribute("role", "dialog"); div.setAttribute("aria-label", "Ilustração ampliada de " + p.nome);
    div.innerHTML = `<div class="area"><img src="${im.g}" alt="Ilustração botânica de ${esc(p.nome)}"></div>
      <div class="controles"><button class="botao" data-z="-">${svg("menos")} Diminuir</button>
      <button class="botao" data-z="+">${svg("mais")} Aumentar</button>
      <button class="botao cheio" data-z="x">${svg("fechar")} Fechar</button></div>`;
    const img = div.querySelector("img");
    const ajusta = () => { const area = div.querySelector(".area"); const base = Math.min(area.clientWidth, area.clientHeight * im.gw / im.gh); img.style.width = Math.round(base * zoom) + "px"; };
    div.addEventListener("click", ev => {
      const b = ev.target.closest("button"); if (!b) return; ev.stopPropagation();
      if (b.dataset.z === "+") zoom = Math.min(zoom * 1.5, 5); else if (b.dataset.z === "-") zoom = Math.max(zoom / 1.5, 1); else { fechaCamadas(); return; }
      ajusta();
    });
    document.body.appendChild(div); document.body.style.overflow = "hidden"; camada = div;
    requestAnimationFrame(ajusta); div.querySelector('[data-z="x"]').focus();
  }

  /* ---------- contemplar: passar as pranchas com o dedo ---------- */
  let relogioSlides = null, ordemCont = null, posCont = 0;
  function abreContemplar() {
    fechaCamadas();
    if (!ordemCont) ordemCont = P.filter(p => IMG[p.id]).sort(() => Math.random() - .5);
    const lista = ordemCont;
    let i = posCont, sozinho = false;
    const div = document.createElement("div");
    div.className = "contemplar"; div.setAttribute("role", "dialog"); div.setAttribute("aria-label", "Contemplar as pranchas");
    div.innerHTML = `<div class="topo-cont"><span><span class="contador" aria-live="polite"></span><span class="dica"> · deslize para os lados</span></span>
        <button class="botao sair" data-c="sair">${svg("fechar")} Sair</button></div>
      <div class="trilho" tabindex="0" aria-label="Pranchas. Passe o dedo para os lados.">${lista.map((p, k) => `
        <figure class="slide"><button class="prancha-cont" data-ficha="${p.id}" aria-label="Abrir a ficha de ${esc(p.nome)}">
          <img src="${k === i ? IMG[p.id].g : ""}" data-src="${IMG[p.id].g}" alt="Ilustração botânica de ${esc(p.nome)}" width="${IMG[p.id].gw}" height="${IMG[p.id].gh}"></button></figure>`).join("")}</div>
      <div class="legenda"></div>
      <div class="controles"><button class="botao" data-c="ant" aria-label="Prancha anterior">${svg("voltar")}</button>
        <button class="botao" data-c="ficha">${svg("folhas")} Ver a ficha</button>
        <button class="botao" data-c="prox" aria-label="Próxima prancha">${svg("seguir")}</button></div>
      <div class="controles baixo"><button class="botao discreto" data-c="sozinho" aria-pressed="false">${svg("tocar")} <span>Passar sozinho</span></button></div>`;
    const trilho = div.querySelector(".trilho"), leg = div.querySelector(".legenda"), cont = div.querySelector(".contador");
    const slides = [...trilho.children];
    const carrega = k => { const im = slides[k] && slides[k].querySelector("img"); if (im && !im.getAttribute("src")) im.src = im.dataset.src; };
    function atualiza() {
      const p = lista[i]; posCont = i;
      leg.innerHTML = `<strong>${esc(p.nome)}</strong><span class="cientifico">${esc(p.cientifico)}</span>`;
      cont.textContent = `${i + 1} de ${lista.length}`;
      [i - 1, i, i + 1, i + 2].forEach(k => carrega((k + lista.length) % lista.length));
    }
    const vai = (k, suave = true) => { i = (k + lista.length) % lista.length; carrega(i); trilho.scrollTo({ left: i * trilho.clientWidth, behavior: suave && ajustes.movimento !== "menos" ? "smooth" : "auto" }); atualiza(); };
    let espera = null;
    trilho.addEventListener("scroll", () => {
      clearTimeout(espera);
      espera = setTimeout(() => { const k = Math.round(trilho.scrollLeft / trilho.clientWidth); if (k !== i) { i = k; atualiza(); reinicia(); div.querySelector('.dica').hidden = true; } }, 80);
    }, { passive: true });
    trilho.addEventListener("keydown", e => { if (e.key === "ArrowRight") vai(i + 1); if (e.key === "ArrowLeft") vai(i - 1); if (e.key === "Enter") location.hash = "#/planta/" + lista[i].id; });
    const reinicia = () => { clearInterval(relogioSlides); if (sozinho) relogioSlides = setInterval(() => vai(i + 1), 10000); };
    div.addEventListener("click", ev => {
      const b = ev.target.closest("button"); if (!b) return;
      if (b.dataset.ficha) { location.hash = "#/planta/" + b.dataset.ficha; return; }
      const c = b.dataset.c;
      if (c === "sair") { posCont = i; fechaCamadas(); history.length > 1 ? history.back() : (location.hash = "#/"); return; }
      if (c === "ficha") { location.hash = "#/planta/" + lista[i].id; return; }
      if (c === "ant") vai(i - 1); if (c === "prox") vai(i + 1);
      if (c === "sozinho") { sozinho = !sozinho; b.setAttribute("aria-pressed", sozinho); b.innerHTML = sozinho ? `${svg("pausa")} <span>Parar</span>` : `${svg("tocar")} <span>Passar sozinho</span>`; }
      reinicia();
    });
    window.addEventListener("resize", () => { if (camada === div) trilho.scrollTo({ left: i * trilho.clientWidth }); });
    document.body.appendChild(div); document.body.style.overflow = "hidden"; camada = div;
    requestAnimationFrame(() => vai(i, false));
  }

  document.addEventListener("keydown", e => { if (e.key === "Escape" && camada) { const era = camada.classList.contains("contemplar"); fechaCamadas(); if (era) history.back(); } });

  /* ---------- instalação e offline ---------- */
  let eventoInstalar = null, instalavel = false;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); eventoInstalar = e; instalavel = true; });
  if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));

  rota();
})();
