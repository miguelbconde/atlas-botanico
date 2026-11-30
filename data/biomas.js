/* Biomas — classificação mundial do WWF (Olson et al. 2001; Dinerstein et al. 2017, 14 biomas terrestres)
   e biomas continentais do Brasil segundo o IBGE (Mapa de Biomas e Sistema Costeiro-Marinho, 2019).
   Textos originais. "tipicas" usa nomes científicos; o app liga cada um à ficha, quando ela existe. */
window.BIOMAS = [
  /* ================= MUNDO (WWF) ================= */
  { id: "tropical-umida", grupo: "mundo", ordem: 1, cor: "#2f6b3e",
    nome: "Florestas tropicais e subtropicais úmidas",
    frase: "As florestas mais ricas em espécies do planeta",
    definicao: "Florestas de folhas largas, quase sempre verdes, que crescem onde faz calor o ano todo e chove muito, sem uma estação seca longa.",
    onde: ["Bacia amazônica e Mata Atlântica", "Bacia do Congo e golfo da Guiné", "Sudeste Asiático, Nova Guiné e norte da Austrália", "América Central e Caribe", "Leste de Madagascar"],
    clima: { temperatura: "Entre 20 °C e 30 °C o ano inteiro, com pouca diferença entre as estações", chuva: "Em geral, mais de 2.000 mm por ano, bem distribuídos" },
    paisagem: "Várias camadas de vegetação: árvores emergentes acima de 50 metros, um teto contínuo de copas, um sub-bosque sombreado e um chão escuro, coberto de folhas em decomposição.",
    adaptacoes: [
      "Folhas com ponta comprida, para escorrer a água da chuva.",
      "Raízes em forma de parede (sapopemas), que sustentam troncos altos em solo raso.",
      "Epífitas, como orquídeas e bromélias, que vivem sobre os galhos em busca de luz.",
      "Flores e frutos que nascem no tronco, ao alcance de morcegos e outros animais."
    ],
    tipicas: ["Ceiba pentandra", "Theobroma cacao", "Hevea brasiliensis", "Victoria amazonica", "Cattleya labiata", "Nepenthes", "Musa"],
    conservacao: "Cobrem uma pequena parte das terras emersas, mas abrigam mais da metade das espécies terrestres conhecidas. O desmatamento para pasto, agricultura e madeira é a maior ameaça.",
    brasil: ["amazonia", "mata-atlantica"], img: "bio-tropical-umida" },

  { id: "tropical-seca", grupo: "mundo", ordem: 2, cor: "#8a6a2a",
    nome: "Florestas tropicais e subtropicais secas",
    frase: "Florestas que perdem as folhas para atravessar a seca",
    definicao: "Florestas de regiões quentes com uma estação seca de vários meses. Muitas árvores perdem as folhas na seca e voltam a brotar com as chuvas.",
    onde: ["Oeste do México e América Central", "Chiquitania, na Bolívia, e o vale do rio São Francisco", "Índia e Sudeste Asiático continental", "Oeste de Madagascar", "Nova Caledônia"],
    clima: { temperatura: "Quente o ano todo", chuva: "Chuvas concentradas em uma estação, seguidas de quatro a oito meses secos" },
    paisagem: "Árvores mais baixas e espaçadas que na floresta úmida, de troncos às vezes grossos, que guardam água. Na seca, a mata fica cinzenta; com as primeiras chuvas, verde em poucos dias.",
    adaptacoes: [
      "Perder as folhas na estação seca para não gastar água.",
      "Florescer sem folhas, quando as flores ficam bem visíveis para os polinizadores.",
      "Cascas grossas e troncos que armazenam água.",
      "Sementes que esperam a chuva para germinar."
    ],
    tipicas: ["Handroanthus", "Adansonia digitata", "Tectona grandis", "Santalum album"],
    conservacao: "Estão entre os ecossistemas tropicais mais ameaçados, porque seus solos férteis e o clima favorável atraíram a agricultura há séculos.",
    brasil: ["caatinga", "cerrado"], img: "bio-tropical-seca" },

  { id: "tropical-coniferas", grupo: "mundo", ordem: 3, cor: "#3f6355",
    nome: "Florestas tropicais e subtropicais de coníferas",
    frase: "Pinheiros nas serras dos trópicos",
    definicao: "Florestas dominadas por pinheiros e outras coníferas, em regiões tropicais de clima mais seco ou de altitude, onde o frio das noites e os solos pobres favorecem essas árvores.",
    onde: ["Serras do México e da América Central (florestas de pinheiro e carvalho)", "Cuba e Hispaniola", "Himalaia, Mianmar e Filipinas"],
    clima: { temperatura: "Ameno a fresco, com noites frias nas montanhas", chuva: "Moderada, com estação seca marcada" },
    paisagem: "Pinheiros altos misturados a carvalhos, com sub-bosque de arbustos e capim. Neblina frequente nas encostas.",
    adaptacoes: [
      "Folhas finas como agulhas, que perdem pouca água.",
      "Casca grossa que protege do fogo.",
      "Sementes protegidas em pinhas, que se abrem no tempo seco."
    ],
    tipicas: ["Pinus", "Quercus", "Abies religiosa"],
    conservacao: "As florestas de pinheiro e carvalho do México estão entre as mais ricas em espécies de pinheiros e carvalhos do mundo. A extração de madeira e o fogo frequente são as principais ameaças.",
    brasil: [], img: "bio-tropical-coniferas" },

  { id: "temperada-folhosas", grupo: "mundo", ordem: 4, cor: "#5f7a2e",
    nome: "Florestas temperadas de folhosas e mistas",
    frase: "As florestas das quatro estações",
    definicao: "Florestas de clima temperado, com verão e inverno bem marcados, dominadas por árvores de folhas largas que caem no outono, às vezes misturadas a coníferas.",
    onde: ["Europa ocidental e central", "Leste dos Estados Unidos e sudeste do Canadá", "Leste da China, Coreia e Japão", "Sul do Chile e Nova Zelândia (florestas úmidas temperadas)"],
    clima: { temperatura: "Verões mornos e invernos frios, com geadas", chuva: "Entre 750 mm e 1.500 mm por ano, bem distribuídos" },
    paisagem: "Um teto de carvalhos, faias, bordos ou castanheiros; no chão, uma camada de folhas e muitas flores que aparecem na primavera, antes que as árvores se cubram de folhas.",
    adaptacoes: [
      "Perder as folhas no outono e passar o inverno em repouso.",
      "Flores do chão da mata que brotam cedo, aproveitando a luz antes das folhas das árvores.",
      "Bulbos e rizomas que guardam reservas debaixo da terra.",
      "Sementes grandes, como bolotas e castanhas, espalhadas por esquilos e aves."
    ],
    tipicas: ["Quercus robur", "Fagus sylvatica", "Convallaria majalis", "Anemone nemorosa", "Primula vulgaris", "Hedera helix"],
    conservacao: "Foi o bioma mais transformado pela agricultura e pelas cidades. Na Europa, restam poucas florestas antigas; em muitos lugares, a mata voltou a crescer sobre campos abandonados.",
    brasil: [], img: "bio-temperada-folhosas" },

  { id: "temperada-coniferas", grupo: "mundo", ordem: 5, cor: "#365a4a",
    nome: "Florestas temperadas de coníferas",
    frase: "A casa das árvores mais altas e mais antigas",
    definicao: "Florestas dominadas por coníferas em regiões temperadas, de invernos amenos e úmidos e verões secos, ou em montanhas.",
    onde: ["Costa do Pacífico da América do Norte, do Alasca à Califórnia", "Montanhas Rochosas e Serra Nevada", "Alpes, Cárpatos e montanhas do sul da Europa", "Sul do Japão e montanhas da China"],
    clima: { temperatura: "Invernos frios a amenos e verões frescos", chuva: "De moderada a muito alta; algumas florestas costeiras recebem mais de 3.000 mm por ano" },
    paisagem: "Troncos enormes de sequoias, abetos, cedros e pinheiros; no chão úmido, samambaias e musgos.",
    adaptacoes: [
      "Folhas perenes, que fazem fotossíntese mesmo nos meses frios.",
      "Forma de cone, que deixa a neve escorregar.",
      "Casca muito grossa, como a da sequoia, que resiste ao fogo."
    ],
    tipicas: ["Sequoia sempervirens", "Sequoiadendron giganteum", "Pinus sylvestris", "Abies alba", "Taxus baccata"],
    conservacao: "Aqui estão alguns dos maiores seres vivos do planeta, como as sequoias da Califórnia. A maior parte das florestas antigas foi cortada; o que resta está em parques e reservas.",
    brasil: [], img: "bio-temperada-coniferas" },

  { id: "boreal", grupo: "mundo", ordem: 6, cor: "#3b5a5f",
    nome: "Florestas boreais (taiga)",
    frase: "O grande cinturão de pinheiros do norte",
    definicao: "A maior floresta contínua da Terra: uma faixa de coníferas que atravessa o norte da América, da Europa e da Ásia, entre os campos e as estepes do sul e a tundra do norte.",
    onde: ["Canadá e Alasca", "Escandinávia e Finlândia", "Rússia, da Carélia à Sibéria"],
    clima: { temperatura: "Invernos longos e muito frios, até abaixo de −40 °C; verões curtos e frescos", chuva: "Entre 300 mm e 900 mm por ano, boa parte como neve" },
    paisagem: "Pinheiros, abetos, larícios e bétulas, com chão coberto de musgos, líquens e arbustos de frutinhas silvestres. Muitos lagos e turfeiras.",
    adaptacoes: [
      "Folhas em agulha, cobertas de cera, que resistem ao frio e à seca do inverno.",
      "O larício perde as agulhas no inverno, coisa rara entre as coníferas.",
      "Crescimento rápido no curto verão, com dias muito longos.",
      "Parceria com fungos nas raízes para tirar nutrientes de solos pobres."
    ],
    tipicas: ["Pinus sylvestris", "Picea abies", "Larix", "Betula pendula", "Vaccinium myrtillus", "Linnaea borealis", "Vaccinium vitis-idaea"],
    conservacao: "Guarda uma enorme quantidade de carbono nos solos e turfeiras. Incêndios mais frequentes e o aquecimento do clima estão mudando a floresta.",
    brasil: [], img: "bio-boreal" },

  { id: "tropical-savanas", grupo: "mundo", ordem: 7, cor: "#a8812f",
    nome: "Campos, savanas e matagais tropicais e subtropicais",
    frase: "Capim, árvores espalhadas e fogo",
    definicao: "Paisagens abertas de capim com árvores e arbustos espaçados, em regiões quentes com uma estação seca longa. O fogo e os grandes herbívoros ajudam a manter a vegetação aberta.",
    onde: ["Cerrado, no Brasil, e Llanos da Venezuela e da Colômbia", "Savanas da África, do Sahel ao sul do continente", "Norte da Austrália", "Partes da Índia e do Sudeste Asiático"],
    clima: { temperatura: "Quente o ano todo", chuva: "Entre 500 mm e 1.500 mm por ano, quase toda numa estação chuvosa" },
    paisagem: "Um tapete de capim alto, salpicado de árvores de copa larga e baixa, como acácias e baobás, ou de árvores tortas de casca grossa, como no Cerrado.",
    adaptacoes: [
      "Capins que crescem a partir da base e rebrotam depois do fogo ou do pasto.",
      "Raízes muito profundas que alcançam a água na seca.",
      "Órgãos subterrâneos que guardam reservas e rebrotam depois da queimada.",
      "Espinhos que afastam os herbívoros."
    ],
    tipicas: ["Adansonia digitata", "Caryocar brasiliense", "Vachellia tortilis", "Helianthus annuus"],
    conservacao: "Muitas savanas foram transformadas em pasto e lavoura. O Cerrado brasileiro perdeu cerca de metade da vegetação nativa.",
    brasil: ["cerrado"], img: "bio-tropical-savanas" },

  { id: "temperada-campos", grupo: "mundo", ordem: 8, cor: "#9a8a3a",
    nome: "Campos, savanas e matagais temperados",
    frase: "Mares de capim sob céus largos",
    definicao: "Planícies cobertas de gramíneas e flores, quase sem árvores, em regiões temperadas onde a chuva não basta para uma floresta.",
    onde: ["Pradarias da América do Norte", "Pampas da Argentina, do Uruguai e do Rio Grande do Sul", "Estepes da Ucrânia, do Cazaquistão e da Mongólia", "Veld da África do Sul"],
    clima: { temperatura: "Verões quentes e invernos frios", chuva: "Entre 250 mm e 750 mm por ano" },
    paisagem: "Horizontes abertos de capim que ondula com o vento, pontilhado de flores na primavera e no verão.",
    adaptacoes: [
      "Raízes densas e profundas: a maior parte da planta fica debaixo da terra.",
      "Gemas protegidas junto ao chão, que resistem ao fogo, ao frio e ao pasto.",
      "Folhas estreitas que perdem pouca água."
    ],
    tipicas: ["Helianthus annuus", "Papaver rhoeas", "Achillea millefolium", "Stipa", "Echinacea purpurea"],
    conservacao: "Os solos escuros e férteis fizeram das pradarias e estepes os grandes celeiros do mundo; por isso, restam poucas áreas de campo nativo.",
    brasil: ["pampa"], img: "bio-temperada-campos" },

  { id: "alagados", grupo: "mundo", ordem: 9, cor: "#3e7a73",
    nome: "Campos e savanas inundáveis",
    frase: "Planícies que viram lagos na estação das chuvas",
    definicao: "Grandes planícies cobertas de capim que ficam alagadas parte do ano, pelas cheias dos rios ou pelas chuvas.",
    onde: ["Pantanal, no Brasil, na Bolívia e no Paraguai", "Everglades, na Flórida", "Sudd, no Sudão do Sul", "Delta do Okavango, em Botsuana"],
    clima: { temperatura: "Quente, na maior parte das áreas", chuva: "Estação chuvosa forte, seguida de seca; a água chega também de rios que nascem longe" },
    paisagem: "Campos de capim, lagoas e brejos, com ilhas de árvores e palmeiras nos pontos mais altos.",
    adaptacoes: [
      "Canais de ar por dentro de caules e raízes, que levam oxigênio à parte submersa.",
      "Plantas que flutuam ou que sobem com o nível da água.",
      "Sementes que resistem meses debaixo da água."
    ],
    tipicas: ["Cyperus papyrus", "Eichhornia crassipes", "Victoria amazonica", "Nymphaea"],
    conservacao: "Dependem do ritmo natural das cheias. Barragens, drenagem e queimadas alteram esse ritmo e ameaçam essas áreas.",
    brasil: ["pantanal"], img: "bio-alagados" },

  { id: "montanos", grupo: "mundo", ordem: 10, cor: "#5a6f8a",
    nome: "Campos e matagais de montanha",
    frase: "Ilhas de vida acima das florestas",
    definicao: "Vegetação aberta de capim, arbustos e plantas em almofada que cresce nas montanhas altas, acima do limite das árvores.",
    onde: ["Páramos e punas dos Andes", "Planalto do Tibete e Himalaia", "Montanhas da Etiópia e do leste da África", "Campos de altitude do Brasil"],
    clima: { temperatura: "Frio, com geadas frequentes; nos trópicos, faz frio todas as noites e calor de dia", chuva: "Muito variável: dos páramos encharcados às punas secas" },
    paisagem: "Campos baixos e rochosos, com plantas de folhas prateadas e flores muito coloridas; nos páramos, plantas em roseta que parecem pequenas palmeiras.",
    adaptacoes: [
      "Formas baixas, em almofada ou em roseta, protegidas do vento.",
      "Pelos e folhas prateadas que refletem o sol forte e seguram o calor.",
      "Folhas velhas que ficam presas ao caule, como um casaco.",
      "Muitas espécies que só existem numa única montanha."
    ],
    tipicas: ["Espeletia", "Puya raimondii", "Leontopodium nivale", "Gentiana acaulis", "Saxifraga"],
    conservacao: "Os páramos andinos armazenam água para milhões de pessoas. O aquecimento do clima empurra as plantas para cima, até que não haja mais montanha para subir.",
    brasil: ["mata-atlantica"], img: "bio-montanos" },

  { id: "tundra", grupo: "mundo", ordem: 11, cor: "#6f8088",
    nome: "Tundra",
    frase: "Musgos, líquens e flores no verão curto do Ártico",
    definicao: "Vegetação rasteira e sem árvores das regiões próximas ao polo Norte, sobre um solo permanentemente congelado em profundidade (o permafrost).",
    onde: ["Norte do Canadá e do Alasca", "Groenlândia e Islândia", "Norte da Escandinávia e da Rússia"],
    clima: { temperatura: "Inverno longo e escuro, muito frio; verão de poucas semanas, com temperaturas próximas de 10 °C", chuva: "Pouca, muitas vezes menos de 250 mm por ano" },
    paisagem: "Tapetes de musgos, líquens, capins e arbustos anões, com milhares de lagoas no verão, quando o gelo da superfície derrete.",
    adaptacoes: [
      "Crescer rente ao chão, onde o ar é mais quente e o vento mais fraco.",
      "Flores em forma de taça que acompanham o sol e aquecem o centro da flor.",
      "Vida longa e crescimento lento; algumas plantas guardam botões prontos de um ano para o outro.",
      "Folhas escuras ou avermelhadas que absorvem mais calor."
    ],
    tipicas: ["Dryas octopetala", "Saxifraga oppositifolia", "Betula nana", "Salix herbacea", "Papaver radicatum", "Vaccinium vitis-idaea"],
    conservacao: "É um dos ambientes que mais rapidamente se transforma com o aquecimento do clima: o permafrost derrete e arbustos avançam sobre a tundra.",
    brasil: [], img: "bio-tundra" },

  { id: "mediterraneo", grupo: "mundo", ordem: 12, cor: "#7a6a8a",
    nome: "Florestas, bosques e matagais mediterrâneos",
    frase: "Verões secos, invernos chuvosos e muito perfume",
    definicao: "Vegetação de regiões com verões quentes e secos e invernos amenos e chuvosos. Existe em cinco lugares do mundo, longe uns dos outros, mas com paisagens parecidas.",
    onde: ["Bacia do Mediterrâneo", "Califórnia (chaparral)", "Chile central (matorral)", "Região do Cabo, na África do Sul (fynbos)", "Sudoeste e sul da Austrália"],
    clima: { temperatura: "Verões quentes e invernos amenos, raramente abaixo de zero", chuva: "Entre 300 mm e 900 mm por ano, quase toda no inverno" },
    paisagem: "Bosques de carvalhos e oliveiras, alternados com matagais densos de arbustos aromáticos: alecrim, lavanda, tomilho, esteva.",
    adaptacoes: [
      "Folhas pequenas, duras e cerosas, que perdem pouca água no verão.",
      "Óleos aromáticos que protegem as folhas do calor e dos animais.",
      "Rebrotar da base depois do fogo; algumas sementes só germinam depois de um incêndio.",
      "Bulbos que florescem no inverno úmido e descansam no verão."
    ],
    tipicas: ["Olea europaea", "Salvia rosmarinus", "Lavandula angustifolia", "Laurus nobilis", "Quercus suber", "Protea cynaroides", "Thymus vulgaris"],
    conservacao: "Cobre pouco mais de 2% das terras, mas abriga uma parte enorme das plantas do mundo; a região do Cabo é uma das floras mais ricas do planeta. Cidades, turismo e incêndios são as maiores pressões.",
    brasil: [], img: "bio-mediterraneo" },

  { id: "desertos", grupo: "mundo", ordem: 13, cor: "#b06a3f",
    nome: "Desertos e matagais xéricos",
    frase: "A arte de viver com muito pouca água",
    definicao: "Regiões muito secas, quentes ou frias, onde a chuva é escassa e irregular e a água evapora depressa.",
    onde: ["Saara e península Arábica", "Desertos de Sonora, Mojave e Chihuahua, na América do Norte", "Atacama e Patagônia", "Namibe e Kalahari", "Interior da Austrália", "Gobi e desertos da Ásia Central"],
    clima: { temperatura: "Dias muito quentes e noites frias nos desertos quentes; invernos gelados nos desertos frios", chuva: "Em geral, menos de 250 mm por ano; em alguns lugares, quase nunca chove" },
    paisagem: "Solo exposto, pedras e areia, com plantas espaçadas: cactos, arbustos de folhas miúdas, plantas suculentas. Depois de uma chuva rara, o deserto pode se cobrir de flores.",
    adaptacoes: [
      "Guardar água em caules e folhas grossas (plantas suculentas).",
      "Espinhos no lugar de folhas, que perdem menos água.",
      "Abrir os poros à noite, no fresco, para respirar sem desidratar.",
      "Sementes que esperam anos pela chuva e plantas que nascem, florescem e morrem em poucas semanas."
    ],
    tipicas: ["Carnegiea gigantea", "Opuntia ficus-indica", "Agave americana", "Welwitschia mirabilis", "Aloe vera", "Lithops", "Melocactus"],
    conservacao: "Parecem vazios, mas abrigam muitas espécies únicas. A retirada de plantas para coleção, o pastoreio e o uso excessivo da água subterrânea são ameaças.",
    brasil: ["caatinga"], img: "bio-desertos" },

  { id: "manguezais", grupo: "mundo", ordem: 14, cor: "#2f6a6a",
    nome: "Manguezais",
    frase: "Florestas entre a terra e o mar",
    definicao: "Florestas de árvores que suportam água salgada e crescem na zona das marés, em litorais tropicais e subtropicais protegidos das ondas.",
    onde: ["Sundarbans, na Índia e em Bangladesh", "Litoral norte do Brasil, do Amapá ao Maranhão", "Golfo da Guiné e Moçambique", "Sudeste Asiático e norte da Austrália", "Caribe e Flórida"],
    clima: { temperatura: "Quente, sem geadas", chuva: "Variável; o que importa é o vaivém das marés" },
    paisagem: "Árvores sobre raízes em arco ou com raízes que brotam da lama para respirar, entre canais de água salobra que enchem e esvaziam com a maré.",
    adaptacoes: [
      "Filtrar o sal pelas raízes ou expulsá-lo pelas folhas.",
      "Raízes-escora e raízes respiratórias que saem da lama.",
      "Sementes que germinam na própria árvore e caem já como mudas, capazes de boiar."
    ],
    tipicas: ["Rhizophora mangle", "Avicennia germinans", "Laguncularia racemosa"],
    conservacao: "Protegem o litoral das tempestades, servem de berçário para peixes e camarões e guardam muito carbono na lama. Muitos foram destruídos para dar lugar a criação de camarão e portos.",
    brasil: ["amazonia", "mata-atlantica"], img: "bio-manguezais" },

  /* ================= BRASIL (IBGE) ================= */
  { id: "amazonia", grupo: "brasil", cor: "#2f6b3e", nome: "Amazônia",
    frase: "A maior floresta tropical do mundo",
    ibge: { area: "4.210.931 km²", parte: "49,5% do território brasileiro" },
    definicao: "Floresta tropical úmida que cobre quase toda a região Norte e partes do Maranhão e do Mato Grosso, entrecortada pelo maior sistema de rios do planeta.",
    onde: ["Acre, Amapá, Amazonas, Pará, Rondônia e Roraima", "Grande parte do Mato Grosso, do Maranhão e do Tocantins", "Continua por oito países vizinhos"],
    clima: { temperatura: "Quente e úmido o ano todo, em média de 24 °C a 27 °C", chuva: "Em geral, mais de 2.000 mm por ano" },
    paisagem: "Mata de terra firme, que não alaga; várzeas e igapós, que ficam meses debaixo da água; campinaranas sobre areia branca; e pequenas manchas de savana.",
    adaptacoes: [
      "Árvores de várzea e igapó que suportam meses com o tronco submerso.",
      "Sementes que boiam e são espalhadas pelos peixes na cheia.",
      "Raízes rasas e largas que aproveitam os nutrientes da camada de folhas."
    ],
    tipicas: ["Hevea brasiliensis", "Theobroma cacao", "Ceiba pentandra", "Victoria amazonica", "Bertholletia excelsa", "Euterpe oleracea", "Mauritia flexuosa"],
    conservacao: "O desmatamento para pasto, lavoura, garimpo e madeira já atingiu cerca de um quinto da floresta brasileira. Terras indígenas e unidades de conservação são as áreas mais preservadas.",
    mundo: ["tropical-umida"], img: "bio-amazonia" },

  { id: "mata-atlantica", grupo: "brasil", cor: "#3d7b4a", nome: "Mata Atlântica",
    frase: "A floresta do litoral, onde vive a maioria dos brasileiros",
    ibge: { area: "1.107.285 km²", parte: "13,0% do território brasileiro" },
    definicao: "Conjunto de florestas e ecossistemas associados que acompanha o litoral, do Rio Grande do Norte ao Rio Grande do Sul, e avança para o interior no Sul e no Sudeste.",
    onde: ["Faixa litorânea e serras do Nordeste ao Sul", "Interior de São Paulo, Paraná, Santa Catarina e Minas Gerais", "Presente em 15 estados, mais do que qualquer outro bioma"],
    clima: { temperatura: "Do tropical quente no litoral ao subtropical, com geadas, nos planaltos do Sul", chuva: "Muito alta nas serras do litoral, onde a umidade do mar se condensa" },
    paisagem: "Floresta densa nas encostas das serras, mata de araucária nos planaltos do Sul, restingas na areia do litoral, manguezais nos estuários e campos de altitude nos picos.",
    adaptacoes: [
      "Enorme quantidade de epífitas: bromélias, orquídeas, samambaias e cactos que vivem nos galhos.",
      "Frutos carnosos, como a jabuticaba e a pitanga, espalhados por aves e mamíferos.",
      "Nos campos de altitude, plantas baixas e resistentes ao frio e ao vento."
    ],
    tipicas: ["Paubrasilia echinata", "Araucaria angustifolia", "Plinia cauliflora", "Cattleya labiata", "Eugenia uniflora", "Euterpe edulis", "Psidium guajava"],
    conservacao: "Restam pouco mais de 10% da floresta original em bom estado, em fragmentos. Ainda assim, ela abastece de água a maior parte da população do país.",
    mundo: ["tropical-umida", "montanos", "manguezais"], img: "bio-mata-atlantica" },

  { id: "cerrado", grupo: "brasil", cor: "#a8812f", nome: "Cerrado",
    frase: "A savana mais rica em espécies do mundo",
    ibge: { area: "1.984.554 km²", parte: "23,3% do território brasileiro" },
    definicao: "Savana tropical do Brasil Central, com um mosaico de campos, árvores tortas de casca grossa, matas ao longo dos rios e veredas de buritis.",
    onde: ["Goiás, Tocantins, Distrito Federal e Mato Grosso do Sul", "Oeste da Bahia, Minas Gerais, Mato Grosso e sul do Maranhão e do Piauí", "Manchas isoladas em São Paulo, Paraná e outros estados"],
    clima: { temperatura: "Quente, com médias entre 20 °C e 26 °C", chuva: "Entre 1.200 mm e 1.800 mm por ano, com seca de quatro a seis meses no inverno" },
    paisagem: "Do campo limpo, só de capim, ao cerradão, quase uma floresta, passando pelo cerrado típico, de árvores baixas e espaçadas. Nos vales, matas de galeria e veredas.",
    adaptacoes: [
      "Raízes que descem dezenas de metros até o lençol de água.",
      "Casca grossa de cortiça que protege do fogo.",
      "Órgãos subterrâneos lenhosos que rebrotam depois da queimada; por isso se diz que o Cerrado é uma floresta de cabeça para baixo.",
      "Muitas plantas que florescem logo depois do fogo."
    ],
    tipicas: ["Caryocar brasiliense", "Mauritia flexuosa", "Handroanthus", "Anacardium occidentale", "Hancornia speciosa", "Dipteryx alata"],
    conservacao: "Cerca de metade da vegetação nativa já foi convertida em pasto e lavoura. Ali nascem rios que formam as bacias do Amazonas, do São Francisco e do Paraná, por isso é chamado de berço das águas.",
    mundo: ["tropical-savanas"], img: "bio-cerrado" },

  { id: "caatinga", grupo: "brasil", cor: "#b06a3f", nome: "Caatinga",
    frase: "A mata branca do sertão, que só existe no Brasil",
    ibge: { area: "862.652 km²", parte: "10,1% do território brasileiro" },
    definicao: "Vegetação de regiões semiáridas do Nordeste, de árvores e arbustos que perdem as folhas na seca, cactos e bromélias de chão. Caatinga quer dizer, em tupi, mata branca.",
    onde: ["Interior dos estados do Nordeste", "Norte de Minas Gerais"],
    clima: { temperatura: "Quente, com médias entre 25 °C e 30 °C", chuva: "Em geral, entre 300 mm e 800 mm por ano, concentrados em três a cinco meses, com secas que podem durar anos" },
    paisagem: "Na seca, troncos cinzentos e galhos sem folhas; com a primeira chuva, tudo verdeja em poucos dias. Cactos como o mandacaru e o xiquexique marcam a paisagem.",
    adaptacoes: [
      "Perder as folhas na seca e rebrotar logo após a chuva.",
      "Raízes que armazenam água, como as batatas do umbuzeiro.",
      "Espinhos e folhas pequenas que reduzem a perda de água.",
      "Cactos que abrem os poros à noite."
    ],
    tipicas: ["Melocactus", "Cereus jamacaru", "Spondias tuberosa", "Opuntia ficus-indica", "Ziziphus joazeiro"],
    conservacao: "É o único grande bioma exclusivamente brasileiro. O desmatamento para lenha e pasto e a desertificação ameaçam boa parte de sua área.",
    mundo: ["desertos", "tropical-seca"], img: "bio-caatinga" },

  { id: "pampa", grupo: "brasil", cor: "#9a8a3a", nome: "Pampa",
    frase: "Os campos do Sul, de horizonte sem fim",
    ibge: { area: "193.996 km²", parte: "2,3% do território brasileiro" },
    definicao: "Campos naturais de capim e ervas, com matas ao longo dos rios, na metade sul do Rio Grande do Sul. Continua no Uruguai e na Argentina.",
    onde: ["Somente no Rio Grande do Sul, onde cobre cerca de dois terços do estado"],
    clima: { temperatura: "Subtropical, com verões quentes e invernos frios, com geadas", chuva: "Entre 1.200 mm e 1.600 mm por ano, bem distribuídos" },
    paisagem: "Coxilhas, colinas suaves cobertas de capim, com capões de mato, banhados e matas de galeria.",
    adaptacoes: [
      "Capins de crescimento no verão e outros de crescimento no inverno, que se alternam ao longo do ano.",
      "Gemas protegidas junto ao chão, que resistem ao pastoreio e às geadas.",
      "Muitas flores pequenas e rasteiras, como as verbenas e os butiás anões."
    ],
    tipicas: ["Butia odorata", "Erythrina crista-galli", "Petunia", "Verbena"],
    conservacao: "Boa parte do Pampa já foi convertida em lavouras e plantios de árvores, e ele é um dos biomas menos protegidos do país. O pastoreio tradicional do gado, quando feito com cuidado, ajuda a manter os campos.",
    mundo: ["temperada-campos"], img: "bio-pampa" },

  { id: "pantanal", grupo: "brasil", cor: "#3e7a73", nome: "Pantanal",
    frase: "A maior planície alagável do planeta",
    ibge: { area: "151.001 km²", parte: "1,8% do território brasileiro" },
    definicao: "Grande planície no centro da América do Sul que fica em boa parte alagada na estação das chuvas, alimentada pelo rio Paraguai e seus afluentes.",
    onde: ["Mato Grosso do Sul e Mato Grosso", "Continua na Bolívia e no Paraguai"],
    clima: { temperatura: "Quente, com médias em torno de 25 °C", chuva: "Entre 1.000 mm e 1.400 mm por ano, com cheia no verão e seca no inverno" },
    paisagem: "Campos alagáveis, baías, corixos e cordilheiras, como se chamam as faixas de terra mais alta, cobertas de mata. Recebe plantas do Cerrado, da Amazônia e do Chaco.",
    adaptacoes: [
      "Plantas aquáticas que flutuam e acompanham a subida da água.",
      "Árvores que suportam semanas com as raízes alagadas.",
      "Capins que rebrotam rapidamente quando a água baixa."
    ],
    tipicas: ["Eichhornia crassipes", "Victoria amazonica", "Copernicia alba", "Handroanthus", "Tabebuia aurea"],
    conservacao: "É o menor bioma brasileiro em área. Incêndios cada vez mais intensos nas secas e mudanças no fluxo dos rios que nascem no planalto são as maiores ameaças.",
    mundo: ["alagados"], img: "bio-pantanal" }
];
