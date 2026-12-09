"""Revisão dos trechos da Wikipédia (data/wiki.js) e de vínculos do catálogo.

Rodar a partir da raiz do repositório:  python3 ferramentas/revisar_wiki.py
Depois: python3 ferramentas/gerar_sw.py .

O que faz:
1. Limpeza geral dos trechos: tira frases marcadas como sem fonte, citações
   entre parênteses, frases burocráticas (autoridade científica, legislação
   portuguesa, "tipo fisionómico").
2. Correções pontuais de erros factuais e de trechos que falam de outra planta.
3. Notas do atlas ("n") quando o verbete usa outro nome popular ou uma família
   antiga, para o leitor não estranhar a diferença em relação à ficha.
4. Une plantas repetidas no catálogo e uniformiza nomes de família.
Trechos alterados ficam marcados com "a": 1 (o app mostra "trecho adaptado").
É idempotente: rodar de novo não muda nada.
"""
import json, re, sys, os

RAIZ = sys.argv[1] if len(sys.argv) > 1 else "."
P_WIKI = os.path.join(RAIZ, "data/wiki.js")
P_CAT = os.path.join(RAIZ, "data/catalogo.js")


def ler(p):
    s = open(p, encoding="utf-8").read()
    pre = s[: s.index("=") + 1]
    return pre, json.loads(s[s.index("=") + 1 :].strip().rstrip(";"))


def gravar(p, pre, obj):
    open(p, "w", encoding="utf-8").write(pre + json.dumps(obj, ensure_ascii=False, separators=(",", ":")) + ";\n")


# --- 1. limpeza geral -------------------------------------------------------
BUROCRACIA = [
    r"Trata-se de uma espécie presente no território português[^.]*\.",
    r"Não se encontra protegida por legislação portuguesa[^.]*\.",
    r",? (e )?(pertencente |enquadrando-se )?(ao|no) tipo fisionómico d[aeo]s? [a-zçáéíóú]+( e d[aeo]s [a-zçáéíóú]+)?(, ou seja, [^.]*)?",
    r"Quanto à sua tipologia fisionómica, [^.]*\.",
    r"\s*\(pt-[A-Z]{2}\??\)\s*",
]


def tirar_autoridade(t):
    """Tira a frase "A autoridade científica da espécie é ..., tendo sido publicada em <obra> <ano>."."""
    i = t.find("A autoridade científica")
    if i < 0:
        return t
    resto = t[i:]
    if "tendo sido" in resto[:120]:
        fim = re.search(r"\b1[5-9]\d\d\)?\.( \d+\.)?|Species Plantarum\.", resto)
    else:
        fim = re.search(r"\.(?=\s+[A-ZÁÉÍÓÚ]|\s*$)", resto[30:])
        fim = fim and type("F", (), {"end": lambda self, e=fim.end() + 30: e})()
    corte = i + fim.end() if fim else len(t)
    return t[:i] + t[corte:]


def limpar(t):
    # frases que a própria Wikipédia marca como sem fonte
    frases = re.split(r"(?<=[.!?\]])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ\"'“])", t)
    marca = re.compile(r"\s*\[care[^\]]*\]?\??")
    # na primeira frase só tira a marca (ela costuma trazer o essencial); nas outras, tira a frase
    frases = [marca.sub("", f) if i == 0 else f for i, f in enumerate(frases)]
    frases = [f for f in frases if not marca.search(f)]
    t = " ".join(frases)
    t = re.sub(r"\s*\([A-Z][a-zé]+ et al[^)]*\)", "", t)
    t = tirar_autoridade(t)
    for r in BUROCRACIA:
        t = re.sub(r, " " if "pt-" in r else "", t)
    t = re.sub(r"(\b[A-Z][a-z]+aceae)\1", r"\1", t)  # "RanunculaceaeRanunculaceae"
    t = re.sub(r"\.\.", ".", t)
    t = re.sub(r"\s+([.,;])", r"\1", t)
    t = re.sub(r"\s{2,}", " ", t).strip()
    return t


# --- 2. correções pontuais ----------------------------------------------------
# chave: nome científico do catálogo; lista de (texto antigo, texto novo)
TROCAS = {
    "Acer saccharum": [("o Carvalho canadense ou bordo-açucareiro", "o bordo-açucareiro")],
    "Arbutus unedo": [("da família das Ericales", "da família das Ericáceas")],
    "Pithecellobium dulce": [(" (Acacia obliquifolia, entre outros sinônimos)", ""), ("do gênero Acacia, pertencente", "pertencente")],
    "Banksia integrifolia": [("Banksia intergrifolia", "Banksia integrifolia"), ("Costa Oeste da Austrália", "costa leste da Austrália")],
    "Crocus vernus": [(" Inclui as espécies Crocus sativus, a fonte do açafrão, e Crocus sativus, cultivado por suas flores.", "")],
    "Cucumis sativus": [(" O pepino é um diurético natural e de grande ajuda na dissolução de cálculos renais. Ele é rico em potássio, que proporciona flexibilidade aos músculos e dá elasticidade às células que compõem a pele. Isso resulta em rejuvenescimento da epiderme, especialmente a do rosto.", "")],
    "Solanum dulcamara": [("é uma espécie de videira de batata do gênero Solanum", "é uma trepadeira do gênero Solanum")],
    "Rumex acetosa": [("é uma planta do género Rumex que cresce no Norte da Península Ibérica.", "é uma planta do género Rumex, comum na Europa e na Ásia.")],
    "Cereus jamacaru": [(", Planta da família das Cactaceae, gênero cactus. Arbustiva", ", é uma planta da família das Cactaceae, arbustiva")],
    "Cola acuminata": [("também conhecida como ervilha-de-pombo, jero ou obi", "também conhecida como jero ou obi")],
    "Prunus persica": [("flores roxas", "flores rosadas"), (", comestíveis e com propriedades aperitivas e digestivas", ", comestíveis"), (" A infusão das folhas e sementes é calmante e as flores são usualmente utilizadas como laxante suave.", "")],
    "Capparis spinosa": [(" Seus frutos, bagas ovais e carnudas, são considerados afrodisíacos.", ""), (", muitas vezes consumido em vinagrete como estimulante do apetite, e já usado na antiga Grécia como calmante", ", muitas vezes conservado em vinagre")],
    "Oxalis acetosella": [("vulgarmente nomeada em Portugal por aleluia, conhecida comumente encontrada na Europa e na Ásia", "chamada em Portugal de aleluia, comum na Europa e na Ásia")],
    "Ribes uva-crispa": [(" É uma das muitas espécies semelhantes no subgênero Grossularia; para as outras espécies relacionadas, ver a página sobre o gênero Ribes.", "")],
    "Aconitum napellus": [(" muito utilizada em fármacos homeopáticos", "")],
    "Sarracenia purpurea": [("ao cientista e botânico canadense, que a divulgou na Europa, o Dr. Jean Antoine Sarracin", "ao médico e botânico Michel Sarrazin, francês radicado no Canadá, que a divulgou na Europa")],
    "Musa × paradisiaca": [("é um plátano de grande porte oriunda da África, chegando", "é uma banana de grande porte, chegando")],
    "Pachyrhizus erosus": [(" No Equador, é conhecida pelo nome de jícama al yacón, uma planta comestível da família das Asteraceae.", "")],
    "Citrus × aurantium": [(", laranja-da-terra ou laranja-kunzite[carece de fontes]?", " ou laranja-da-terra")],
    "Senna occidentalis": [("É a espécide do gênero Senna mais importante do Brasil,[carece de fontes]? estando presente", "Está presente")],
    "Lythrum salicaria": [(" A espécie foi descrita por Lineu e publicada em Species Plantarum 1: 446. 1753., no ano de 1753.", " A espécie foi descrita por Lineu em 1753.")],
    "Senna alexandrina": [("O sene (Cassia angustifolia)", "O sene (Senna alexandrina, antes chamada Cassia angustifolia)")],
}

# trechos que falam de outra planta, de um conjunto de plantas ou estão truncados: saem
TIRAR = {
    "Hypericum perforatum": "página de desambiguação, não fala da planta",
    "Fatsia japonica": "o texto descreve outra planta (a sanguinária-do-japão, Reynoutria japonica)",
    "Gossypium barbadense": "texto truncado e confuso",
    "Citrus hystrix": "o texto descreve um híbrido de cidra e limão, não a combava",
    "Ribes rubrum": "texto truncado (\"planta da espécime das ribesiáceas\")",
}

# --- 3. notas do atlas ----------------------------------------------------------
PAINEIRAS = ("A família das malváceas, a mesma do cacau e do hibisco, inclui hoje o grupo das paineiras "
             "(subfamília Bombacoideae), que antes formava uma família à parte, as bombacáceas.")
NOTAS = {
    "Ceiba pentandra": "Na Wikipédia em português, a sumaúma aparece como “mafumeira”, nome usado em Portugal e na África. " + PAINEIRAS,
    "Bombax ceiba": PAINEIRAS,
    "Adansonia digitata": PAINEIRAS,
    "Digitalis purpurea": "O verbete usa uma classificação antiga (escrofulariáceas). Hoje a dedaleira fica entre as plantagináceas.",
    "Veronica chamaedrys": "O verbete usa uma classificação antiga (escrofulariáceas). Hoje as verônicas ficam entre as plantagináceas.",
    "Hippuris vulgaris": "O verbete usa uma classificação antiga (hipuridáceas). Hoje a planta fica entre as plantagináceas.",
    "Dipsacus fullonum": "O verbete usa uma classificação antiga (dipsacáceas). Hoje o cardo-penteador fica entre as caprifoliáceas.",
    "Viburnum opulus": "O verbete chama a família de adoxáceas; o nome aceito hoje é viburnáceas.",
    "Sambucus nigra": "O verbete chama a família de adoxáceas; o nome aceito hoje é viburnáceas.",
    "Sambucus ebulus": "O verbete usa uma classificação antiga (caprifoliáceas). Hoje os sabugueiros ficam entre as viburnáceas.",
    "Cytinus hypocistis": "O verbete usa uma classificação antiga (rafflesiáceas). Hoje o citino tem família própria, as citináceas.",
    "Aloe arborescens": "O verbete usa um nome antigo para a família (xantorreáceas). Hoje as babosas ficam entre as asfodeláceas.",
    "Hemerocallis fulva": "O verbete usa uma classificação antiga (hemerocalidáceas). Hoje o lírio-de-um-dia fica entre as asfodeláceas.",
    "Convallaria majalis": "O verbete usa uma classificação antiga (convalariáceas). Hoje o lírio-do-vale fica entre as asparagáceas.",
    "Tectona grandis": "O verbete usa uma classificação antiga (verbenáceas). Hoje a teca fica entre as lamiáceas, a família da hortelã.",
    "Sterculia foetida": "O verbete usa uma classificação antiga (esterculiáceas). Hoje o chichá fica entre as malváceas, a família do cacau.",
    "Echium vulgare": "Viperina e língua-de-víbora são nomes da mesma planta.",
    "Brownea grandiceps": "Chapéu-de-sol, sol-da-mata e rosa-da-montanha são nomes da mesma árvore.",
    "Pachyrhizus erosus": "Jícama e jacatupé são nomes da mesma planta.",
    "Annona reticulata": "Vários nomes da lista, como pinha e fruta-do-conde, servem também para a pinha (Annona squamosa), que tem ficha própria no atlas.",
    "Papaver rhoeas": "O trecho fala das papoulas em geral; a desta ficha é a papoula-comum (Papaver rhoeas).",
    "Myrtus communis": "O trecho fala do gênero das murtas; a murta-comum é a principal espécie dele.",
    "Psychopsis papilio": "O verbete ainda usa o nome antigo, Oncidium papilio.",
    "Nerium oleander": "Oleandro e espirradeira são nomes da mesma planta.",
    "Cinchona": "O trecho vale para as quinas em geral, o gênero Cinchona.",
}

# --- 4. catálogo: repetições e nomes de família --------------------------------
# id que sai -> id que fica (os dados da Wikipédia passam para quem fica)
UNIR = {
    "atropa-bella-donna": "atropa-belladonna",
    "euphorbia-splendens": "euphorbia-milii",
    "passiflora-caerulea": "passiflora-coerulea",
    "cinchona-officinalis": "quina",
    "espeletia-grandiflora": "frailejon",
}
RENOMEAR = {"musa-paradisiaca": "Banana-da-terra"}
FAMILIAS = {"Leguminosas": "Fabáceas", "Gramíneas": "Poáceas", "Palmeiras": "Arecáceas"}


def main():
    pw, wiki = ler(P_WIKI)
    pc, cat = ler(P_CAT)
    por_id = {c["id"]: c for c in cat}

    # catálogo
    for velho, novo in UNIR.items():
        if velho not in por_id:
            continue
        cv, cn = por_id[velho], por_id[novo]
        wv, wn = wiki.get(cv["c"]), wiki.setdefault(cn["c"], {})
        if wv:
            for k, v in wv.items():
                wn.setdefault(k, v)
            if cv["c"] != cn["c"]:
                del wiki[cv["c"]]
        if not wn:
            del wiki[cn["c"]]
        cat.remove(cv)
    for i, nome in RENOMEAR.items():
        if i in por_id:
            por_id[i]["n"] = nome
    for c in cat:
        c["f"] = FAMILIAS.get(c["f"], c["f"])

    # trechos
    nomes = {c["c"] for c in cat}
    mud = {"limpos": 0, "trocas": 0, "tirados": 0, "notas": 0}
    for k, w in list(wiki.items()):
        if k not in nomes:
            continue
        if "t" in w:
            t0 = t = w["t"]
            for a, b in TROCAS.get(k, []):
                if a in t:
                    t = t.replace(a, b)
                    mud["trocas"] += 1
            t = limpar(t)
            if t != t0:
                w["t"], w["a"] = t, 1
                mud["limpos"] += 1
            # sobrou só "X é uma espécie de planta com flor pertencente à família Y."
            if len(w["t"]) < 95 and re.fullmatch(r"[^.]*(espécie de planta com flor|uma espécie)[^.]*famíli[^.]*\.", w["t"]):
                TIRAR.setdefault(k, "sobrou só a família, que a ficha já mostra")
        if k in TIRAR and "t" in w:
            for x in ("t", "u", "a"):
                w.pop(x, None)
            mud["tirados"] += 1
        if k in NOTAS and w.get("t"):
            w["n"] = NOTAS[k]
            mud["notas"] += 1
        if not w:
            del wiki[k]

    gravar(P_WIKI, pw, wiki)
    gravar(P_CAT, pc, cat)
    print(mud, "plantas:", len(cat))


if __name__ == "__main__":
    main()
