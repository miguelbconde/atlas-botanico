/* Uso medicinal no Atlas Botânico.
   Só entram plantas com algum grau de comprovação:
   - "remedio": deu origem a um remédio usado na medicina (substância isolada da planta ou feita a partir dela);
   - "fitoterapico": está na "Lista de medicamentos fitoterápicos de registro simplificado" da Anvisa (IN nº 2/2014),
     em que eficácia e segurança se apoiam em literatura científica;
   - "tradicional": está na "Lista de produtos tradicionais fitoterápicos" da mesma norma, reconhecida por uso longo e seguro.
   sus: true = fitoterápico da Relação Nacional de Medicamentos Essenciais (RENAME), oferecido pelo SUS.
   f: "rename" quando a comprovação vem só da RENAME; "ema" quando vem da monografia da Agência Europeia de Medicamentos.
   Campos: n nível; r remédio que deu origem; u para que se usa; p parte usada; v via; c cuidados. */
window.MEDICINAL = {
  /* ---------- Deram origem a remédios ---------- */
  "Digitalis purpurea": { n: "remedio", r: "Digitoxina e, da espécie parente Digitalis lanata, a digoxina.", u: "Remédios para insuficiência cardíaca e para certas arritmias. O médico inglês William Withering descreveu o uso da dedaleira para o coração em 1785.", p: "Folhas", c: "Planta muito venenosa. A dose que trata é muito próxima da que intoxica: só se usa o remédio, receitado e acompanhado pelo médico." },
  "Digitalis lanata": { n: "remedio", r: "Digoxina, um dos remédios para o coração mais antigos ainda em uso.", u: "Insuficiência cardíaca e controle de certas arritmias, como a fibrilação atrial.", p: "Folhas", c: "Planta muito venenosa. Só se usa o remédio, com receita e acompanhamento médico." },
  "Papaver somniferum": { n: "remedio", r: "Morfina e codeína; da papoula também vem a papaverina.", u: "A morfina continua sendo um dos principais remédios para dor intensa, e a codeína é usada contra dor e tosse.", p: "Látex dos frutos verdes", c: "Substâncias controladas, que causam dependência. Só com receita médica." },
  "Cinchona": { n: "remedio", r: "Quinina e quinidina.", u: "A quinina foi por séculos o grande remédio contra a malária e ainda é usada em casos graves; a quinidina já foi usada no tratamento de arritmias.", p: "Casca do tronco", c: "Em excesso, a quinina causa zumbido, tontura e problemas no coração. Só com orientação médica." },
  "Cinchona calisaya": { n: "remedio", fora: true, r: "Quinina e quinidina.", u: "Uma das quinas de casca mais rica em quinina, cultivada em grandes plantações para abastecer o remédio contra a malária.", p: "Casca do tronco", c: "Só com orientação médica." },
  "Cinchona pubescens": { n: "remedio", fora: true, r: "Quinina e quinidina.", u: "A quina-vermelha, outra fonte da quinina usada contra a malária.", p: "Casca do tronco", c: "Só com orientação médica." },
  "Atropa belladonna": { n: "remedio", r: "Atropina e hiosciamina.", u: "A atropina é usada para acelerar o coração quando ele bate devagar demais, como antídoto de certos venenos e em colírios que dilatam a pupila no exame de vista.", p: "Folhas e raízes", c: "Uma das plantas mais venenosas da Europa: poucos frutos podem matar uma criança. Nunca usar em casa." },
  "Hyoscyamus niger": { n: "remedio", r: "Escopolamina (hioscina) e hiosciamina.", u: "Da escopolamina deriva a butilescopolamina, um dos remédios mais usados contra cólicas; a escopolamina também previne o enjoo de viagem.", p: "Folhas", c: "Planta muito venenosa. Nunca usar em casa." },
  "Catharanthus roseus": { n: "remedio", r: "Vincristina e vimblastina.", u: "Quimioterápicos usados contra leucemias, linfomas e outros cânceres. A vincristina mudou o tratamento da leucemia infantil.", p: "Folhas", c: "Planta tóxica. Os remédios são aplicados só em hospital, por especialistas." },
  "Taxus baccata": { n: "remedio", r: "Docetaxel, produzido a partir de uma substância das folhas do teixo europeu. O paclitaxel, da mesma família, veio do teixo-do-pacífico.", u: "Quimioterápicos usados contra cânceres de mama, de pulmão, de próstata e outros.", p: "Folhas", c: "Quase toda a planta é muito venenosa, menos a polpa vermelha do fruto; a semente dentro dela é tóxica. Nunca usar em casa." },
  "Pilocarpus pennatifolius": { n: "remedio", r: "Pilocarpina, presente nos jaborandis. A fonte comercial é o jaborandi do Maranhão (Pilocarpus microphyllus).", u: "Colírio contra o glaucoma e comprimidos contra a boca seca, por exemplo depois de radioterapia.", p: "Folhas", c: "A planta provoca suor e salivação intensos. Só se usa o remédio, com receita." },
  "Colchicum autumnale": { n: "remedio", r: "Colchicina.", u: "Usada contra crises de gota, contra a febre familiar do Mediterrâneo e contra algumas inflamações do coração.", p: "Sementes e bulbo", c: "Planta muito venenosa, às vezes confundida com o alho-de-urso. A colchicina tem dose segura estreita: só com receita." },
  "Podophyllum peltatum": { n: "remedio", r: "Podofilotoxina, da qual se fazem o etoposídeo e o teniposídeo.", u: "O etoposídeo é um quimioterápico usado contra câncer de pulmão, de testículo e linfomas; a podofilotoxina é usada contra verrugas genitais.", p: "Rizoma", c: "Planta tóxica. Nunca usar em casa." },
  "Erythroxylum coca": { n: "remedio", r: "Cocaína, o primeiro anestésico local da medicina (1884).", u: "Abriu caminho para os anestésicos locais de hoje, como a lidocaína, feitos em laboratório e sem os efeitos da cocaína.", p: "Folhas", c: "A cocaína é droga ilegal e causa dependência; seu uso médico hoje é raríssimo e controlado." },
  "Ephedra distachya": { n: "remedio", r: "Efedrina.", u: "Usada em anestesia para corrigir a pressão que cai demais.", p: "Caules", c: "Acelera o coração e eleva a pressão. Produtos com efedra já causaram mortes e são proibidos em vários países." },
  "Rauvolfia serpentina": { n: "remedio", r: "Reserpina e ajmalina.", u: "A reserpina foi um dos primeiros remédios eficazes contra a pressão alta, nos anos 1950; a ajmalina é usada no diagnóstico de algumas arritmias.", p: "Raízes", c: "A reserpina pode causar depressão e sonolência. Só com orientação médica." },
  "Galanthus nivalis": { n: "remedio", r: "Galantamina.", u: "Remédio usado nos estágios leve e moderado da doença de Alzheimer.", p: "Bulbo", c: "Bulbo tóxico. Só se usa o remédio, com receita." },
  "Physostigma venenosum": { n: "remedio", r: "Fisostigmina, que inspirou remédios como a neostigmina e a rivastigmina.", u: "A fisostigmina é antídoto de certas intoxicações; a rivastigmina, sua descendente, é usada na doença de Alzheimer.", p: "Sementes", c: "Semente muito venenosa, usada antigamente em ordálios na África Ocidental. Nunca usar." },
  "Salix alba": { n: "fitoterapico", sus: true, r: "Salicina, que inspirou o ácido acetilsalicílico, a aspirina (1897).", u: "A casca é fitoterápico reconhecido contra febre, dor e inflamação.", p: "Casca", v: "Oral", c: "Não usar quem tem alergia à aspirina, úlcera no estômago, ou toma anticoagulante." },
  "Filipendula ulmaria": { n: "remedio", r: "Salicilatos; o nome aspirina vem do antigo nome da planta, Spiraea ulmaria.", u: "Das flores se extraiu, em 1839, o ácido salicílico, que deu origem à aspirina.", p: "Flores", c: "Não usar quem tem alergia à aspirina ou toma anticoagulante." },
  "Carapichea ipecacuanha": { n: "remedio", r: "Emetina.", u: "A emetina foi usada contra a disenteria amebiana, e o xarope de ipeca, para provocar vômito em intoxicações; hoje ambos são pouco usados.", p: "Raízes", c: "Tóxica para o coração em doses altas. Não usar em casa." },
  "Coffea arabica": { n: "remedio", r: "Cafeína.", u: "Usada em remédios para dor de cabeça, junto com analgésicos, e para ajudar a respiração de bebês prematuros.", p: "Sementes", c: "Em excesso, causa insônia, palpitações e ansiedade." },
  "Camellia sinensis": { n: "remedio", r: "Teofilina, isolada pela primeira vez das folhas de chá, em 1888.", u: "A teofilina é usada há décadas contra asma e bronquite crônica; hoje é feita em laboratório.", p: "Folhas", c: "A teofilina tem dose segura estreita e interage com muitos remédios: só com receita." },
  "Capsicum annuum": { n: "remedio", r: "Capsaicina.", u: "Cremes e adesivos de capsaicina são usados contra dores de nervos, como as que ficam depois do herpes-zóster.", p: "Frutos", v: "Uso externo", c: "Arde muito: não encostar nos olhos e lavar as mãos depois de usar." },
  "Galega officinalis": { n: "remedio", r: "Galegina, que inspirou a metformina.", u: "A metformina é hoje o remédio mais usado no mundo contra o diabetes tipo 2.", p: "Partes aéreas", c: "A planta em si é tóxica para o gado e pode baixar demais o açúcar do sangue. Não usar em casa." },
  "Duboisia myoporoides": { n: "remedio", r: "Escopolamina e hiosciamina.", u: "É a principal fonte comercial da escopolamina, de onde se faz a butilescopolamina, remédio contra cólicas.", p: "Folhas", c: "Planta venenosa. Nunca usar em casa." },
  "Artemisia annua": { n: "remedio", r: "Artemisinina.", u: "Base dos remédios mais eficazes contra a malária. A cientista chinesa Tu Youyou ganhou o Nobel de Medicina de 2015 pela descoberta.", p: "Folhas", c: "O chá da planta não substitui o remédio contra a malária." },
  "Illicium verum": { n: "remedio", r: "Ácido chiquímico, usado para fabricar o oseltamivir.", u: "O oseltamivir é um antiviral usado contra a gripe.", p: "Frutos", c: "Cuidado para não confundir com o anis-estrelado-do-japão, que é venenoso." },

  /* ---------- Fitoterápicos de eficácia reconhecida (IN 2/2014, lista de medicamentos) ---------- */
  "Aesculus hippocastanum": { n: "fitoterapico", u: "Fragilidade dos vasos capilares e insuficiência venosa, com pernas pesadas e inchadas.", p: "Sementes", v: "Oral", c: "Só em preparados padronizados: a semente crua é tóxica." },
  "Allium sativum": { n: "fitoterapico", u: "Ajuda a tratar colesterol alto e pressão alta leve a moderada, e a prevenir a aterosclerose.", p: "Bulbo", v: "Oral", c: "Pode aumentar o risco de sangramento em quem toma anticoagulante." },
  "Arctostaphylos uva-ursi": { n: "fitoterapico", u: "Infecções urinárias.", p: "Folhas", v: "Oral", c: "Precisa de receita. Uso por pouco tempo." },
  "Centella asiatica": { n: "fitoterapico", u: "Insuficiência venosa das pernas.", p: "Partes aéreas", v: "Oral" },
  "Actaea racemosa": { n: "fitoterapico", u: "Sintomas da menopausa.", p: "Raiz", v: "Oral", c: "Precisa de receita. Há relatos raros de problemas no fígado." },
  "Cynara scolymus": { n: "fitoterapico", sus: true, u: "Má digestão e colesterol alto leve a moderado; estimula a produção de bile.", p: "Folhas", v: "Oral", c: "Não usar com obstrução das vias biliares." },
  "Echinacea purpurea": { n: "fitoterapico", u: "Prevenção e apoio no tratamento de resfriados e de infecções respiratórias e urinárias.", p: "Partes aéreas floridas", v: "Oral", c: "Precisa de receita. Pode dar alergia em quem é alérgico a margaridas." },
  "Ginkgo biloba": { n: "fitoterapico", u: "Tonturas, zumbido e problemas de circulação.", p: "Folhas", v: "Oral", c: "Precisa de receita. Aumenta o risco de sangramento com anticoagulantes, aspirina e outros remédios que afinam o sangue." },
  "Glycine max": { n: "fitoterapico", sus: true, u: "Alívio dos sintomas da menopausa, com as isoflavonas da soja.", p: "Sementes", v: "Oral" },
  "Glycyrrhiza glabra": { n: "fitoterapico", u: "Ajuda no tratamento de úlceras do estômago e do duodeno; também é expectorante.", p: "Raízes", v: "Oral", c: "Eleva a pressão e faz perder potássio: não usar por mais de 6 semanas sem acompanhamento médico, nem com pressão alta." },
  "Hypericum perforatum": { n: "fitoterapico", u: "Depressão leve a moderada.", p: "Partes aéreas", v: "Oral", c: "Precisa de receita. Interage com muitos remédios: tira o efeito de anticoagulantes, de remédios para o coração e de outros. Nunca tomar junto com antidepressivos." },
  "Mentha × piperita": { n: "fitoterapico", sus: true, u: "Expectorante, alivia gases e cólicas; com receita, é usada contra a síndrome do intestino irritável.", p: "Folhas", v: "Oral", c: "Pode piorar a azia de quem tem refluxo." },
  "Panax ginseng": { n: "fitoterapico", u: "Cansaço físico e mental.", p: "Raiz", v: "Oral", c: "Uso máximo de 3 meses. Pode interferir com anticoagulantes e com remédios para diabetes." },
  "Paullinia cupana": { n: "fitoterapico", u: "Estimulante contra cansaço e fraqueza.", p: "Sementes", v: "Oral", c: "Tem cafeína: pode tirar o sono e acelerar o coração." },
  "Pimpinella anisum": { n: "fitoterapico", u: "Expectorante; alivia gases, cólicas e má digestão.", p: "Frutos", v: "Oral" },
  "Piper methysticum": { n: "fitoterapico", u: "Ansiedade e insônia.", p: "Rizoma", v: "Oral", c: "Precisa de receita e não deve passar de 2 meses: pode prejudicar o fígado. Não misturar com álcool nem calmantes." },
  "Plantago ovata": { n: "fitoterapico", sus: true, u: "Prisão de ventre e síndrome do intestino irritável: a casca da semente forma uma fibra que regula o intestino.", p: "Casca das sementes", v: "Oral", c: "Tomar com bastante água e longe dos outros remédios." },
  "Polygala senega": { n: "fitoterapico", u: "Bronquite crônica e faringite, como expectorante.", p: "Raízes", v: "Oral" },
  "Frangula purshiana": { n: "fitoterapico", sus: true, u: "Prisão de ventre ocasional.", p: "Casca", v: "Oral", c: "Laxante forte: não usar por mais de uma semana seguida." },
  "Senna alexandrina": { n: "fitoterapico", u: "Laxante.", p: "Folhas e frutos", v: "Oral", c: "Uso curto. Usado por muito tempo, faz perder potássio e prejudica o intestino." },
  "Serenoa repens": { n: "fitoterapico", u: "Sintomas do aumento benigno da próstata.", p: "Frutos", v: "Oral", c: "Precisa de receita. Não substitui a consulta ao urologista." },
  "Tanacetum parthenium": { n: "fitoterapico", u: "Prevenção da enxaqueca.", p: "Folhas", v: "Oral", c: "Precisa de receita; não usar de forma contínua. Cuidado com anticoagulantes." },
  "Vaccinium myrtillus": { n: "fitoterapico", u: "Fragilidade dos vasos capilares e insuficiência venosa.", p: "Frutos maduros", v: "Oral" },
  "Valeriana officinalis": { n: "fitoterapico", u: "Calmante leve e ajuda no sono, quando a insônia vem da ansiedade.", p: "Raízes", v: "Oral", c: "Precisa de receita. Dá sonolência: cuidado com quedas, ao dirigir e junto com outros calmantes." },
  "Zingiber officinale": { n: "fitoterapico", u: "Prevenção do enjoo de viagem e das náuseas depois de cirurgias.", p: "Rizoma", v: "Oral" },
  "Aloe vera": { n: "fitoterapico", sus: true, f: "rename", u: "O gel das folhas ajuda a cicatrizar queimaduras leves, de 1º e 2º graus, e as causadas por radiação.", p: "Gel das folhas", v: "Uso externo", c: "O suco amarelo da casca da folha é um laxante forte e irritante: não beber." },
  "Schinus terebinthifolia": { n: "fitoterapico", sus: true, f: "rename", u: "Anti-inflamatório, cicatrizante e antisséptico de uso local; no SUS, é oferecida em gel para uso ginecológico.", p: "Casca", v: "Uso externo", c: "Pode dar alergia na pele." },

  /* ---------- Uso tradicional reconhecido (IN 2/2014, lista de produtos tradicionais) ---------- */
  "Arnica montana": { n: "tradicional", u: "Manchas roxas, inchaços e pancadas.", p: "Flores", v: "Uso externo", c: "Só na pele e nunca em feridas abertas. Beber arnica é perigoso." },
  "Calendula officinalis": { n: "tradicional", u: "Ajuda a cicatrizar e a desinflamar a pele.", p: "Flores", v: "Uso externo", c: "Pode dar alergia em quem é alérgico a margaridas." },
  "Eucalyptus globulus": { n: "tradicional", u: "Antisséptico das vias respiratórias e expectorante, em chá ou inalação.", p: "Folhas", v: "Oral e inalação", c: "O óleo essencial puro é tóxico se engolido." },
  "Hamamelis virginiana": { n: "tradicional", u: "Coceira e ardor de hemorroidas; manchas roxas.", p: "Folhas", v: "Uso externo e oral" },
  "Harpagophytum procumbens": { n: "tradicional", sus: true, u: "Dores nas articulações e dor lombar.", p: "Raízes", v: "Oral", c: "Não usar com úlcera no estômago. Cuidado com anticoagulantes." },
  "Matricaria chamomilla": { n: "tradicional", u: "Cólicas e má digestão; na pele, acalma inflamações.", p: "Flores", v: "Oral e uso externo", c: "Pode dar alergia em quem é alérgico a margaridas." },
  "Maytenus ilicifolia": { n: "tradicional", sus: true, u: "Má digestão; ajuda no tratamento de gastrite e úlcera.", p: "Folhas", v: "Oral" },
  "Melissa officinalis": { n: "tradicional", u: "Gases, cólicas e ansiedade leve.", p: "Folhas", v: "Oral", c: "Pode dar sono." },
  "Mikania glomerata": { n: "tradicional", sus: true, u: "Expectorante e broncodilatador, em xaropes contra tosse.", p: "Folhas", v: "Oral", c: "Tem cumarina: cuidado com anticoagulantes. Não usar por muito tempo." },
  "Passiflora edulis": { n: "tradicional", u: "Ansiedade leve.", p: "Folhas e ramos", v: "Oral", c: "Pode dar sono: cuidado junto com outros calmantes." },
  "Passiflora incarnata": { n: "tradicional", f: "ema", u: "Ansiedade leve; é a passiflora mais usada nos fitoterápicos.", p: "Partes aéreas", v: "Oral", c: "Pode dar sono: cuidado junto com outros calmantes." },
  "Peumus boldus": { n: "tradicional", u: "Má digestão e cólicas; estimula a produção de bile.", p: "Folhas", v: "Oral", c: "Não usar por longos períodos nem com obstrução das vias biliares." },
  "Sambucus nigra": { n: "tradicional", u: "Sintomas de gripe e resfriado; solta o catarro.", p: "Flores", v: "Oral", c: "Só as flores: folhas, casca e frutos crus são tóxicos." },
  "Silybum marianum": { n: "tradicional", u: "Proteção do fígado.", p: "Frutos", v: "Oral" },
  "Symphytum officinale": { n: "tradicional", u: "Ajuda a cicatrizar; manchas roxas, inchaços e pancadas.", p: "Raízes", v: "Uso externo", c: "Só na pele, e nunca em feridas abertas, por no máximo 4 a 6 semanas por ano. Beber confrei faz mal ao fígado." },
  "Uncaria tomentosa": { n: "tradicional", sus: true, u: "Anti-inflamatório, usado contra dores nas articulações.", p: "Casca e raiz", v: "Oral" }
};
window.MEDICINAL_NIVEIS = {
  remedio: ["Deu origem a remédio", "Uma substância desta planta, ou feita a partir dela, é remédio da medicina."],
  fitoterapico: ["Fitoterápico de eficácia reconhecida", "Está na lista da Anvisa de fitoterápicos com eficácia e segurança apoiadas em estudos científicos."],
  tradicional: ["Uso tradicional reconhecido", "Está na lista da Anvisa de produtos tradicionais fitoterápicos, aceitos por um longo histórico de uso seguro."]
};
