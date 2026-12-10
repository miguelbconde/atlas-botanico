/* Coleções temáticas do Atlas Botânico. Cada planta é indicada pelo nome científico, como no catálogo. */
window.COLECOES = [
  {
    id: "aterro",
    nome: "Árvores do Aterro do Flamengo",
    frase: "O jardim de Burle Marx à beira da Baía de Guanabara",
    texto: [
      "O Parque do Flamengo foi construído sobre um aterro na Baía de Guanabara e inaugurado em 1965. A ideia foi de Lota de Macedo Soares, o projeto de Affonso Eduardo Reidy e o paisagismo de Roberto Burle Marx e sua equipe.",
      "Burle Marx plantou as árvores em grupos da mesma espécie, para que cada florada aparecesse com força, e escolheu plantas que florescem em épocas diferentes, de modo que o parque tivesse flores o ano inteiro. Trouxe árvores da Amazônia que ainda não se usavam em jardins e árvores tropicais de outros continentes. Muitas foram aclimatadas num viveiro montado no próprio aterro.",
      "O parque é tombado pelo Iphan desde 1965. Aqui estão as plantas do seu acervo que já têm prancha no atlas."
    ],
    fonte: "Ivete Mello Calil Farah, “A vegetação como acervo botânico no Parque do Flamengo, Rio de Janeiro”, Paisagem e Ambiente: Ensaios, v. 32, n. 48 (USP, 2021).",
    grupos: [
      { titulo: "Palmeiras", plantas: [
        ["Corypha umbraculifera", "Trazidas do exterior por Burle Marx. Cada palmeira floresce uma só vez, depois de décadas, e morre em seguida; as do Aterro floresceram em 2025."],
        ["Butia capitata", "Palmeira de folhas azuladas e frutinhos azedinhos."],
        ["Syagrus flexuosa", "Palmeira pequena dos campos e cerrados do Brasil."],
        ["Allagoptera arenaria", "Palmeirinha das restingas e dunas do litoral leste do Brasil."]
      ]},
      { titulo: "Árvores de flor", plantas: [
        ["Bombax ceiba", "Paineira asiática de grandes flores vermelhas, que se abrem com a árvore sem folhas."],
        ["Ceiba erianthos", "Paineira das encostas da Mata Atlântica. Burle Marx plantou paineiras de vários tons de rosa."],
        ["Pseudobombax ellipticum", "Flores de pincel, rosadas ou brancas, que se abrem antes das folhas."],
        ["Erythrina speciosa", "Mulungu do litoral, de flores vermelhas em pleno inverno."],
        ["Handroanthus heptaphyllus", "Ipê-roxo, que floresce no inverno."],
        ["Cassia grandis", "Cássia de cachos rosados e vagens compridas."],
        ["Parkinsonia aculeata", "Arvoreta espinhenta de flores amarelas e copa leve."]
      ]},
      { titulo: "Árvores da beira-mar", plantas: [
        ["Coccoloba uvifera", "Árvore de praia de folhas redondas e cachos de frutinhas."],
        ["Talipariti tiliaceum", "Algodoeiro-da-praia, de flores amarelas que ficam avermelhadas ao fim do dia."],
        ["Clusia fluminensis", "Arbusto das restingas fluminenses, de folhas grossas e brilhantes."],
        ["Schinus terebinthifolia", "Aroeira, cujos frutinhos vermelhos são a pimenta-rosa."],
        ["Sideroxylon obtusifolium", "Quixabeira, árvore espinhenta da Caatinga e das restingas."]
      ]},
      { titulo: "Raridades e gigantes", plantas: [
        ["Paubrasilia echinata", "A árvore que deu nome ao país."],
        ["Libidibia ferrea", "Pau-ferro, de tronco liso e manchado como pele de onça."],
        ["Pterygota brasiliensis", "Pau-rei, árvore alta e rara da Mata Atlântica."],
        ["Calycophyllum spruceanum", "Pau-mulato da Amazônia, que troca a casca todo ano e fica com o tronco liso e brilhante."],
        ["Hura crepitans", "Açacu, de tronco espinhento e frutos que estouram ao secar."],
        ["Chloroleucon tortum", "Árvore escultural de galhos torcidos, trazida de uma expedição à região de Cabo Frio."],
        ["Vachellia seyal", "Acácia africana de espinhos brancos."],
        ["Ficus cyclophylla", "Gameleira da Mata Atlântica. O parque tem 14 espécies de figueiras."]
      ]}
    ]
  },
  {
    id: "jardim-botanico",
    nome: "Árvores do Jardim Botânico do Rio",
    frase: "Duzentos anos de plantas vindas de todo o mundo",
    texto: [
      "O Jardim Botânico do Rio de Janeiro foi criado por D. João em 1808, para aclimatar especiarias e plantas úteis trazidas do Oriente. Com o tempo virou um grande arboreto, com plantas do Brasil e do mundo inteiro, e um dos centros de pesquisa botânica mais importantes do país.",
      "O símbolo do Jardim é a palmeira-imperial. A primeira muda foi plantada por D. João em 1809, e essa palmeira, a Palma Mater, viveu até 1972, quando foi derrubada por um raio. Em seu lugar foi plantada a Palma Filia."
    ],
    fonte: "Instituto de Pesquisas Jardim Botânico do Rio de Janeiro e verbete da Wikipédia em português; Trilha das Árvores Gigantes, segundo a Agência Brasil (2022).",
    grupos: [
      { titulo: "Nas aleias e no lago", plantas: [
        ["Roystonea oleracea", "A aleia principal tem cerca de 140 palmeiras-imperiais em perto de 740 metros. Chegam a 48 metros, a altura de um prédio de 15 andares."],
        ["Couroupita guianensis", "Na aleia Frei Custódio Serrão, com flores que nascem no tronco."],
        ["Ceiba pentandra", "Também na aleia Frei Custódio Serrão; uma das maiores árvores do mundo."],
        ["Paubrasilia echinata", "Na aleia Pedro Gordilho Pais Leme, junto às cascatas."],
        ["Victoria amazonica", "No lago Frei Leandro, com as ninfeias."],
        ["Ravenala madagascariensis", "Às margens do lago Frei Leandro."],
        ["Artocarpus heterophyllus", "Ao lado do Cômoro, perto do lago, fica a jaqueira onde Frei Leandro costumava se sentar."],
        ["Mangifera indica", "Frei Leandro, diretor entre 1824 e 1829, abriu aleias de mangueiras e jaqueiras."]
      ]},
      { titulo: "Na área amazônica", plantas: [
        ["Hevea brasiliensis", "A árvore da borracha."],
        ["Attalea speciosa", "Babaçu, a palmeira dos cocos oleosos."],
        ["Carapa guianensis", "Andiroba, de sementes que dão um óleo amargo."],
        ["Theobroma cacao", "O cacaueiro, de frutos que nascem no tronco."],
        ["Calycophyllum spruceanum", "Pau-mulato, nativo das várzeas do Amazonas."]
      ]},
      { titulo: "Na Trilha das Árvores Gigantes", texto: "Medidas no arboreto do Jardim, segundo a Agência Brasil (2022).", plantas: [
        ["Khaya senegalensis", "Mogno-africano de 49,1 metros, a maior árvore da coleção."],
        ["Eucalyptus globulus", "Eucalipto de 39,5 metros, vindo da Austrália."],
        ["Parkia pendula", "Fava-de-bolota de 34,5 metros, de flores em bolas que pendem de longos cabos."],
        ["Durio zibethinus", "Durião de 33 metros, do Sudeste da Ásia, famoso pelo fruto de cheiro fortíssimo."],
        ["Cariniana legalis", "Jequitibá-rosa de 31 metros, árvore que só existe no Brasil."]
      ]},
      { titulo: "As plantas que o Jardim veio aclimatar", texto: "Especiarias e plantas úteis que o príncipe regente queria cultivar no Brasil. Nem todas vingaram.", plantas: [
        ["Camellia sinensis", "As primeiras mudas de chá chegaram de Macau em 1812, e trabalhadores chineses vieram cuidar da plantação."],
        ["Syzygium aromaticum", "O cravo-da-índia estava entre as mudas orientais do viveiro em 1810."],
        ["Myristica fragrans", "A noz-moscada era uma das especiarias que o Jardim foi criado para aclimatar."],
        ["Cinnamomum verum", "A canela, outra das especiarias do Oriente."],
        ["Piper nigrum", "A pimenta-do-reino, também entre as especiarias."],
        ["Morus nigra", "Amoreiras plantadas a partir de 1838 para alimentar bichos-da-seda."]
      ]}
    ]
  },
  {
    id: "frutas",
    nome: "Frutas do Brasil",
    frase: "As nativas e as que vieram de longe e ficaram",
    texto: [
      "O Brasil é um dos maiores produtores de frutas do mundo e tem centenas de frutas nativas, muitas delas conhecidas só na sua região.",
      "A coleção junta as frutas que nasceram aqui, em todos os biomas, e as que vieram de outros continentes e entraram tanto na vida brasileira que parecem daqui."
    ],
    fonte: "Josué Francisco da Silva Junior e Fernanda Vidigal Duarte Souza (org.), A arca de Noé das frutas nativas brasileiras (Embrapa, 2021).",
    grupos: [
      { titulo: "Nascidas aqui", plantas: [
        ["Anacardium occidentale", "O caju de verdade é a castanha; a parte suculenta é o pedúnculo."],
        ["Psidium guajava", ""], ["Eugenia uniflora", ""], ["Plinia cauliflora", ""],
        ["Bertholletia excelsa", ""], ["Theobroma grandiflorum", ""], ["Theobroma cacao", ""],
        ["Euterpe oleracea", ""], ["Euterpe edulis", "Palmeira da Mata Atlântica, prima do açaí, de frutos igualmente roxos."],
        ["Bactris gasipaes", ""], ["Mauritia flexuosa", ""], ["Platonia insignis", ""], ["Pouteria caimito", ""],
        ["Caryocar brasiliense", ""], ["Hancornia speciosa", ""], ["Annona crassiflora", "O araticum do Cerrado, parente da fruta-do-conde."],
        ["Dipteryx alata", "Do baru se come a castanha, torrada."],
        ["Byrsonima crassifolia", ""], ["Spondias tuberosa", "O umbuzeiro guarda água nas raízes e dá frutos na seca do Sertão."],
        ["Spondias mombin", ""], ["Genipa americana", ""], ["Inga edulis", "A polpa branca e doce envolve as sementes dentro da vagem."],
        ["Talisia esculenta", ""], ["Psidium cattleyanum", ""], ["Plinia edulis", ""], ["Eugenia brasiliensis", ""],
        ["Eugenia pyriformis", ""], ["Campomanesia xanthocarpa", ""], ["Myrciaria dubia", "Uma das frutas mais ricas em vitamina C do mundo."],
        ["Butia capitata", ""], ["Passiflora edulis", ""], ["Ananas comosus", "O abacaxi foi domesticado pelos povos indígenas da América do Sul."]
      ]},
      { titulo: "Vieram de longe e ficaram", plantas: [
        ["Mangifera indica", "Veio da Índia pelas rotas portuguesas."], ["Artocarpus heterophyllus", "Também da Índia; hoje se espalha sozinha pela Mata Atlântica."],
        ["Musa × paradisiaca", ""], ["Cocos nucifera", ""], ["Averrhoa carambola", ""], ["Syzygium malaccense", ""],
        ["Tamarindus indica", ""], ["Artocarpus altilis", ""], ["Persea americana", "Do México e da América Central."],
        ["Carica papaya", "Da América Central."], ["Citrus sinensis", "A laranja veio da Ásia com os portugueses."],
        ["Malpighia emarginata", "Das Antilhas."], ["Annona muricata", ""], ["Annona squamosa", ""],
        ["Manilkara zapota", "Do México e da América Central."], ["Spondias dulcis", "Das ilhas do Pacífico."]
      ]}
    ]
  }
];
