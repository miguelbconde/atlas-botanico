/* Atlas Botânico — conteúdo original em português */
window.AMBIENTES = [
  {
    id: "florestas", nome: "Florestas", cor: "#3d6b45",
    frase: "Onde as árvores disputam a luz",
    intro: "Numa floresta, quase tudo gira em torno da luz. As árvores mais altas formam um teto de folhas; embaixo, cada planta encontra um jeito de aproveitar o pouco sol que chega.",
    topicos: [
      "Nas florestas tropicais, como a Amazônia e a Mata Atlântica, há chuva e calor o ano inteiro, e a variedade de plantas é a maior do planeta.",
      "Cipós sobem pelos troncos e orquídeas e bromélias vivem nos galhos, mais perto do sol, sem tirar nada da árvore.",
      "Muitas folhas tropicais têm a ponta comprida, para a água da chuva escorrer depressa.",
      "Nas florestas frias do norte, os pinheiros mantêm as folhas finas como agulhas o inverno todo; nas florestas temperadas, as árvores perdem as folhas no outono para atravessar o frio."
    ]
  },
  {
    id: "campos", nome: "Campos e savanas", cor: "#9a7a2c",
    frase: "Capim, vento e horizonte",
    intro: "Onde chove pouco para uma floresta, mas o bastante para não ser deserto, crescem os campos: o Cerrado e o Pampa no Brasil, as savanas da África, as pradarias e estepes do Norte.",
    topicos: [
      "O capim cresce a partir da base, e não da ponta. Por isso volta a brotar depois de ser comido, cortado ou queimado.",
      "Muitas plantas guardam a maior parte do corpo debaixo da terra, em raízes profundas que chegam à água.",
      "No Cerrado, a casca grossa e cheia de cortiça protege as árvores do fogo; algumas só florescem depois de uma queimada.",
      "O Cerrado é uma das savanas mais ricas em espécies do mundo e abriga nascentes de grandes rios brasileiros."
    ]
  },
  {
    id: "desertos", nome: "Desertos", cor: "#b0603f",
    frase: "A arte de guardar cada gota",
    intro: "No deserto, a água é rara e o sol é forte. As plantas que vivem ali aprenderam a beber depressa quando chove e a gastar muito pouco no resto do tempo.",
    topicos: [
      "Cactos guardam água no caule, que incha depois da chuva e encolhe na seca, como um acordeão.",
      "Os espinhos são folhas transformadas: não perdem água e afastam quem quer beber da planta.",
      "Muitas plantas de deserto só abrem os poros à noite, quando está fresco, para não desperdiçar água.",
      "Na Caatinga, as árvores perdem as folhas na seca e ficam cinzentas; com a primeira chuva, tudo fica verde em poucos dias."
    ]
  },
  {
    id: "montanhas", nome: "Montanhas", cor: "#4a6788",
    frase: "Perto do céu, rente ao chão",
    intro: "Quanto mais alto, mais frio, mais vento e mais sol direto. As plantas das montanhas costumam ser baixinhas, peludas e de cores muito vivas.",
    topicos: [
      "Muitas crescem em almofadas encostadas ao chão, onde o vento é mais fraco e o ar é um pouco mais quente.",
      "Pelos brancos funcionam como um casaco: seguram o calor e protegem do sol forte.",
      "Flores de cores intensas chamam a atenção dos poucos insetos que voam lá em cima.",
      "Cada pico funciona como uma ilha: muitas plantas só existem numa única montanha. No Brasil, os campos de altitude da Mantiqueira e da Serra do Mar guardam espécies únicas."
    ]
  },
  {
    id: "aguas", nome: "Águas e mangues", cor: "#2f6f78",
    frase: "Viver com os pés na água",
    intro: "Rios, lagoas, brejos e mangues são lugares generosos, mas difíceis: na lama falta ar para as raízes, e perto do mar sobra sal.",
    topicos: [
      "Plantas aquáticas têm canais de ar por dentro das folhas e caules, que levam oxigênio até as raízes e ajudam a boiar.",
      "No mangue, as árvores filtram o sal da água do mar ou o expulsam pelas folhas.",
      "Em brejos de solo pobre, algumas plantas passaram a capturar insetos para conseguir nutrientes.",
      "O Brasil tem uma das maiores áreas de manguezal do mundo, berçário de peixes, camarões e caranguejos."
    ]
  },
  {
    id: "perto", nome: "Perto de nós", cor: "#7a4f6d",
    frase: "Hortas, pomares e calçadas",
    intro: "Há milhares de anos, as pessoas escolhem as sementes das plantas mais saborosas e generosas. Assim nasceram as plantas que estão na nossa mesa, no quintal e na feira.",
    topicos: [
      "Domesticar é escolher, geração após geração: grãos que não caem sozinhos, frutos maiores, sabores mais doces.",
      "Arroz, milho e trigo, todos da família do capim, alimentam a maior parte da humanidade.",
      "Nas cidades, plantas valentes brotam nas frestas das calçadas e nos muros velhos.",
      "Bancos de sementes guardam variedades antigas, para que não se percam."
    ]
  }
];

window.PLANTAS = [
  /* ---------- FLORESTAS ---------- */
  { id: "cacau", nome: "Cacau", cientifico: "Theobroma cacao", familia: "Malváceas", ambiente: "florestas",
    onde: "Floresta amazônica; hoje cultivado em toda a faixa tropical",
    resumo: "Árvore pequena da sombra da floresta, cujas sementes, depois de fermentadas e torradas, viram chocolate.",
    fatos: [
      "As flores e os frutos nascem direto no tronco.",
      "Quem poliniza as flores são mosquinhas minúsculas, do tamanho de um grão de areia.",
      "O nome científico quer dizer, em grego, “alimento dos deuses”."
    ],
    curiosidade: "Maias e astecas usavam as sementes de cacau como dinheiro.",
    brasil: "No sul da Bahia, o cacau é plantado à sombra das árvores da Mata Atlântica, no sistema chamado cabruca." },

  { id: "sumauma", nome: "Sumaúma", cientifico: "Ceiba pentandra", familia: "Malváceas", ambiente: "florestas",
    onde: "Florestas tropicais da América e da África",
    resumo: "Uma das maiores árvores da Amazônia, que se ergue acima do teto da floresta.",
    fatos: [
      "Pode passar de 50 metros de altura, como um prédio de quinze andares.",
      "Na base, raízes em forma de parede, as sapopemas, sustentam o tronco enorme.",
      "Os frutos soltam uma paina leve, usada para encher travesseiros e boias."
    ],
    curiosidade: "Na Amazônia, bater nas sapopemas com um pau produz um som que se ouve de longe; era um jeito de se comunicar na mata.",
    brasil: "Os povos da Amazônia a chamam de mãe da floresta." },

  { id: "paubrasil", nome: "Pau-brasil", cientifico: "Paubrasilia echinata", familia: "Leguminosas", ambiente: "florestas",
    onde: "Mata Atlântica, do Rio Grande do Norte ao Rio de Janeiro",
    resumo: "A árvore que deu nome ao país, de madeira cor de brasa e flores amarelas perfumadas.",
    fatos: [
      "A madeira dava um corante vermelho muito procurado na Europa para tingir tecidos.",
      "Foi tão explorada que quase desapareceu; hoje é protegida por lei.",
      "Sua madeira é considerada a melhor do mundo para arcos de violino."
    ],
    curiosidade: "Os luthiers chamam essa madeira de pernambuco, por causa do porto de onde ela saía.",
    brasil: "É a árvore nacional do Brasil desde 1978." },

  { id: "araucaria", nome: "Araucária", cientifico: "Araucaria angustifolia", familia: "Araucariáceas", ambiente: "florestas",
    onde: "Planaltos do Sul e da Serra da Mantiqueira",
    resumo: "Pinheiro de copa em forma de taça, que dá o pinhão do inverno.",
    fatos: [
      "Pertence a uma linhagem de árvores que já existia no tempo dos dinossauros.",
      "Há árvores que dão pinhas e árvores que só dão pólen.",
      "Restam poucas das grandes florestas de araucária, e a espécie corre risco de desaparecer."
    ],
    curiosidade: "A gralha-azul enterra pinhões para comer depois e esquece muitos deles, que acabam virando árvores.",
    brasil: "É o símbolo do Paraná, e o pinhão cozido é tradição das festas de junho." },

  { id: "jabuticaba", nome: "Jabuticaba", cientifico: "Plinia cauliflora", familia: "Mirtáceas", ambiente: "florestas",
    onde: "Mata Atlântica do Sudeste e do Sul",
    resumo: "Árvore que se cobre de frutinhas pretas, grudadas no tronco e nos galhos.",
    fatos: [
      "As flores brancas nascem no tronco e, poucas semanas depois, viram frutas.",
      "É da mesma família da goiaba, da pitanga, do eucalipto e do cravo-da-índia.",
      "Depois de colhida, estraga em dois ou três dias; por isso vira geleia e licor."
    ],
    curiosidade: "O nome vem do tupi e costuma ser explicado como “fruta em botão”.",
    brasil: "É uma fruta tipicamente brasileira, quase desconhecida em outros países." },

  { id: "goiaba", nome: "Goiabeira", cientifico: "Psidium guajava", familia: "Mirtáceas", ambiente: "florestas",
    onde: "América tropical; hoje em quintais do mundo todo",
    resumo: "Árvore de tronco liso que descasca em placas, com frutos perfumados de polpa branca ou vermelha.",
    fatos: [
      "A goiaba tem mais vitamina C do que a laranja.",
      "As folhas, ao serem amassadas, soltam um cheiro forte e agradável.",
      "Os passarinhos comem os frutos e espalham as sementes."
    ],
    curiosidade: "Goiabada com queijo tem nome de casal de teatro: Romeu e Julieta.",
    brasil: "Cresce sozinha em beira de estrada e em quintais de norte a sul." },

  { id: "ipe", nome: "Ipê-amarelo", cientifico: "Handroanthus", familia: "Bignoniáceas", ambiente: "florestas",
    onde: "Florestas e cerrados do Brasil e da América do Sul",
    resumo: "Árvore que perde as folhas no fim do inverno e se cobre inteira de flores.",
    fatos: [
      "Floresce justamente na época mais seca do ano, quando quase nada floresce.",
      "As flores duram poucos dias e formam um tapete no chão.",
      "Há ipês amarelos, roxos, rosados e brancos."
    ],
    curiosidade: "A madeira do ipê é tão dura e pesada que afunda na água.",
    brasil: "Muita gente o considera a flor-símbolo do Brasil." },

  { id: "carvalho", nome: "Carvalho", cientifico: "Quercus robur", familia: "Fagáceas", ambiente: "florestas",
    onde: "Florestas temperadas da Europa",
    resumo: "Árvore de tronco robusto e longa vida, que dá bolotas no outono.",
    fatos: [
      "Pode viver muitos séculos; alguns carvalhos passam de mil anos.",
      "Um único carvalho abriga centenas de espécies de insetos, aves e fungos.",
      "Os gaios enterram bolotas e plantam, sem querer, novos carvalhos."
    ],
    curiosidade: "Durante séculos, os manuscritos europeus foram escritos com uma tinta feita das galhas do carvalho.",
    brasil: null },

  { id: "louro", nome: "Loureiro", cientifico: "Laurus nobilis", familia: "Lauráceas", ambiente: "florestas",
    onde: "Bosques à beira do Mediterrâneo",
    resumo: "Arbusto de folhas perfumadas, que tempera o feijão e coroava poetas.",
    fatos: [
      "Na Grécia antiga, a coroa de louros era o prêmio dos vencedores.",
      "Da coroa vem a palavra laureado.",
      "É parente do abacate e da canela."
    ],
    curiosidade: "No mito, a ninfa Dafne se transformou num loureiro para fugir do deus Apolo.",
    brasil: "A folha de louro é presença certa no feijão de muitas casas." },

  { id: "alecrim", nome: "Alecrim", cientifico: "Salvia rosmarinus", familia: "Lamiáceas", ambiente: "florestas",
    onde: "Encostas e matas secas do Mediterrâneo",
    resumo: "Arbusto de folhas finas e flores azuladas, de cheiro fresco e resinoso.",
    fatos: [
      "O nome latino, rosmarinus, quer dizer “orvalho do mar”: cresce perto da costa.",
      "É da família da hortelã, do manjericão, da sálvia e da lavanda.",
      "Como seus parentes, tem o caule quadrado."
    ],
    curiosidade: "Em Hamlet, de Shakespeare, Ofélia oferece alecrim “para a lembrança”.",
    brasil: null },

  { id: "lavanda", nome: "Lavanda", cientifico: "Lavandula angustifolia", familia: "Lamiáceas", ambiente: "florestas",
    onde: "Montes ensolarados do sul da Europa",
    resumo: "Pequeno arbusto de espigas roxas, cultivado em campos que perfumam a paisagem.",
    fatos: [
      "As abelhas adoram suas flores, que dão um mel delicado.",
      "O perfume vem de um óleo guardado em pelinhos das flores e folhas.",
      "Os campos da Provença, na França, ficam roxos em julho."
    ],
    curiosidade: "O nome costuma ser ligado ao latim lavare, lavar, porque era usada para perfumar a água do banho.",
    brasil: "No Brasil, cresce bem nas serras frias do Sul e de Minas." },

  { id: "oliveira", nome: "Oliveira", cientifico: "Olea europaea", familia: "Oleáceas", ambiente: "florestas",
    onde: "Bosques e terraços do Mediterrâneo",
    resumo: "Árvore de folhas prateadas e tronco retorcido, que dá azeitonas e azeite.",
    fatos: [
      "Pode viver mais de mil anos e continuar dando frutos.",
      "Azeitona verde e azeitona preta são o mesmo fruto, colhido em momentos diferentes.",
      "Aguenta verões secos e solos pedregosos."
    ],
    curiosidade: "Na história da Arca de Noé, a pomba volta com um ramo de oliveira, sinal de paz.",
    brasil: "Já há azeites premiados feitos na Serra da Mantiqueira e no Rio Grande do Sul." },

  { id: "quina", nome: "Quina", cientifico: "Cinchona", familia: "Rubiáceas", ambiente: "florestas",
    onde: "Florestas de neblina dos Andes",
    resumo: "Árvore da serra úmida dos Andes, cuja casca deu ao mundo o primeiro remédio contra a malária.",
    fatos: [
      "Da casca se extrai a quinina, amarga e poderosa.",
      "É da mesma família do café.",
      "Aparece no brasão do Peru."
    ],
    curiosidade: "A água tônica é amarga porque leva um pouquinho de quinina.",
    brasil: null },

  { id: "catleia", nome: "Catleia", cientifico: "Cattleya labiata", familia: "Orquidáceas", ambiente: "florestas",
    onde: "Serras úmidas do Nordeste brasileiro",
    resumo: "Orquídea de flores grandes e perfumadas, que vive presa aos troncos das árvores.",
    fatos: [
      "Chegou à Inglaterra por acaso, em 1818, usada como enchimento num carregamento de outras plantas.",
      "As orquídeas formam uma das maiores famílias de plantas do mundo.",
      "Suas sementes são finas como poeira."
    ],
    curiosidade: "Em Em busca do tempo perdido, de Proust, a catleia é a flor do amor de Swann e Odette.",
    brasil: "É chamada de rainha do Nordeste." },

  { id: "cafe", nome: "Café", cientifico: "Coffea arabica", familia: "Rubiáceas", ambiente: "florestas",
    onde: "Florestas de altitude da Etiópia",
    resumo: "Arbusto da sombra das florestas africanas, de frutos vermelhos com duas sementes.",
    fatos: [
      "As flores brancas têm cheiro de jasmim e duram só dois ou três dias.",
      "O fruto maduro é vermelho e doce, e por isso é chamado de cereja.",
      "Cada cereja guarda, em geral, duas sementes: os grãos de café."
    ],
    curiosidade: "Conta a lenda que um pastor etíope percebeu que suas cabras ficavam agitadas depois de comer os frutos.",
    brasil: "Chegou ao Pará em 1727; hoje o Brasil é o maior produtor de café do mundo." },

  { id: "seringueira", nome: "Seringueira", cientifico: "Hevea brasiliensis", familia: "Euforbiáceas", ambiente: "florestas",
    onde: "Floresta amazônica",
    resumo: "Árvore amazônica que, ao ter a casca riscada, verte um leite branco: o látex da borracha.",
    fatos: [
      "O látex escorre devagar por um sulco feito na casca e é recolhido numa tigelinha.",
      "A borracha amazônica mudou o mundo no século XIX, com pneus e cabos elétricos.",
      "Os povos indígenas já faziam bolas e objetos impermeáveis com o látex."
    ],
    curiosidade: "Em 1876, sementes levadas da Amazônia para Londres deram origem às grandes plantações da Ásia.",
    brasil: "O Teatro Amazonas, em Manaus, foi construído com a riqueza da borracha." },

  { id: "pinheiro", nome: "Pinheiro-silvestre", cientifico: "Pinus sylvestris", familia: "Pináceas", ambiente: "florestas",
    onde: "Florestas frias do norte, da Escócia à Sibéria",
    resumo: "Pinheiro de casca alaranjada, que atravessa invernos de neve sem perder as folhas.",
    fatos: [
      "As folhas são agulhas finas, presas aos pares.",
      "As pinhas levam cerca de dois anos para amadurecer.",
      "A forma de cone deixa a neve escorregar dos galhos."
    ],
    curiosidade: "Da resina dos pinheiros se faz o breu que os violinistas passam no arco.",
    brasil: null },

  { id: "lineia", nome: "Lineia", cientifico: "Linnaea borealis", familia: "Caprifoliáceas", ambiente: "florestas",
    onde: "Chão das florestas frias do hemisfério norte",
    resumo: "Plantinha rasteira de flores cor-de-rosa em forma de sino, sempre aos pares.",
    fatos: [
      "Cada haste sustenta duas flores gêmeas, inclinadas para baixo.",
      "As flores têm perfume de baunilha, mais forte no fim da tarde.",
      "Forma tapetes no chão musgoso das florestas de pinheiros."
    ],
    curiosidade: "Era a flor preferida de Lineu, o botânico que organizou os nomes das plantas; o nome dela é uma homenagem a ele.",
    brasil: null },

  /* ---------- CAMPOS ---------- */
  { id: "pequi", nome: "Pequi", cientifico: "Caryocar brasiliense", familia: "Cariocaráceas", ambiente: "campos",
    onde: "Cerrado do Brasil Central",
    resumo: "Árvore do Cerrado de frutos amarelos e perfumados, muito apreciados na cozinha goiana e mineira.",
    fatos: [
      "As flores abrem à noite e são visitadas por morcegos.",
      "Debaixo da polpa há espinhos finos: o pequi se rói, nunca se morde.",
      "A casca grossa da árvore a protege do fogo."
    ],
    curiosidade: "O nome vem do tupi e quer dizer “casca espinhenta”.",
    brasil: "Arroz com pequi é um dos pratos mais conhecidos de Goiás." },

  { id: "milfolhas", nome: "Mil-folhas", cientifico: "Achillea millefolium", familia: "Asteráceas", ambiente: "campos",
    onde: "Campos e beiras de caminho do hemisfério norte",
    resumo: "Erva de folhas recortadíssimas e pequenos buquês de flores brancas.",
    fatos: [
      "As folhas são tão divididas que parecem penas.",
      "Cada “flor” é, na verdade, um conjunto de florzinhas, como na margarida.",
      "Resiste ao pisoteio e ao pasto."
    ],
    curiosidade: "O nome Achillea vem do herói Aquiles, que, segundo a lenda, a usava para tratar as feridas dos soldados.",
    brasil: null },

  { id: "urze", nome: "Urze", cientifico: "Calluna vulgaris", familia: "Ericáceas", ambiente: "campos",
    onde: "Charnecas da Europa, da Escócia a Portugal",
    resumo: "Arbusto baixinho que cobre de lilás as charnecas no fim do verão.",
    fatos: [
      "Vive em solos pobres e ácidos, com a ajuda de fungos nas raízes.",
      "Os ramos já serviram para fazer vassouras e cobrir telhados.",
      "Dá um mel escuro e encorpado."
    ],
    curiosidade: "As charnecas de urze são a paisagem de O morro dos ventos uivantes, de Emily Brontë.",
    brasil: null },

  { id: "baoba", nome: "Baobá", cientifico: "Adansonia digitata", familia: "Malváceas", ambiente: "campos",
    onde: "Savanas da África",
    resumo: "Árvore de tronco gigantesco, que parece ter as raízes viradas para o céu.",
    fatos: [
      "O tronco guarda milhares de litros de água para a estação seca.",
      "Pode viver mais de mil anos.",
      "As grandes flores brancas abrem à noite e são polinizadas por morcegos."
    ],
    curiosidade: "Em O Pequeno Príncipe, os baobás ameaçam rachar o minúsculo planeta do menino.",
    brasil: "Há baobás centenários em Recife, Natal e outras cidades do Nordeste, plantados por africanos e seus descendentes." },

  { id: "girassol", nome: "Girassol", cientifico: "Helianthus annuus", familia: "Asteráceas", ambiente: "campos",
    onde: "Pradarias da América do Norte",
    resumo: "Flor enorme e dourada, domesticada pelos povos nativos da América do Norte.",
    fatos: [
      "Enquanto jovem, o botão acompanha o sol de leste a oeste.",
      "Depois de aberta, a flor fica parada, quase sempre voltada para o nascente.",
      "As sementes se arrumam em espirais perfeitas."
    ],
    curiosidade: "Van Gogh pintou girassóis tantas vezes que eles viraram sua marca.",
    brasil: null },

  { id: "papoula", nome: "Papoula", cientifico: "Papaver rhoeas", familia: "Papaveráceas", ambiente: "campos",
    onde: "Campos de trigo da Europa",
    resumo: "Flor vermelha de pétalas finas como papel de seda.",
    fatos: [
      "As sementes podem esperar dezenas de anos debaixo da terra.",
      "Brotam quando o solo é revirado, por arado ou por obra.",
      "Cada flor dura um ou dois dias."
    ],
    curiosidade: "Depois da Primeira Guerra, os campos revolvidos da Bélgica se cobriram de papoulas, que viraram símbolo da lembrança dos mortos.",
    brasil: null },

  /* ---------- DESERTOS ---------- */
  { id: "figoindia", nome: "Figo-da-índia", cientifico: "Opuntia ficus-indica", familia: "Cactáceas", ambiente: "desertos",
    onde: "México; hoje em regiões secas do mundo todo",
    resumo: "Cacto de raquetes verdes e frutos doces, cobertos de espinhos miudinhos.",
    fatos: [
      "As raquetes são caules achatados; os espinhos são as folhas.",
      "Um inseto que vive nele, a cochonilha, dá um corante vermelho.",
      "As raquetes novas são comidas como legume no México."
    ],
    curiosidade: "A bandeira do México mostra uma águia pousada num desses cactos.",
    brasil: "Um parente, a palma, alimenta o gado no sertão nordestino durante a seca." },

  { id: "saguaro", nome: "Saguaro", cientifico: "Carnegiea gigantea", familia: "Cactáceas", ambiente: "desertos",
    onde: "Deserto de Sonora, entre os Estados Unidos e o México",
    resumo: "O grande cacto dos filmes de faroeste, com braços erguidos para o alto.",
    fatos: [
      "Pode passar de 12 metros e viver mais de 150 anos.",
      "Os primeiros braços costumam aparecer só depois dos 50 anos.",
      "Depois de uma boa chuva, chega a pesar várias toneladas de água."
    ],
    curiosidade: "Pica-paus abrem ninhos no tronco, que depois servem de casa para corujinhas.",
    brasil: null },

  { id: "melocacto", nome: "Coroa-de-frade", cientifico: "Melocactus", familia: "Cactáceas", ambiente: "desertos",
    onde: "Caatinga e restingas do Brasil",
    resumo: "Cacto redondo que, adulto, ganha um chapéu lanoso de onde saem flores e frutinhos rosados.",
    fatos: [
      "O chapéu, chamado cefálio, só aparece quando a planta está madura.",
      "A partir daí, ela para de engordar e passa a crescer só para cima.",
      "Lagartos comem os frutinhos e espalham as sementes."
    ],
    curiosidade: "O nome popular vem da semelhança com a cabeça raspada dos frades, coroada por um tufo.",
    brasil: "A Caatinga é o único grande bioma que só existe no Brasil." },

  { id: "babosa", nome: "Babosa", cientifico: "Aloe vera", familia: "Asfodeláceas", ambiente: "desertos",
    onde: "Península Arábica; cultivada em vasos do mundo inteiro",
    resumo: "Planta de folhas grossas cheias de um gel transparente e fresco.",
    fatos: [
      "O gel guarda a água que a planta usa na seca.",
      "Desde a Antiguidade é usada para aliviar pequenas queimaduras.",
      "Abre os poros à noite para economizar água."
    ],
    curiosidade: "O nome popular vem da baba do gel, que escorre quando a folha é cortada.",
    brasil: "Muitas casas brasileiras têm um vaso de babosa no quintal." },

  { id: "agave", nome: "Agave", cientifico: "Agave americana", familia: "Asparagáceas", ambiente: "desertos",
    onde: "Desertos do México",
    resumo: "Grande roseta de folhas duras que floresce uma única vez na vida.",
    fatos: [
      "Leva de dez a trinta anos para florescer.",
      "Então ergue uma haste de até oito metros, floresce e morre.",
      "Parentes próximos dão a tequila e o mezcal."
    ],
    curiosidade: "Em inglês ela é chamada de planta-século, pela longa espera até a flor.",
    brasil: "Outra agave, o sisal, faz da Bahia a maior produtora de fibra de sisal do mundo." },

  { id: "welwitschia", nome: "Welwítschia", cientifico: "Welwitschia mirabilis", familia: "Welwitschiáceas", ambiente: "desertos",
    onde: "Deserto do Namibe, em Angola e na Namíbia",
    resumo: "Planta estranhíssima, que tem apenas duas folhas durante toda a vida.",
    fatos: [
      "As duas folhas crescem sem parar e se rasgam em tiras com o vento.",
      "Algumas plantas têm mais de mil anos.",
      "O nevoeiro que vem do mar traz um pouco de umidade ao deserto."
    ],
    curiosidade: "Aparece no brasão da Namíbia.",
    brasil: null },

  /* ---------- MONTANHAS ---------- */
  { id: "edelvais", nome: "Edelvais", cientifico: "Leontopodium nivale", familia: "Asteráceas", ambiente: "montanhas",
    onde: "Rochedos altos dos Alpes",
    resumo: "Florzinha branca e aveludada, em forma de estrela, das encostas altas dos Alpes.",
    fatos: [
      "Os pelos brancos seguram o calor e protegem do sol forte.",
      "Cresce em rochas e fendas, acima de dois mil metros.",
      "É protegida por lei em vários países."
    ],
    curiosidade: "Ficou famosa no mundo todo com a canção Edelweiss, do filme A noviça rebelde.",
    brasil: null },

  { id: "genciana", nome: "Genciana", cientifico: "Gentiana acaulis", familia: "Gencianáceas", ambiente: "montanhas",
    onde: "Prados de montanha dos Alpes e dos Pireneus",
    resumo: "Flor em forma de trombeta, de um azul muito profundo, quase sem caule.",
    fatos: [
      "Fecha as flores quando o tempo fica nublado ou frio.",
      "Parentes de flor amarela têm raiz amarga, usada em licores e aperitivos.",
      "O azul intenso atrai abelhas e mamangavas da montanha."
    ],
    curiosidade: "“Azul genciana” virou nome de cor na pintura.",
    brasil: null },

  { id: "rododendro", nome: "Rododendro", cientifico: "Rhododendron ferrugineum", familia: "Ericáceas", ambiente: "montanhas",
    onde: "Encostas dos Alpes; parentes no Himalaia",
    resumo: "Arbusto das montanhas que se cobre de flores rosadas no começo do verão.",
    fatos: [
      "Rododendro quer dizer, em grego, “árvore de rosas”.",
      "No Himalaia há centenas de espécies, algumas do tamanho de árvores.",
      "Este, dos Alpes, é chamado de rosa-dos-alpes."
    ],
    curiosidade: "As azaleias dos nossos jardins também são rododendros.",
    brasil: "A azaleia é a flor-símbolo da cidade de São Paulo." },

  { id: "saxifraga", nome: "Saxífraga", cientifico: "Saxifraga", familia: "Saxifragáceas", ambiente: "montanhas",
    onde: "Rochas das montanhas e do Ártico",
    resumo: "Plantinhas em almofada que vivem nas fendas das pedras.",
    fatos: [
      "O nome quer dizer “quebra-pedra”, porque parecem abrir caminho na rocha.",
      "Uma espécie roxa floresce no extremo norte da Groenlândia.",
      "Algumas soltam pelas folhas uma crosta branca de calcário."
    ],
    curiosidade: "A quebra-pedra dos quintais brasileiros é outra planta, sem parentesco com esta.",
    brasil: null },

  { id: "primula", nome: "Prímula", cientifico: "Primula vulgaris", familia: "Primuláceas", ambiente: "montanhas",
    onde: "Bosques e encostas da Europa; muitas espécies no Himalaia",
    resumo: "Florzinha amarelo-clara que anuncia a primavera.",
    fatos: [
      "O nome vem de primus, primeiro: é das primeiras a florir.",
      "Há duas formas de flor, que só se cruzam uma com a outra.",
      "Formigas carregam as sementes e ajudam a espalhá-las."
    ],
    curiosidade: "Darwin passou anos estudando as duas formas de flor da prímula.",
    brasil: null },

  { id: "frailejon", nome: "Frailejón", cientifico: "Espeletia", familia: "Asteráceas", ambiente: "montanhas",
    onde: "Páramos dos Andes, na Colômbia, na Venezuela e no Equador",
    resumo: "Planta de folhas prateadas e peludas que, de longe, parece um frade de capuz.",
    fatos: [
      "As folhas velhas ficam presas ao tronco, como um cobertor.",
      "Cresce muito devagar, mais ou menos um centímetro por ano.",
      "Os páramos funcionam como esponjas e fornecem água a cidades como Bogotá."
    ],
    curiosidade: "Um frailejón da altura de uma pessoa pode ter mais de cem anos.",
    brasil: null },

  /* ---------- ÁGUAS ---------- */
  { id: "vitoriaregia", nome: "Vitória-régia", cientifico: "Victoria amazonica", familia: "Ninfeáceas", ambiente: "aguas",
    onde: "Lagos e igapós da Amazônia",
    resumo: "A maior folha flutuante do mundo, redonda como uma bandeja.",
    fatos: [
      "As folhas podem passar de dois metros de diâmetro.",
      "Por baixo, uma rede de nervuras com espinhos sustenta a folha e a protege dos peixes.",
      "A flor abre branca numa noite e, na seguinte, está cor-de-rosa."
    ],
    curiosidade: "A estrutura da folha inspirou o Palácio de Cristal, construído em Londres em 1851.",
    brasil: "Na lenda tupi, a índia Naiá, apaixonada pela Lua, virou a estrela das águas." },

  { id: "buriti", nome: "Buriti", cientifico: "Mauritia flexuosa", familia: "Palmeiras", ambiente: "aguas",
    onde: "Veredas do Cerrado e várzeas da Amazônia",
    resumo: "Palmeira alta que cresce onde há água, anunciando nascentes no meio do sertão.",
    fatos: [
      "Os frutos, cobertos de escamas cor de vinho, são ricos em vitamina A.",
      "Da folha se tira a palha do artesanato dos Lençóis Maranhenses.",
      "Araras fazem ninho nos troncos mortos."
    ],
    curiosidade: "É a palmeira das veredas de Guimarães Rosa, em Grande sertão: veredas.",
    brasil: "Para muitos povos do Cerrado e da Amazônia, é a árvore da vida." },

  { id: "papiro", nome: "Papiro", cientifico: "Cyperus papyrus", familia: "Ciperáceas", ambiente: "aguas",
    onde: "Margens do rio Nilo e lagos da África",
    resumo: "Junco alto de caule triangular e copa em forma de pompom.",
    fatos: [
      "Os egípcios cortavam o miolo do caule em tiras e as prensavam para fazer folhas de escrever.",
      "Também faziam com ele barcos, cestos e sandálias.",
      "Pode chegar a cinco metros de altura."
    ],
    curiosidade: "A palavra papel vem de papiro.",
    brasil: null },

  { id: "lotus", nome: "Lótus", cientifico: "Nelumbo nucifera", familia: "Nelumbonáceas", ambiente: "aguas",
    onde: "Lagos e tanques da Ásia",
    resumo: "Flor sagrada que nasce limpa da lama, erguida acima da água.",
    fatos: [
      "As folhas não molham: a água rola em gotas e leva a poeira junto.",
      "Encontraram na China sementes de mais de mil anos que ainda germinaram.",
      "A flor consegue se aquecer, como um bichinho de sangue quente."
    ],
    curiosidade: "Apesar da aparência, o lótus não é parente da vitória-régia; seus parentes mais próximos são os plátanos.",
    brasil: null },

  { id: "mangue", nome: "Mangue-vermelho", cientifico: "Rhizophora mangle", familia: "Rizoforáceas", ambiente: "aguas",
    onde: "Litorais tropicais das Américas e da África",
    resumo: "Árvore do manguezal, sustentada por raízes em arco que parecem pernas.",
    fatos: [
      "As raízes seguram a árvore na lama e respiram quando a maré baixa.",
      "A semente germina ainda presa à árvore e cai já como uma pequena muda.",
      "A muda boia no mar e pode viajar longe até encontrar uma praia."
    ],
    curiosidade: "Entre suas raízes se escondem filhotes de peixes, caranguejos e ostras.",
    brasil: "O litoral do Maranhão e do Pará tem um dos maiores manguezais contínuos do planeta." },

  { id: "nepenthes", nome: "Planta-jarro", cientifico: "Nepenthes", familia: "Nepentáceas", ambiente: "aguas",
    onde: "Florestas úmidas do Sudeste Asiático",
    resumo: "Planta carnívora com jarrinhos cheios de líquido na ponta das folhas.",
    fatos: [
      "Insetos são atraídos pelo néctar da borda, escorregam e caem no líquido.",
      "O líquido digere os insetos e alimenta a planta.",
      "Uma espécie de Bornéu oferece néctar a pequenos mamíferos, que deixam ali seus excrementos, um adubo valioso."
    ],
    curiosidade: "Nepenthes é o nome da bebida do esquecimento que Helena serve na Odisseia.",
    brasil: null },

  { id: "drosera", nome: "Drósera", cientifico: "Drosera rotundifolia", familia: "Droseráceas", ambiente: "aguas",
    onde: "Brejos e turfeiras do hemisfério norte",
    resumo: "Plantinha de folhas cobertas de gotas brilhantes e grudentas, como orvalho.",
    fatos: [
      "As gotas prendem pequenos insetos.",
      "Os pelinhos da folha se dobram devagar sobre a presa.",
      "Vive em solos encharcados e pobres, onde o inseto é um reforço de comida."
    ],
    curiosidade: "Darwin ficou fascinado por ela e escreveu um livro inteiro sobre plantas carnívoras.",
    brasil: "Há várias espécies de drósera nos campos úmidos do Brasil." },

  /* ---------- PERTO DE NÓS ---------- */
  { id: "mandioca", nome: "Mandioca", cientifico: "Manihot esculenta", familia: "Euforbiáceas", ambiente: "perto",
    onde: "Domesticada no sudoeste da Amazônia",
    resumo: "Arbusto de raízes grossas, base da alimentação de muitos povos da América tropical.",
    fatos: [
      "Foi domesticada pelos povos indígenas há uns dez mil anos.",
      "A mandioca-brava tem um veneno que sai quando a massa é ralada, espremida e torrada.",
      "Dela vêm a farinha, a tapioca, o polvilho e o tucupi."
    ],
    curiosidade: "Tem vários nomes pelo Brasil: aipim, macaxeira, maniva.",
    brasil: "O tipiti, cesto trançado para espremer a massa, é uma invenção indígena." },

  { id: "milho", nome: "Milho", cientifico: "Zea mays", familia: "Gramíneas", ambiente: "perto",
    onde: "Domesticado no México",
    resumo: "Capim gigante transformado, ao longo de milhares de anos, numa das plantas mais importantes do mundo.",
    fatos: [
      "Descende do teosinto, um capim de espiga minúscula com poucos grãos duros.",
      "Cada fio do cabelo do milho leva a um grão.",
      "Há milhos amarelos, brancos, vermelhos, roxos e pretos."
    ],
    curiosidade: "Para os maias, os primeiros seres humanos foram feitos de massa de milho.",
    brasil: "Pamonha, curau e canjica são a cara das festas de junho." },

  { id: "arroz", nome: "Arroz", cientifico: "Oryza sativa", familia: "Gramíneas", ambiente: "perto",
    onde: "Domesticado na China",
    resumo: "Capim de terrenos alagados, que alimenta mais de metade da humanidade.",
    fatos: [
      "É cultivado há cerca de nove mil anos.",
      "Canais de ar por dentro do caule levam oxigênio às raízes debaixo da água.",
      "Há milhares de variedades, de grão curto, longo, perfumado, vermelho ou preto."
    ],
    curiosidade: "Em várias línguas da Ásia, a palavra para arroz cozido é a mesma que quer dizer refeição.",
    brasil: "Arroz com feijão é uma combinação feliz: um completa o que falta no outro." },

  { id: "banana", nome: "Bananeira", cientifico: "Musa", familia: "Musáceas", ambiente: "perto",
    onde: "Sudeste Asiático e Nova Guiné",
    resumo: "Não é árvore: é uma erva gigante, de “tronco” feito de folhas enroladas.",
    fatos: [
      "Cada pé dá um único cacho e depois é substituído por um broto.",
      "As bananas que comemos quase não têm sementes; são plantadas por mudas.",
      "Por isso muitas bananeiras são iguais entre si, como gêmeas."
    ],
    curiosidade: "A banana mais vendida no mundo até os anos 1950 quase sumiu das plantações por causa de uma praga.",
    brasil: "Prata, nanica, maçã, ouro, da terra: o Brasil tem nome para banana de todo jeito." },

  { id: "cana", nome: "Cana-de-açúcar", cientifico: "Saccharum officinarum", familia: "Gramíneas", ambiente: "perto",
    onde: "Nova Guiné; trazida às Américas pelos europeus",
    resumo: "Capim alto de caule doce, de onde vêm o açúcar, a rapadura e a cachaça.",
    fatos: [
      "O caule guarda um caldo doce, a garapa.",
      "Foi a base da economia colonial do Brasil, movida pelo trabalho de pessoas escravizadas.",
      "Hoje também vira álcool combustível."
    ],
    curiosidade: "É parente do capim do quintal, só que muito maior.",
    brasil: "O Brasil é o maior produtor de cana-de-açúcar do mundo." },

  { id: "tomate", nome: "Tomate", cientifico: "Solanum lycopersicum", familia: "Solanáceas", ambiente: "perto",
    onde: "Parentes selvagens nos Andes; domesticado no México",
    resumo: "Fruto vermelho que só chegou às cozinhas da Europa depois de 1500.",
    fatos: [
      "É parente da batata, da berinjela, do pimentão e do fumo.",
      "Para a botânica, é um fruto; para a cozinha, um legume.",
      "Os primeiros tomates levados à Itália eram amarelos."
    ],
    curiosidade: "Daí o nome italiano pomodoro, “maçã de ouro”.",
    brasil: null },

  { id: "cha", nome: "Chá", cientifico: "Camellia sinensis", familia: "Teáceas", ambiente: "perto",
    onde: "Montanhas do sul da China",
    resumo: "Arbusto de folhas brilhantes, parente das camélias dos jardins.",
    fatos: [
      "Chá verde, preto e branco vêm da mesma planta.",
      "O que muda é o preparo das folhas depois da colheita.",
      "Os melhores chás vêm dos brotos mais novos."
    ],
    curiosidade: "Uma lenda chinesa conta que uma folha caiu por acaso na água quente de um imperador.",
    brasil: "Em Registro, no interior de São Paulo, imigrantes japoneses plantaram chá por décadas." },

  { id: "maracuja", nome: "Maracujá", cientifico: "Passiflora edulis", familia: "Passifloráceas", ambiente: "perto",
    onde: "Matas da América do Sul",
    resumo: "Trepadeira de flores espetaculares e frutos de polpa perfumada.",
    fatos: [
      "Sobe pelas cercas segurando-se com gavinhas em espiral.",
      "As flores grandes são polinizadas pelas mamangavas.",
      "Cada flor abre um único dia."
    ],
    curiosidade: "Os missionários viram na flor os símbolos da Paixão de Cristo; por isso é chamada flor-da-paixão.",
    brasil: "O Brasil é o maior produtor de maracujá do mundo." },

  { id: "dentedeleao", nome: "Dente-de-leão", cientifico: "Taraxacum officinale", familia: "Asteráceas", ambiente: "perto",
    onde: "Origem na Europa e na Ásia; hoje em gramados de todo o mundo",
    resumo: "Flor amarela que vira uma bola de sementes com paraquedas.",
    fatos: [
      "Cada semente tem um paraquedas de pelos que o vento leva para longe.",
      "As flores abrem de manhã e fecham ao entardecer.",
      "As folhas novas podem ir para a salada."
    ],
    curiosidade: "O nome vem das folhas recortadas, que lembram os dentes de um leão.",
    brasil: "Brota sozinho em gramados e calçadas, principalmente no Sul." }
];

/* Linha do tempo — a história das plantas */
window.HISTORIA = [
  { quando: "470 milhões de anos", titulo: "As primeiras plantas em terra",
    texto: "Plantinhas parecidas com os musgos de hoje saem da água e começam a cobrir as pedras úmidas. Sem raízes, bebem pela superfície do corpo.", img: "musgo" },
  { quando: "430 milhões de anos", titulo: "Canos por dentro",
    texto: "Surgem plantas com vasos que levam água do chão até a ponta. Com esse encanamento, podem crescer para cima. As samambaias e cavalinhas são herdeiras desse passo.", img: "cavalinha" },
  { quando: "385 milhões de anos", titulo: "As primeiras florestas",
    texto: "Aparecem as primeiras árvores, com troncos e raízes de verdade. As florestas mudam o ar e o solo do planeta.", img: "samambaia" },
  { quando: "320 milhões de anos", titulo: "As florestas do carvão",
    texto: "Pântanos imensos se enchem de árvores escamosas de até 40 metros. Seus troncos, enterrados por milhões de anos, viraram o carvão mineral.", img: "lepidodendro" },
  { quando: "250 milhões de anos", titulo: "O tempo das sementes",
    texto: "O clima fica mais seco. Plantas com sementes, que levam alimento e proteção para o filhote, ganham terreno. Os pinheiros e as cicas se espalham.", img: "cica" },
  { quando: "200 milhões de anos", titulo: "A era dos dinossauros",
    texto: "Ginkgos, cicas, coníferas e samambaias formam as paisagens por onde andam os dinossauros. Ainda não há flores.", img: "ginkgo" },
  { quando: "130 milhões de anos", titulo: "Nascem as flores",
    texto: "Surgem as primeiras plantas com flor. Contando com insetos para levar o pólen, elas se espalham depressa. As magnólias são de uma das linhagens mais antigas.", img: "magnolia" },
  { quando: "66 milhões de anos", titulo: "Depois do asteroide",
    texto: "Um asteroide extingue os grandes dinossauros. As samambaias são as primeiras a voltar sobre a terra arrasada; depois, as plantas com flor tomam conta.", img: "samambaia2" },
  { quando: "8 milhões de anos", titulo: "O mundo fica verde-capim",
    texto: "Com um clima mais seco, os campos de capim se espalham pelos continentes, e com eles os grandes rebanhos de animais.", img: "arroz" },
  { quando: "10 mil anos", titulo: "Gente que planta",
    texto: "Em vários lugares do mundo, as pessoas passam a guardar e plantar sementes: trigo, arroz, milho, mandioca. Começa a agricultura.", img: "milho" }
];
