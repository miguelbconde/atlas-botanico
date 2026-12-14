(function () {
  "use strict";
  const WIKI = window.WIKI || {};
  const EXTRAS = window.EXTRAS || {};
  const EMBRAPA = window.EMBRAPA || {};
  const IUCN = { LC: ["Pouco preocupante", "Não corre risco no momento."], DD: ["Dados insuficientes", "Ainda não se sabe o bastante para avaliar."], NT: ["Quase ameaçada", "Pode correr risco em breve."], VU: ["Vulnerável", "Corre risco de desaparecer da natureza."], EN: ["Em perigo", "Corre alto risco de desaparecer da natureza."], CR: ["Criticamente em perigo", "Está perto de desaparecer da natureza."], EW: ["Extinta na natureza", "Hoje só sobrevive cultivada."] };
  const B = window.BIOMAS, CAT = window.CATALOGO, FICHAS = window.PLANTAS, H = window.HISTORIA, IMG = window.IMAGENS || {};
  const $ = (s, r = document) => r.querySelector(s);
  const main = $("#conteudo");
  /* outros nomes populares (da Ficha da árvore) entram na procura */
  CAT.forEach(p => { const e = EMBRAPA[p.id]; if (e && e.outros) p.a = [...new Set([...(p.a || []), ...e.outros])]; });
  const porId = new Map(CAT.map(p => [p.id, p]));
  const porNome = new Map(); CAT.forEach(p => { porNome.set(p.c, p); });
  const fichaDe = new Map(FICHAS.map(f => [f.id, f]));
  const EXTRA = window.FICHAS_EXTRA || {};
  CAT.forEach(p => { if (!fichaDe.has(p.id) && EXTRA[p.c]) fichaDe.set(p.id, EXTRA[p.c]); });
  const bio = id => B.find(b => b.id === id);
  /* plantas que estavam repetidas no catálogo e foram unidas: o endereço antigo leva à ficha que ficou */
  const UNIDAS = { "atropa-bella-donna": "atropa-belladonna", "euphorbia-splendens": "euphorbia-milii", "passiflora-caerulea": "passiflora-coerulea", "cinchona-officinalis": "quina", "espeletia-grandiflora": "frailejon" };
  const pl = id => porId.get(UNIDAS[id] || id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const embaralha = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ordAlfa = (x, y) => x.n.localeCompare(y.n, "pt");
  const plural = (n, um, varios) => `${n.toLocaleString("pt-BR")} ${n === 1 ? um : varios}`;
  // gênero e espécie, para casar nomes das listas de plantas típicas
  const casaNome = nome => porNome.get(nome) || CAT.find(p => p.c.startsWith(nome + " ") || p.c === nome);

  /* ---------- memória local (com proteção) ---------- */
  const guarda = {
    ler(k, pad) { try { const v = localStorage.getItem("atlasbot:" + k); return v === null ? pad : JSON.parse(v); } catch (e) { return pad; } },
    gravar(k, v) { try { localStorage.setItem("atlasbot:" + k, JSON.stringify(v)); } catch (e) {} }
  };
  let favs = [...new Set(guarda.ler("favoritas", []).map(id => UNIDAS[id] || id))].filter(id => porId.has(id));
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
    folhas: '<path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15z"/><path d="M5 19c4-5 8-8 11-10"/>',
    coracao: '<path d="M12 20s-7-4.5-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.5-9 9-9 9z"/>',
    voltar: '<path d="M15 5l-7 7 7 7"/>', seguir: '<path d="M9 5l7 7-7 7"/>',
    lupa: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
    mais: '<path d="M12 5v14M5 12h14"/>', menos: '<path d="M5 12h14"/>',
    fechar: '<path d="M6 6l12 12M18 6L6 18"/>',
    pausa: '<path d="M8 5v14M16 5v14"/>', tocar: '<path d="M7 5l12 7-12 7z"/>',
    pino: '<path d="M12 21s-6-6.2-6-11a6 6 0 0 1 12 0c0 4.8-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
    relogio: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    olho: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    termometro: '<path d="M10 14V5a2 2 0 1 1 4 0v9a4 4 0 1 1-4 0z"/>',
    gota: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
    mapa: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
    cruz: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
    alerta: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>',
    colecao: '<path d="M6 3h12v18l-6-4-6 4z"/><path d="M9 8h6M9 11h4"/>',
    arvore: '<path d="M12 21v-6"/><path d="M12 15c-4.5 0-7-2.6-7-5.6 0-2.4 1.8-4 3.6-4.2C9.3 3.4 10.6 2.5 12 2.5s2.7.9 3.4 2.7c1.8.2 3.6 1.8 3.6 4.2 0 3-2.5 5.6-7 5.6z"/><path d="M12 15l-2.5-2.5M12 13l2.5-2.5"/>',
    globo: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>'
  };
  const svg = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[n]}</svg>`;

  /* ---------- imagens ---------- */
  function imgTag(k, tam = "g", alt = "", extra = 'loading="lazy"') {
    const im = IMG[k]; if (!im) return "";
    const p = tam === "p";
    return `<img src="${p ? im.p : im.g}" alt="${esc(alt)}" width="${p ? im.pw : im.gw}" height="${p ? im.ph : im.gh}" decoding="async" ${extra}>`;
  }
  const credito = k => { const v = IMG[k]; if (!v) return ""; return `${v.legenda ? esc(v.legenda) + ". " : ""}${esc(v.autor)}${v.ano ? ", " + esc(v.ano) : ""}. ${esc(v.licenca)}.`; };

  /* ---------- planta do dia ---------- */
  function plantaDoDia() {
    const d = new Date(); const n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5) + d.getFullYear() * 7;
    const lista = CAT.filter(p => IMG[p.i]);
    return lista[(n * 37) % lista.length];
  }
  function saudacao() {
    const h = new Date().getHours();
    const s = h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite";
    const dia = new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" });
    return `${s}. Hoje é ${dia}.`;
  }

  const nomeBiomas = p => p.b.map(bio).filter(Boolean);
  const folhaHerbario = p => {
    const bs = nomeBiomas(p);
    return `
    <figure class="folha-herbario">
      <span class="fita a" aria-hidden="true"></span><span class="fita b" aria-hidden="true"></span>
      <button class="prancha" data-lupa="${p.id}" aria-label="Ampliar a ilustração de ${esc(p.n)}">${imgTag(p.i, "g", "Ilustração botânica de " + p.n, 'loading="eager"')}</button>
      <figcaption class="etiqueta">
        <div class="nome">${esc(p.n)}</div>
        <div class="cientifico">${esc(p.c)}</div>
        <div class="familia">${esc(p.f)}${bs.length ? "<br>" + esc(bs[0].nome) : ""}</div>
      </figcaption>
    </figure>`;
  };

  /* Coleções temáticas */
  const COL = window.COLECOES || [];
  /* Coleção de plantas medicinais, montada a partir de data/medicinal.js */
  const MED = window.MEDICINAL || {}, NIV = window.MEDICINAL_NIVEIS || {};
  const medDe = p => MED[p.c] || null;
  if (Object.keys(MED).length) {
    const curto = t => { const f = t.split(/(?<=[.!?])\s/)[0]; return f.length > 150 ? f.slice(0, 147).replace(/\s\S*$/, "") + "…" : f; };
    const grupo = (nivel, titulo, texto) => ({ titulo, texto, plantas: Object.entries(MED).filter(([, m]) => m.n === nivel)
      .filter(([, m]) => !m.fora).map(([c, m]) => [c, nivel === "remedio" ? "Deu origem a " + curto(m.r).replace(/^./, x => x.toLowerCase()) : curto(m.u)]) });
    COL.push({
      id: "medicinais", nome: "Plantas medicinais", frase: "Só as que têm eficácia reconhecida",
      texto: [
        "Muitos remédios da farmácia nasceram de plantas, e algumas plantas viraram fitoterápicos aprovados. Esta coleção reúne apenas as que têm algum grau de comprovação: as que deram origem a remédios da medicina e as que estão nas listas oficiais da Anvisa.",
        "As plantas mais poderosas costumam ser também as mais venenosas. O que cura é o remédio preparado e dosado, não a planta colhida no quintal."
      ],
      aviso: true,
      fonte: "Anvisa, Instrução Normativa nº 2/2014 (listas de medicamentos fitoterápicos e de produtos tradicionais fitoterápicos de registro simplificado); Ministério da Saúde, Relação Nacional de Medicamentos Essenciais (RENAME), elenco de fitoterápicos.",
      grupos: [
        grupo("remedio", "Deram origem a remédios", "Plantas de onde a medicina tirou substâncias que viraram remédios. Quase todas são venenosas."),
        grupo("fitoterapico", "Fitoterápicos de eficácia reconhecida", NIV.fitoterapico ? NIV.fitoterapico[1] : ""),
        grupo("tradicional", "Uso tradicional reconhecido", NIV.tradicional ? NIV.tradicional[1] : "")
      ]
    });
  }
  const AVISO_MED = `<p class="aviso-med">${svg("alerta")} <span><b>Informação, não receita.</b> Antes de usar qualquer planta ou fitoterápico, converse com seu médico ou farmacêutico, sobretudo se toma outros remédios: plantas também interagem com eles. Nenhuma planta substitui um tratamento.</span></p>`;
  const usoMedicinal = p => {
    const m = medDe(p); if (!m) return "";
    let [rot, expl] = NIV[m.n] || ["", ""];
    if (m.f === "rename") expl = "Faz parte dos fitoterápicos da Relação Nacional de Medicamentos Essenciais, escolhidos pelo Ministério da Saúde por eficácia e segurança.";
    if (m.f === "ema") expl = "Reconhecida pela Agência Europeia de Medicamentos por um longo histórico de uso seguro.";
    const fonte = m.n === "remedio" ? "história da farmacologia" : m.f === "rename" ? "Ministério da Saúde, Relação Nacional de Medicamentos Essenciais (RENAME)"
      : m.f === "ema" ? "Agência Europeia de Medicamentos, monografia de uso tradicional" : "Anvisa, Instrução Normativa nº 2/2014" + (m.sus ? "; Relação Nacional de Medicamentos Essenciais (RENAME)" : "");
    return `<section class="bloco uso-medicinal"><h2>${svg("cruz")} Uso medicinal</h2>
      <p class="selo-med nivel-${m.n}"><b>${esc(rot)}</b>${m.sus ? `<span class="sus">Oferecido pelo SUS</span>` : ""}</p>
      <p class="nota">${esc(expl)}</p>
      ${m.r ? `<p><b>Remédio:</b> ${esc(m.r)}</p>` : ""}
      <p><b>Para que serve:</b> ${esc(m.u)}</p>
      <dl class="med-dados">${m.p ? `<div><dt>Parte usada</dt><dd>${esc(m.p)}</dd></div>` : ""}${m.v ? `<div><dt>Como se usa</dt><dd>${esc(m.v)}</dd></div>` : ""}</dl>
      ${m.c ? `<p class="cuidado-med"><b>Cuidado.</b> ${esc(m.c)}</p>` : ""}
      ${AVISO_MED}
      <p class="nota">Fonte: ${fonte}. <a href="#/colecao/medicinais">Ver todas as plantas medicinais</a></p>
    </section>`;
  };
  const colDe = new Map(); // id da planta -> [{col, nota}]
  COL.forEach(c => c.grupos.forEach(g => g.plantas.forEach(([nome, nota]) => {
    const p = casaNome(nome); if (!p) return;
    if (!colDe.has(p.id)) colDe.set(p.id, []);
    if (!colDe.get(p.id).some(x => x.col === c)) colDe.get(p.id).push({ col: c, nota });
  })));
  const plantasCol = c => { const v = new Set(); return c.grupos.flatMap(g => g.plantas.map(([n]) => casaNome(n))).filter(p => p && !v.has(p.id) && v.add(p.id)); };
  const cartaoColecao = c => {
    const ps = plantasCol(c).filter(p => IMG[p.i]).slice(0, 3);
    return `<li><a class="colecao-cartao" href="#/colecao/${c.id}">
      <span class="mosaico">${ps.map(p => imgTag(p.i, "p", "")).join("")}</span>
      <span class="texto"><b>${esc(c.nome)}</b><span>${esc(c.frase)}</span><small>${plural(plantasCol(c).length, "planta", "plantas")}</small></span></a></li>`;
  };
  const listaColecoes = () => `<ul class="colecoes">${COL.map(cartaoColecao).join("")}</ul>`;
  const nasColecoes = p => {
    const cs = colDe.get(p.id); if (!cs) return "";
    return `<section class="bloco nas-colecoes"><h2>${svg("colecao")} ${cs.length > 1 ? "Nas coleções" : "Na coleção"}</h2><ul>${cs.map(({ col, nota }) =>
      `<li><a href="#/colecao/${col.id}">${esc(col.nome)}</a>${nota ? `<p>${esc(nota)}</p>` : ""}</li>`).join("")}</ul></section>`;
  };

  /* Ficha da árvore: resumo dos dados da coleção Espécies Arbóreas Brasileiras, da Embrapa */
  const fichaArvore = p => {
    const e = EMBRAPA[p.id]; if (!e) return "";
    const linha = (ic, t, v) => v ? `<div><dt>${svg(ic)} ${t}</dt><dd>${esc(v)}</dd></div>` : "";
    return `<section class="bloco ficha-arvore"><h2>${svg("arvore")} Ficha da árvore</h2>
      <dl class="ficha-bioma">
        ${linha("arvore", "Tamanho", e.tam)}${linha("folhas", "Flores", e.flor)}${linha("relogio", "Frutos", e.fruto)}
        ${linha("mapa", "Onde vive", e.onde)}${linha("mais", "Para que serve", e.usos)}${linha("globo", "O nome", e.nome)}
        ${e.outros && e.outros.length ? `<div><dt>${svg("seguir")} Outros nomes</dt><dd>${e.outros.map(esc).join(", ")}</dd></div>` : ""}
      </dl>
      <p class="nota">Resumo feito para o atlas com base em Paulo Ernani Ramalho Carvalho, <i>Espécies Arbóreas Brasileiras</i>, vol. ${e.vol} (Embrapa, ${e.ano}), capítulo ${esc(e.emb)}, p. ${e.pag}.</p></section>`;
  };
  /* pranchas adicionais (por exemplo, da Flora Brasiliensis), mostradas depois da prancha principal */
  const maisPranchas = p => {
    const ks = (EXTRAS[p.id] || []).filter(k => IMG[k]); if (!ks.length) return "";
    return `<section class="mais-pranchas"><h2 class="titulo-retrato">${svg("folhas")} ${ks.length > 1 ? "Outras pranchas" : "Outra prancha"}</h2>
      ${ks.map(k => `<figure><button class="moldura" data-lupa="${p.id}" data-img="${k}" aria-label="Ampliar a prancha: ${esc(p.n)}">${imgTag(k, "g", "Prancha botânica de " + p.n)}</button>
      <figcaption class="credito">${credito(k)}</figcaption></figure>`).join("")}</section>`;
  };
  /* retrato da árvore inteira (gravura ou pintura antiga), quando existe */
  const chaveArvore = p => IMG["arv-" + p.id] ? "arv-" + p.id : null;
  const retratoArvore = p => {
    const k = chaveArvore(p); if (!k) return "";
    return `<figure class="retrato-arvore">
      <figcaption class="titulo-retrato">${svg("arvore")} A árvore inteira</figcaption>
      <button class="moldura" data-lupa="${p.id}" data-img="${k}" aria-label="Ampliar o retrato da árvore: ${esc(p.n)}">${imgTag(k, "g", "A árvore inteira: " + p.n)}</button>
      <p class="credito">${credito(k)}</p></figure>`;
  };
  const cartaoPlanta = p => `<li><a href="#/planta/${p.id}"><div class="mini">${imgTag(p.i, "p", "")}</div><strong>${esc(p.n)}</strong><span class="cientifico nota">${esc(p.c)}</span></a></li>`;
  const gradePranchas = lista => `<ul class="pranchas">${lista.map(cartaoPlanta).join("")}</ul>`;

  /* grade com "mostrar mais" (evita carregar centenas de imagens de uma vez) */
  const LOTE = 24;
  function gradeLotes(lista, idGrade) {
    const primeiros = lista.slice(0, LOTE);
    return `<ul class="pranchas" id="${idGrade}">${primeiros.map(cartaoPlanta).join("")}</ul>
      ${lista.length > LOTE ? `<button class="botao mostrar-mais" data-mais="${idGrade}">Mostrar mais ${Math.min(LOTE, lista.length - LOTE)} plantas</button>` : ""}`;
  }
  const listasPendentes = {};
  function registraLista(id, lista) { listasPendentes[id] = { lista, mostrados: LOTE }; }

  const faixaBioma = b => `<li><a class="ambiente-faixa" href="#/bioma/${b.id}" style="--cor:${b.cor}">
      ${imgTag("bio-" + b.id, "p", "")}<div><strong>${esc(b.nome)}</strong><span>${esc(b.frase)}</span></div></a></li>`;
  const listaBiomas = grupo => `<ul class="ambientes">${B.filter(b => b.grupo === grupo).map(faixaBioma).join("")}</ul>`;
  const voltar = () => `<button class="botao voltar" data-voltar>${svg("voltar")} Voltar</button>`;

  /* ---------- telas ---------- */
  const telas = {
    inicio() {
      const p = plantaDoDia();
      const ficha = fichaDe.get(p.id);
      return { titulo: "Atlas Botânico", nav: "inicio", html: `
        <p class="saudacao">${saudacao()}</p>
        <section class="procura-inicio" role="search" aria-labelledby="t-procura">
          <label for="procura" id="t-procura" class="titulo-procura">${svg("lupa")} Procurar uma planta</label>
          <div class="campo-procura">
            <input id="procura" class="busca" type="search" placeholder="Ex.: ipê, açaí" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-describedby="procura-ajuda" aria-controls="procura-res">
            <button type="button" class="limpa-procura" id="procura-limpa" aria-label="Apagar o que foi escrito" hidden>${svg("fechar")}</button>
          </div>
          <p class="nota" id="procura-ajuda" aria-live="polite">Escreva o nome popular ou o científico. Basta o começo, e acentos não fazem diferença.</p>
          <ul class="procura-res" id="procura-res"></ul>
        </section>
        <section class="hoje" aria-labelledby="t-hoje">
          <h2 id="t-hoje" class="sr">Planta de hoje</h2>
          <div class="hoje-grade">
            ${folhaHerbario(p)}
            <div>
              <p class="nota" style="margin-top:1rem">A planta de hoje</p>
              <h1>${esc(p.n)}</h1>
              <p class="resumo">${esc(ficha ? ficha.resumo : p.nota)}</p>
              <a class="botao cheio" href="#/planta/${p.id}">Conhecer esta planta ${svg("seguir")}</a>
            </div>
          </div>
        </section>
        <section class="bloco" aria-labelledby="t-col">
          <h2 id="t-col">Coleções</h2>
          ${listaColecoes()}
        </section>
        <section class="bloco" aria-labelledby="t-br">
          <h2 id="t-br">Os biomas do Brasil</h2>
          ${listaBiomas("brasil")}
          <a class="botao largo" href="#/biomas">${svg("globo")} Ver também os 14 biomas do mundo</a>
        </section>
        <section class="bloco" aria-labelledby="t-mais">
          <h2 id="t-mais">Para ver com calma</h2>
          <div class="linha-botoes">
            <a class="botao" href="#/contemplar">${svg("olho")} Folhear as pranchas</a>
            <a class="botao" href="#/plantas">${svg("folhas")} As ${CAT.length.toLocaleString("pt-BR")} plantas</a>
            <a class="botao" href="#/arvores">${svg("arvore")} Retratos das árvores</a>
            <a class="botao" href="#/historia">${svg("relogio")} A história das plantas</a>
          </div>
        </section>` };
    },
    colecoes() {
      return { titulo: "Coleções", nav: "inicio", html: `
        ${voltar()}
        <h1 style="margin:.4rem 0 .6rem">Coleções</h1>
        <p class="abertura">Plantas reunidas por lugar ou por tema, para passear pelo atlas de outro jeito.</p>
        ${listaColecoes()}` };
    },
    colecao(id) {
      const c = COL.find(x => x.id === id); if (!c) return telas.colecoes();
      const todas = plantasCol(c);
      const grupo = (g, k) => {
        const ps = g.plantas.map(([n, nota]) => [casaNome(n), nota, n]);
        const com = ps.filter(x => x[0]), sem = ps.filter(x => !x[0]);
        return `<section class="bloco grupo-colecao"><h2>${esc(g.titulo)}</h2>${g.texto ? `<p class="nota">${esc(g.texto)}</p>` : ""}
          <ul class="itens-colecao">${com.map(([p, nota]) => `<li><a href="#/planta/${p.id}">
            <span class="mini">${imgTag(p.i, "p", "", 'loading="lazy"')}</span>
            <span class="txt"><b>${esc(p.n)}</b><i class="cientifico">${esc(p.c)}</i>${nota ? `<span>${esc(nota)}</span>` : ""}</span></a></li>`).join("")}</ul>
          ${sem.length ? `<p class="nota">Também nesta lista, ainda sem prancha no atlas: ${sem.map(x => `<i>${esc(x[2])}</i>`).join(", ")}.</p>` : ""}</section>`;
      };
      return { titulo: c.nome, nav: "inicio", html: `
        <a class="botao voltar" href="#/colecoes">${svg("voltar")} Coleções</a>
        <header class="titulo-ambiente"><p class="selo">Coleção</p><h1>${esc(c.nome)}</h1><p>${esc(c.frase)}</p></header>
        ${c.texto.map(t => `<p class="abertura">${esc(t)}</p>`).join("")}
        ${c.aviso ? AVISO_MED : ""}
        <div class="linha-botoes"><button class="botao" data-folhear-col="${c.id}">${svg("olho")} Folhear as ${todas.length} pranchas</button></div>
        ${c.grupos.map(grupo).join("")}
        <p class="nota fonte-colecao">Fonte: ${esc(c.fonte)}</p>
        <section class="bloco"><h2>Outras coleções</h2><ul class="colecoes">${COL.filter(x => x !== c).map(cartaoColecao).join("")}</ul></section>` };
    },
    biomas() {
      return { titulo: "Biomas", nav: "biomas", html: `
        <h1 style="margin:.8rem 0 .6rem">Biomas</h1>
        <p class="abertura">Bioma é uma grande região com clima, solo e vegetação parecidos. Os biomas do Brasil seguem o mapa do IBGE; os do mundo, a classificação do WWF, usada por cientistas de todo o planeta.</p>
        <section class="bloco"><h2>Os 6 biomas do Brasil</h2>${listaBiomas("brasil")}</section>
        <section class="bloco"><h2>Os 14 biomas do mundo</h2>${listaBiomas("mundo")}</section>` };
    },
    bioma(id) {
      const b = bio(id); if (!b) return telas.biomas();
      const daqui = CAT.filter(p => p.b.includes(id)).sort(ordAlfa);
      const tipicas = b.tipicas.map(casaNome).filter(Boolean);
      const tipicasSem = b.tipicas.filter(n => !casaNome(n));
      const rel = (b.grupo === "brasil" ? b.mundo : b.brasil) || [];
      registraLista("g-bioma", daqui);
      return { titulo: b.nome, nav: "biomas", cor: b.cor, html: `
        ${voltar()}
        <figure class="paisagem">${imgTag("bio-" + id, "g", "Paisagem: " + b.nome, 'loading="eager"')}
          <figcaption>${credito("bio-" + id)}</figcaption></figure>
        <header class="titulo-ambiente"><p class="selo">${b.grupo === "brasil" ? "Bioma brasileiro · IBGE" : "Bioma do mundo · WWF"}</p><h1>${esc(b.nome)}</h1><p>${esc(b.frase)}</p></header>
        <p class="abertura">${esc(b.definicao)}</p>
        <dl class="ficha-bioma">
          ${b.ibge ? `<div><dt>${svg("mapa")} Área</dt><dd>${esc(b.ibge.area)}, ${esc(b.ibge.parte)}</dd></div>` : ""}
          <div><dt>${svg("termometro")} Temperatura</dt><dd>${esc(b.clima.temperatura)}</dd></div>
          <div><dt>${svg("gota")} Chuva</dt><dd>${esc(b.clima.chuva)}</dd></div>
          <div><dt>${svg("pino")} Onde fica</dt><dd><ul>${b.onde.map(o => `<li>${esc(o)}</li>`).join("")}</ul></dd></div>
        </dl>
        <section class="bloco"><h2>A paisagem</h2><p>${esc(b.paisagem)}</p></section>
        <section class="bloco"><h2>Como as plantas vivem aqui</h2>
          <ul class="topicos">${b.adaptacoes.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>
        ${tipicas.length ? `<section class="bloco"><h2>Plantas típicas</h2>${gradePranchas(tipicas)}
          ${tipicasSem.length ? `<p class="nota">Também típicas, ainda sem prancha no atlas: ${tipicasSem.map(n => `<i>${esc(n)}</i>`).join(", ")}.</p>` : ""}</section>` : ""}
        <div class="cartao conservacao"><h3>Conservação</h3><p>${esc(b.conservacao)}</p></div>
        ${rel.length ? `<section class="bloco"><h2>${b.grupo === "brasil" ? "Na classificação mundial" : "No Brasil"}</h2><ul class="ambientes">${rel.map(bio).filter(Boolean).map(faixaBioma).join("")}</ul></section>` : ""}
        ${daqui.length ? `<section class="bloco"><h2>${plural(daqui.length, "planta deste bioma no atlas", "plantas deste bioma no atlas")}</h2>${gradeLotes(daqui, "g-bioma")}</section>` : ""}` };
    },
    planta(id) {
      const p = pl(id); if (!p) return telas.plantas();
      const f = fichaDe.get(p.id);
      const bs = nomeBiomas(p);
      const mesmaFam = CAT.filter(x => x.f === p.f).sort(ordAlfa);
      const i = mesmaFam.indexOf(p);
      const ant = mesmaFam.length > 1 ? mesmaFam[(i - 1 + mesmaFam.length) % mesmaFam.length] : null;
      const prox = mesmaFam.length > 1 ? mesmaFam[(i + 1) % mesmaFam.length] : null;
      const fav = favs.includes(p.id);
      const w = WIKI[p.c] || {};
      return { titulo: p.n, nav: "plantas", cor: bs[0] ? bs[0].cor : null, html: `
        ${voltar()}
        <div class="planta-grade"><div class="lado-prancha">
        ${folhaHerbario(p)}
        <p class="credito">Ilustração: ${credito(p.i)}</p>
        ${maisPranchas(p)}
        ${retratoArvore(p)}
        </div><div class="lado-texto">
        <header class="cabeca-planta"><h1>${esc(p.n)}</h1><div class="cientifico">${esc(p.c)}</div></header>
        <div class="linha-botoes">
          <button class="botao favorita" data-fav="${p.id}" aria-pressed="${fav}">${svg("coracao")} <span>${fav ? "Está nas favoritas" : "Guardar nas favoritas"}</span></button>
          <button class="botao" data-lupa="${p.id}">${svg("lupa")} Ampliar a ilustração</button>
        </div>
        <p class="resumo">${esc(f ? f.resumo : p.nota)}</p>
        <dl class="ficha-bioma">
          <div><dt>${svg("pino")} De onde vem</dt><dd>${esc(p.o)}</dd></div>
          <div><dt>${svg("folhas")} Família</dt><dd><a href="#/plantas/familia/${encodeURIComponent(p.f)}">${esc(p.f)}</a> (${plural(mesmaFam.length, "planta no atlas", "plantas no atlas")})</dd></div>
          ${bs.length ? `<div><dt>${svg("globo")} ${bs.length > 1 ? "Biomas" : "Bioma"}</dt><dd>${bs.map(b => `<a href="#/bioma/${b.id}">${esc(b.nome)}</a>`).join("<br>")}</dd></div>` : ""}
          ${w.x && IUCN[w.x] ? `<div><dt>${svg("folhas")} Conservação</dt><dd><span class="selo-iucn iucn-${w.x}">${IUCN[w.x][0]}</span> ${IUCN[w.x][1]}<br><small class="nota">Lista Vermelha da IUCN</small></dd></div>` : ""}
        </dl>
        ${f ? `<section class="bloco"><h2>Três coisas para saber</h2><ul class="topicos">${f.fatos.map(t => `<li>${esc(t)}</li>`).join("")}</ul></section>
          <div class="cartao curiosidade"><h3>Curiosidade</h3><p>${esc(f.curiosidade)}</p></div>
          ${f.brasil ? `<div class="cartao brasil"><h3>No Brasil</h3><p>${esc(f.brasil)}</p></div>` : ""}` : ""}
        ${fichaArvore(p)}
        ${usoMedicinal(p)}
        ${nasColecoes(p)}
        ${w.t ? `<section class="bloco wiki"><h2>Na Wikipédia</h2>${w.n ? `<p class="nota-atlas"><b>Nota do atlas:</b> ${esc(w.n)}</p>` : ""}<p>${esc(w.t)}</p>
          <p class="nota">${w.a ? "Trecho adaptado do verbete" : "Trecho do verbete"} <a href="${w.u}" target="_blank" rel="noopener">${esc(decodeURIComponent(w.u.split("/wiki/")[1] || "").replace(/_/g, " "))}</a>, da Wikipédia em português, sob licença <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.pt_BR" target="_blank" rel="noopener">CC BY-SA 4.0</a>.</p></section>` : ""}
        ${ant ? `<nav class="vizinhos" aria-label="Outras plantas da mesma família">
          <a class="botao" href="#/planta/${ant.id}"><small>${svg("voltar")} Mesma família</small><b>${esc(ant.n)}</b></a>
          <a class="botao prox" href="#/planta/${prox.id}"><small>Mesma família ${svg("seguir")}</small><b>${esc(prox.n)}</b></a>
        </nav>` : ""}</div></div>` };
    },
    plantas(tipo, valor) {
      const familias = [...new Set(CAT.map(p => p.f))].sort((a, b) => a.localeCompare(b, "pt"));
      const famSel = tipo === "familia" ? decodeURIComponent(valor || "") : "";
      const bioSel = tipo === "bioma" ? valor : "";
      return { titulo: "Plantas", nav: "plantas", html: `
        <h1 style="margin:.8rem 0 .4rem">Plantas</h1>
        <p class="abertura">${CAT.length.toLocaleString("pt-BR")} plantas, cada uma com sua prancha botânica antiga.</p>
        <div class="filtros">
          <label class="campo"><span>Procurar pelo nome</span>
            <input id="busca" class="busca" type="search" placeholder="Por exemplo: café, rosa, orquídea" autocomplete="off"></label>
          <label class="campo"><span>Bioma</span>
            <select id="f-bioma" class="busca"><option value="">Todos os biomas</option>
              <optgroup label="Brasil">${B.filter(b => b.grupo === "brasil").map(b => `<option value="${b.id}" ${b.id === bioSel ? "selected" : ""}>${esc(b.nome)}</option>`).join("")}</optgroup>
              <optgroup label="Mundo">${B.filter(b => b.grupo === "mundo").map(b => `<option value="${b.id}" ${b.id === bioSel ? "selected" : ""}>${esc(b.nome)}</option>`).join("")}</optgroup>
            </select></label>
          <details class="mais-filtros" ${famSel ? "open" : ""}><summary>Mais opções: família e ordem</summary><div class="filtros">
          <label class="campo"><span>Família</span>
            <select id="f-familia" class="busca"><option value="">Todas as famílias</option>${familias.map(f => `<option ${f === famSel ? "selected" : ""}>${esc(f)}</option>`).join("")}</select></label>
          <label class="campo"><span>Ordem</span>
            <select id="f-ordem" class="busca"><option value="alfa">Alfabética</option><option value="sorte">Surpresa</option></select></label>
          </div></details>
        </div>
        <p class="nota" id="contagem" aria-live="polite"></p>
        <div id="resultado"></div>` };
    },
    arvores() {
      const lista = CAT.filter(p => IMG["arv-" + p.id]).sort(ordAlfa);
      return { titulo: "Retratos das árvores", nav: "plantas", html: `
        ${voltar()}<h1 style="margin:.6rem 0 .4rem">Retratos das árvores</h1>
        <p class="abertura">${plural(lista.length, "árvore", "árvores")} vistas por inteiro, em gravuras, litografias e pinturas dos séculos XVI a XIX. Toque em uma para abrir a ficha.</p>
        <ul class="galeria-arvores">${lista.map(p => `<li><a href="#/planta/${p.id}"><div class="quadro">${imgTag("arv-" + p.id, "p", "")}</div>
          <strong>${esc(p.n)}</strong><span class="nota">${esc(IMG["arv-" + p.id].autor.split(",")[0])}${IMG["arv-" + p.id].ano ? ", " + esc(IMG["arv-" + p.id].ano) : ""}</span></a></li>`).join("")}</ul>` };
    },
    favoritas() {
      const lista = favs.map(pl).filter(Boolean);
      return { titulo: "Favoritas", nav: "favoritas", html: `
        <h1 style="margin:.8rem 0 1rem">Minhas favoritas</h1>
        ${lista.length ? gradePranchas(lista) : `<div class="vazio"><p>Você ainda não guardou nenhuma planta.</p>
          <p>Na página de cada planta há um botão <b>Guardar nas favoritas</b>. As plantas guardadas aparecem aqui.</p>
          <a class="botao cheio" href="#/plantas">Ver as plantas</a></div>`}` };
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
          <p class="nota">Na primeira visita, o atlas guarda no aparelho todas as pranchas e textos (cerca de 200 MB). Depois disso, funciona inteiro mesmo sem internet.</p><p class="nota" id="estado-offline" aria-live="polite"></p></section>
        <section class="bloco"><h2>Sobre o atlas</h2>
          <p>Textos escritos para este atlas. Os biomas seguem o IBGE (Brasil) e o WWF (mundo). A “Ficha da árvore” das espécies brasileiras resume dados da coleção <i>Espécies Arbóreas Brasileiras</i>, de Paulo Ernani Ramalho Carvalho (Embrapa). As ilustrações são pranchas botânicas, gravuras e pinturas antigas, em domínio público ou sob licença livre, reunidas no Wikimedia Commons.</p>
          <a class="botao" href="#/creditos">Ver os créditos das imagens</a></section>` };
    },
    creditos() {
      const grupos = {};
      CAT.forEach(p => { const v = IMG[p.i]; if (!v) return; (grupos[v.autor] = grupos[v.autor] || []).push(p); });
      const obras = Object.entries(grupos).sort((a, b) => b[1].length - a[1].length);
      const paisagens = B.filter(b => IMG["bio-" + b.id]);
      const arvores = CAT.filter(p => IMG["arv-" + p.id]).sort(ordAlfa);
      const extras = CAT.filter(p => EXTRAS[p.id]).sort(ordAlfa).flatMap(p => EXTRAS[p.id].filter(k => IMG[k]).map(k => [p, k]));
      return { titulo: "Créditos", nav: "", html: `${voltar()}<h1 style="margin:.6rem 0 1rem">Créditos das imagens</h1>
        <p>As imagens estão em domínio público, salvo as indicadas com licença Creative Commons (com crédito ao acervo de origem). Todas foram reunidas no Wikimedia Commons. Toque em um nome para ver o arquivo original.</p>
        <section class="bloco"><h2>Paisagens dos biomas</h2><ul class="creditos">${paisagens.map(b => `<li><b>${esc(b.nome)}</b> — ${credito("bio-" + b.id)} <a href="${esc(IMG["bio-" + b.id].fonte)}" rel="noopener" target="_blank">original</a></li>`).join("")}</ul></section>
        ${arvores.length ? `<details class="bloco obra"><summary><b>Retratos das árvores</b> — ${plural(arvores.length, "imagem", "imagens")}</summary>
          <ul class="creditos">${arvores.map(p => `<li><a href="${esc(IMG["arv-" + p.id].fonte)}" rel="noopener" target="_blank">${esc(p.n)}</a> — ${credito("arv-" + p.id)}</li>`).join("")}</ul></details>` : ""}
        ${extras.length ? `<details class="bloco obra"><summary><b>Outras pranchas das fichas</b> — ${plural(extras.length, "imagem", "imagens")}</summary>
          <ul class="creditos">${extras.map(([p, k]) => `<li><a href="${esc(IMG[k].fonte)}" rel="noopener" target="_blank">${esc(p.n)}</a> — ${credito(k)}</li>`).join("")}</ul></details>` : ""}
        ${obras.map(([obra, ps]) => `<details class="bloco obra"><summary><b>${esc(obra)}</b> — ${plural(ps.length, "prancha", "pranchas")}</summary>
          <ul class="creditos">${ps.sort(ordAlfa).map(p => `<li><a href="${esc(IMG[p.i].fonte)}" rel="noopener" target="_blank">${esc(p.n)}</a>${IMG[p.i].ano ? ", " + esc(IMG[p.i].ano) : ""}</li>`).join("")}</ul></details>`).join("")}` };
    }
  };

  /* ---------- roteamento ---------- */
  let ultimaRota = null;
  function rota() {
    const partes = location.hash.replace(/^#\/?/, "").split("/");
    let nome = partes[0] || "inicio";
    if (nome === "todas") nome = "plantas";
    if (nome === "ambientes") nome = "biomas";
    if (nome === "contemplar") { abreContemplar(); return; }
    fechaCamadas(); fechaLupa();
    const t = (telas[nome] || telas.inicio)(partes[1], partes[2]);
    main.dataset.tela = nome in telas ? nome : "inicio";
    main.innerHTML = t.html;
    main.style.setProperty("--cor", t.cor || "var(--anil)");
    document.title = t.titulo === "Atlas Botânico" ? "Atlas Botânico" : t.titulo + " · Atlas Botânico";
    document.querySelectorAll(".nav a").forEach(a => { if (a.dataset.nav === t.nav) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    if (ultimaRota !== null) { window.scrollTo(0, 0); const h = main.querySelector("h1"); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
    ultimaRota = location.hash;
    if ($("#busca")) ligaFiltros();
    if ($("#procura")) ligaProcuraInicio();
  }
  window.addEventListener("hashchange", rota);

  /* procura por nome popular, outros nomes ou nome científico, com ordem de relevância */
  const chaveProcura = new Map(CAT.map(p => [p.id, { n: norm(p.n), c: norm(p.c), a: (p.a || []).map(norm), o: norm(p.f + " " + p.o) }]));
  function procura(texto, limite) {
    const q = norm(texto).trim().replace(/\s+/g, " "); if (q.length < 2) return [];
    const ini = (t) => t.startsWith(q) ? 0 : (" " + t).includes(" " + q) || ("-" + t).includes("-" + q) ? 1 : t.includes(q) ? 2 : 9;
    const r = [];
    CAT.forEach(p => {
      const k = chaveProcura.get(p.id);
      let nota = Math.min(ini(k.n), ini(k.c) + 0.5), outro = null;
      k.a.forEach((x, i) => { const v = ini(x) + 0.3; if (v < nota) { nota = v; outro = p.a[i]; } });
      if (nota > 2.5 && k.o.includes(q)) nota = 5;
      if (nota < 9) r.push({ p, nota, outro });
    });
    r.sort((x, y) => x.nota - y.nota || x.p.n.localeCompare(y.p.n, "pt"));
    /* se há nomes que começam com o texto procurado, deixa de fora os que só o contêm no meio */
    const bons = r.filter(x => x.nota < 2), lista = bons.length ? bons : r;
    return limite ? lista.slice(0, limite) : lista;
  }
  function ligaProcuraInicio() {
    const inp = $("#procura"), res = $("#procura-res"), ajuda = $("#procura-ajuda"), limpa = $("#procura-limpa");
    const LIM = 8; let t = null;
    function mostra() {
      const txt = inp.value.trim(); limpa.hidden = !txt;
      if (norm(txt).length < 2) { res.innerHTML = ""; ajuda.textContent = "Escreva o nome popular ou o científico. Basta o começo, e acentos não fazem diferença."; return; }
      const todos = procura(txt), r = todos.slice(0, LIM);
      res.innerHTML = r.map(({ p, outro }) => `<li><a href="#/planta/${p.id}"><span class="mini">${imgTag(p.i, "p", "")}</span><span class="txt"><strong>${esc(p.n)}</strong><span class="cientifico">${esc(p.c)}</span>${outro ? `<span class="nota">também chamada ${esc(outro)}</span>` : ""}</span></a></li>`).join("") +
        (todos.length > LIM ? `<li class="ver-todas"><a href="#/plantas" data-q="${esc(txt)}">Ver as ${todos.length} plantas encontradas ${svg("seguir")}</a></li>` : "");
      ajuda.textContent = todos.length ? `${plural(todos.length, "planta encontrada", "plantas encontradas")}.` : `Nenhuma planta com “${txt}”. Tente só o começo do nome.`;
    }
    inp.addEventListener("input", () => { clearTimeout(t); t = setTimeout(mostra, 120); });
    inp.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); const a = res.querySelector("a"); if (a) { if (a.dataset.q) guarda.gravar("filtros", { q: a.dataset.q }); location.hash = a.getAttribute("href"); } } });
    limpa.addEventListener("click", () => { inp.value = ""; mostra(); inp.focus(); });
    res.addEventListener("click", e => { const a = e.target.closest("a[data-q]"); if (a) guarda.gravar("filtros", { q: a.dataset.q }); });
  }
  function ligaFiltros() {
    const inp = $("#busca"), fb = $("#f-bioma"), ff = $("#f-familia"), fo = $("#f-ordem"), res = $("#resultado"), cont = $("#contagem");
    const salvo = guarda.ler("filtros", {});
    if (!location.hash.includes("/familia/") && !location.hash.includes("/bioma/")) {
      if (salvo.q) inp.value = salvo.q; if (salvo.b) fb.value = salvo.b; if (salvo.f) ff.value = salvo.f;
    }
    let sorte = null;
    function filtra() {
      const q = norm(inp.value.trim());
      const achadas = q ? new Set(procura(inp.value).map(r => r.p.id)) : null;
      let lista = CAT.filter(p => (!fb.value || p.b.includes(fb.value)) && (!ff.value || p.f === ff.value) && (!achadas || achadas.has(p.id)));
      if (fo.value === "sorte") { if (!sorte) sorte = new Map(embaralha(CAT).map((p, i) => [p.id, i])); lista.sort((a, b) => sorte.get(a.id) - sorte.get(b.id)); }
      else lista.sort(ordAlfa);
      guarda.gravar("filtros", { q: inp.value, b: fb.value, f: ff.value });
      registraLista("g-plantas", lista);
      res.innerHTML = lista.length ? gradeLotes(lista, "g-plantas") : `<div class="vazio"><p>Nenhuma planta encontrada.</p><p>Tente escrever só o começo do nome, por exemplo <b>orq</b>, ou escolha "Todos os biomas" e "Todas as famílias".</p><button class="botao" id="limpar">Limpar a procura</button></div>`;
      const filtros = [fb.value && bio(fb.value).nome, ff.value].filter(Boolean).join(", ");
      cont.textContent = `${plural(lista.length, "planta", "plantas")}${filtros ? " em " + filtros : ""}${q ? ` com “${inp.value.trim()}”` : ""}.`;
    }
    let t = null;
    inp.addEventListener("input", () => { clearTimeout(t); t = setTimeout(filtra, 180); });
    [fb, ff, fo].forEach(s => s.addEventListener("change", filtra));
    res.addEventListener("click", e => { if (e.target.id === "limpar") { inp.value = ""; fb.value = ""; ff.value = ""; filtra(); } });
    filtra();
  }

  /* ---------- cliques ---------- */
  document.addEventListener("click", e => {
    const t = e.target.closest("button,a"); if (!t) return;
    if (t.dataset.folhearCol) {
      const c = COL.find(x => x.id === t.dataset.folhearCol); if (!c) return;
      ordemCont = plantasCol(c).filter(p => IMG[p.i]); ordemCont.col = c.id; posCont = 0;
      location.hash = "#/contemplar"; return;
    }
    if (t.matches('a[href="#/contemplar"]') && ordemCont && ordemCont.col) { ordemCont = null; posCont = 0; }
    if (t.hasAttribute("data-voltar")) { if (history.length > 1 && ultimaRota) history.back(); else location.hash = "#/"; }
    else if (t.dataset.mais) {
      const id = t.dataset.mais, reg = listasPendentes[id], ul = document.getElementById(id); if (!reg || !ul) return;
      const novos = reg.lista.slice(reg.mostrados, reg.mostrados + LOTE);
      ul.insertAdjacentHTML("beforeend", novos.map(cartaoPlanta).join(""));
      reg.mostrados += novos.length;
      const resta = reg.lista.length - reg.mostrados;
      if (resta > 0) t.textContent = `Mostrar mais ${Math.min(LOTE, resta)} plantas`; else t.remove();
      const prim = ul.children[reg.mostrados - novos.length]; if (prim) { const a = prim.querySelector("a"); a && a.focus({ preventScroll: true }); }
    }
    else if (t.dataset.fav) {
      const id = t.dataset.fav, ja = favs.includes(id);
      favs = ja ? favs.filter(x => x !== id) : [...favs, id]; guarda.gravar("favoritas", favs);
      t.setAttribute("aria-pressed", !ja); t.querySelector("span").textContent = !ja ? "Está nas favoritas" : "Guardar nas favoritas";
    }
    else if (t.dataset.lupa) abreLupa(t.dataset.lupa, t.dataset.img);
    else if (t.dataset.ajuste) {
      ajustes[t.dataset.ajuste] = t.dataset.valor; guarda.gravar("ajustes", ajustes); aplicaAjustes();
      t.parentElement.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === t));
    }
    else if (t.id === "instalar" && eventoInstalar) { eventoInstalar.prompt(); eventoInstalar = null; }
  });

  /* ---------- lupa ---------- */
  let camada = null;
  function fechaCamadas() { if (camada) { camada.remove(); camada = null; document.body.style.overflow = ""; clearInterval(relogioSlides); } }
  /* lupa: aproximar com dois dedos, roda do mouse ou botões; arrastar com um dedo */
  let lupaAberta = null;
  function fechaLupa() { if (lupaAberta) { lupaAberta.remove(); lupaAberta = null; if (!camada) document.body.style.overflow = ""; } }
  function abreLupa(id, chave) {
    const p = pl(id); if (!p) return; const ehArvore = !!(chave && IMG[chave]); const im = IMG[ehArvore ? chave : p.i]; if (!im) return;
    fechaLupa();
    const div = document.createElement("div");
    div.className = "lupa"; div.setAttribute("role", "dialog"); div.setAttribute("aria-label", "Ilustração ampliada de " + p.n);
    div.innerHTML = `<div class="lupa-topo"><div><strong>${esc(p.n)}</strong><span class="nota dica-lupa">Afaste dois dedos para aproximar. Arraste com um dedo.</span></div>
        <button class="botao cheio" data-z="x">${svg("fechar")} Fechar</button></div>
      <div class="area"><img src="${im.z || im.g}" alt="${ehArvore && chave.startsWith("arv-") ? "A árvore inteira: " : "Ilustração botânica de "}${esc(p.n)}" draggable="false"></div>
      <div class="controles"><button class="botao" data-z="-" aria-label="Afastar">${svg("menos")}</button>
        <button class="botao" data-z="0">Ver inteira</button>
        <button class="botao" data-z="+" aria-label="Aproximar">${svg("mais")}</button></div>`;
    document.body.appendChild(div); document.body.style.overflow = "hidden"; lupaAberta = div;
    const area = div.querySelector(".area"), img = div.querySelector("img"), dica = div.querySelector(".dica-lupa");
    const W = im.zw || im.gw, H = im.zh || im.gh;
    let base = 1, s = 1, x = 0, y = 0;            // s = aproximação (1 = imagem inteira na tela)
    const MAX = 6;
    function medeBase() { base = Math.min(area.clientWidth / W, area.clientHeight / H); }
    function limita() {
      const w = W * base * s, h = H * base * s, aw = area.clientWidth, ah = area.clientHeight;
      x = w <= aw ? (aw - w) / 2 : Math.min(0, Math.max(aw - w, x));
      y = h <= ah ? (ah - h) / 2 : Math.min(0, Math.max(ah - h, y));
    }
    function desenha(suave) {
      limita();
      img.style.transition = suave && ajustes.movimento !== "menos" ? "transform .25s ease" : "none";
      img.style.transform = `translate(${x}px,${y}px) scale(${base * s})`;
    }
    function zoomEm(novo, cx, cy, suave) {   // cx, cy: ponto da tela que fica parado
      novo = Math.min(MAX, Math.max(1, novo));
      const k = novo / s; x = cx - (cx - x) * k; y = cy - (cy - y) * k; s = novo; desenha(suave);
      if (s > 1) dica.hidden = true;
    }
    const centro = () => [area.clientWidth / 2, area.clientHeight / 2];
    img.style.width = W + "px"; img.style.height = H + "px";
    medeBase(); desenha(false);

    /* toques e mouse */
    const pts = new Map(); let ini = null, ultimoToque = 0;
    const pos = e => { const r = area.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    area.addEventListener("pointerdown", e => {
      area.setPointerCapture(e.pointerId); pts.set(e.pointerId, pos(e));
      if (pts.size === 1) {
        const agora = Date.now(), [px, py] = pos(e);
        if (agora - ultimoToque < 300) { zoomEm(s > 1.2 ? 1 : 2.5, px, py, true); ultimoToque = 0; return; }
        ultimoToque = agora;
      }
      ini = { s, x, y, pts: [...pts.values()].map(v => [...v]) };
    });
    area.addEventListener("pointermove", e => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, pos(e));
      const atuais = [...pts.values()];
      if (atuais.length === 1 && ini && ini.pts.length === 1) {
        x = ini.x + atuais[0][0] - ini.pts[0][0]; y = ini.y + atuais[0][1] - ini.pts[0][1]; desenha(false);
      } else if (atuais.length >= 2 && ini && ini.pts.length >= 2) {
        const d0 = Math.hypot(ini.pts[0][0] - ini.pts[1][0], ini.pts[0][1] - ini.pts[1][1]);
        const d1 = Math.hypot(atuais[0][0] - atuais[1][0], atuais[0][1] - atuais[1][1]);
        const m0 = [(ini.pts[0][0] + ini.pts[1][0]) / 2, (ini.pts[0][1] + ini.pts[1][1]) / 2];
        const m1 = [(atuais[0][0] + atuais[1][0]) / 2, (atuais[0][1] + atuais[1][1]) / 2];
        const novo = Math.min(MAX, Math.max(1, ini.s * d1 / d0)), k = novo / ini.s;
        s = novo; x = m1[0] - (m0[0] - ini.x) * k; y = m1[1] - (m0[1] - ini.y) * k; desenha(false);
        if (s > 1) dica.hidden = true;
      }
    });
    const solta = e => { pts.delete(e.pointerId); ini = { s, x, y, pts: [...pts.values()].map(v => [...v]) }; };
    area.addEventListener("pointerup", solta); area.addEventListener("pointercancel", solta);
    area.addEventListener("wheel", e => { e.preventDefault(); const [px, py] = pos(e); zoomEm(s * (e.deltaY < 0 ? 1.15 : 1 / 1.15), px, py, false); }, { passive: false });

    /* botões e teclado */
    div.addEventListener("click", ev => {
      const b = ev.target.closest("button"); if (!b) return; ev.stopPropagation();
      const [cx, cy] = centro();
      if (b.dataset.z === "+") zoomEm(s * 1.6, cx, cy, true);
      else if (b.dataset.z === "-") zoomEm(s / 1.6, cx, cy, true);
      else if (b.dataset.z === "0") zoomEm(1, cx, cy, true);
      else if (b.dataset.z === "x") fechaLupa();
    });
    div.addEventListener("keydown", e => {
      const passo = 80, [cx, cy] = centro();
      if (e.key === "+" || e.key === "=") zoomEm(s * 1.4, cx, cy, true);
      else if (e.key === "-") zoomEm(s / 1.4, cx, cy, true);
      else if (e.key.startsWith("Arrow")) { x += e.key === "ArrowLeft" ? passo : e.key === "ArrowRight" ? -passo : 0; y += e.key === "ArrowUp" ? passo : e.key === "ArrowDown" ? -passo : 0; desenha(true); e.preventDefault(); }
    });
    const aoMudar = () => { if (lupaAberta !== div) return window.removeEventListener("resize", aoMudar); const r = s; medeBase(); s = r; desenha(false); };
    window.addEventListener("resize", aoMudar);
    div.querySelector('[data-z="x"]').focus();
  }

  /* ---------- contemplar: passar as pranchas com o dedo ---------- */
  let relogioSlides = null, ordemCont = null, posCont = 0;
  function abreContemplar() {
    fechaCamadas();
    if (!ordemCont) ordemCont = embaralha(CAT.filter(p => IMG[p.i])).slice(0, 120);
    const lista = ordemCont;
    let i = posCont, sozinho = false;
    const div = document.createElement("div");
    div.className = "contemplar"; div.setAttribute("role", "dialog"); div.setAttribute("aria-label", "Contemplar as pranchas");
    div.innerHTML = `<div class="topo-cont"><span><span class="contador" aria-live="polite"></span><span class="dica"> · deslize para os lados</span></span>
        <button class="botao sair" data-c="sair">${svg("fechar")} Sair</button></div>
      <div class="trilho" tabindex="0" aria-label="Pranchas. Passe o dedo para os lados.">${lista.map((p, k) => `
        <figure class="slide"><button class="prancha-cont" data-ficha="${p.id}" aria-label="Abrir a ficha de ${esc(p.n)}">
          <img src="${k === i ? IMG[p.i].g : ""}" data-src="${IMG[p.i].g}" alt="Ilustração botânica de ${esc(p.n)}" width="${IMG[p.i].gw}" height="${IMG[p.i].gh}"></button></figure>`).join("")}</div>
      <div class="legenda"></div>
      <div class="controles"><button class="botao" data-c="ant" aria-label="Prancha anterior">${svg("voltar")}</button>
        <button class="botao" data-c="ficha">${svg("folhas")} Ficha</button>
        <button class="botao" data-c="lupa">${svg("lupa")} Ampliar</button>
        <button class="botao" data-c="prox" aria-label="Próxima prancha">${svg("seguir")}</button></div>
      <div class="controles baixo"><button class="botao discreto" data-c="sozinho" aria-pressed="false">${svg("tocar")} <span>Passar sozinho</span></button></div>`;
    const trilho = div.querySelector(".trilho"), leg = div.querySelector(".legenda"), cont = div.querySelector(".contador");
    const slides = [...trilho.children];
    const carrega = k => { const im = slides[k] && slides[k].querySelector("img"); if (im && !im.getAttribute("src")) im.src = im.dataset.src; };
    function atualiza() {
      const p = lista[i]; posCont = i;
      leg.innerHTML = `<strong>${esc(p.n)}</strong><span class="cientifico">${esc(p.c)}</span>`;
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
      if (c === "lupa") { sozinho && b.closest(".contemplar").querySelector('[data-c="sozinho"]').click(); abreLupa(lista[i].id); return; }
      if (c === "ant") vai(i - 1); if (c === "prox") vai(i + 1);
      if (c === "sozinho") { sozinho = !sozinho; b.setAttribute("aria-pressed", sozinho); b.innerHTML = sozinho ? `${svg("pausa")} <span>Parar</span>` : `${svg("tocar")} <span>Passar sozinho</span>`; }
      reinicia();
    });
    window.addEventListener("resize", () => { if (camada === div) trilho.scrollTo({ left: i * trilho.clientWidth }); });
    document.body.appendChild(div); document.body.style.overflow = "hidden"; camada = div;
    requestAnimationFrame(() => vai(i, false));
  }

  document.addEventListener("keydown", e => { if (e.key === "Escape" && lupaAberta) { fechaLupa(); return; } if (e.key === "Escape" && camada) { const era = camada.classList.contains("contemplar"); fechaCamadas(); if (era) history.back(); } });

  /* ---------- instalação e offline ---------- */
  let eventoInstalar = null, instalavel = false;
  window.addEventListener("beforeinstallprompt", e => { e.preventDefault(); eventoInstalar = e; instalavel = true; });
  if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));

  /* Guardar todas as pranchas no aparelho, aos poucos, para usar sem internet */
  const offline = { total: (window.ARQ_IMG || []).length, feitas: 0, pronto: false, parado: false };
  const mostraOffline = () => {
    const el = $("#estado-offline"); if (!el) return;
    if (!("caches" in window)) { el.textContent = "Este navegador não permite guardar o atlas no aparelho."; return; }
    if (offline.pronto) el.textContent = "Tudo guardado: o atlas inteiro já funciona sem internet.";
    else if (offline.parado) el.textContent = `Guardadas ${offline.feitas.toLocaleString("pt-BR")} de ${offline.total.toLocaleString("pt-BR")} pranchas. O resto será guardado quando houver internet.`;
    else el.textContent = `Guardando as pranchas no aparelho: ${offline.feitas.toLocaleString("pt-BR")} de ${offline.total.toLocaleString("pt-BR")}. Pode continuar usando o atlas normalmente.`;
  };
  async function guardarTudo() {
    if (!("caches" in window) || !window.ARQ_IMG) return;
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
    const c = await caches.open("atlasbot-img");
    const lista = new Set(window.ARQ_IMG.map(u => new URL(u, location.href).href));
    const ja = new Set((await c.keys()).map(r => r.url.split("?")[0]));
    for (const u of ja) if (!lista.has(u)) c.delete(u).catch(() => {});
    const falta = [...lista].filter(u => !ja.has(u));
    offline.feitas = offline.total - falta.length; mostraOffline();
    let erros = 0, i = 0;
    const trabalhador = async () => {
      while (i < falta.length && erros < 25) {
        const u = falta[i++];
        try { const r = await fetch(u, { cache: "no-store" }); if (r.ok) { await c.put(u, r); offline.feitas++; } else erros++; }
        catch (e) { erros++; }
        if (offline.feitas % 10 === 0) mostraOffline();
      }
    };
    await Promise.all([trabalhador(), trabalhador(), trabalhador()]);
    offline.pronto = offline.feitas >= offline.total; offline.parado = !offline.pronto; mostraOffline();
    if (offline.parado) window.addEventListener("online", () => { offline.parado = false; guardarTudo(); }, { once: true });
  }
  window.addEventListener("load", () => setTimeout(() => guardarTudo().catch(() => {}), 4000));
  window.addEventListener("hashchange", () => setTimeout(mostraOffline, 50));

  rota();
})();
