"""Segunda leva de plantas com aquarelas da Viagem Filosófica (Biblioteca Nacional).
Acrescenta catálogo, fichas, trecho da Wikipédia (quando há um bom) e manifesto de imagens.
Uso: python3 ferramentas/novas_viagem_filosofica_2.py <pasta-das-imagens>   (depois: gerar_extras.py e gerar_sw.py)
"""
import json, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
VF = 'Aquarela da Viagem Filosófica de Alexandre Rodrigues Ferreira, Biblioteca Nacional'
BI = ', da Coleção Brasiliana Iconográfica.jpg'
FR, CO = 'José Joaquim Freire', 'Joaquim José Codina'

def W(t, u, a=1): return dict(t=t, u='https://pt.wikipedia.org/wiki/' + u, a=a)

P = [
 dict(id='guanandi', n='Guanandi', c='Calophyllum brasiliense', f='Calofiláceas', o='Matas úmidas e brejosas, da Amazônia a Santa Catarina', b=['mata-atlantica', 'amazonia', 'alagados', 'tropical-umida'],
  nota='Árvore de beira de rio e de brejo, de folhas lustrosas e um látex amarelo e grudento.',
  img=('guanandi', '(Calophyllum brasiliense)', VF),
  ficha=dict(resumo='Árvore grande das matas úmidas, de folhas brilhantes, flores brancas e frutos redondos procurados pelos bichos.',
   fatos=['Cresce em solos encharcados, onde poucas árvores aguentam.', 'O tronco solta devagar um látex amarelo e pegajoso, o bálsamo-de-landim.', 'Tucanos, morcegos e veados comem os frutos e espalham as sementes; as águas também as levam.'],
   curiosidade='O nome vem do tupi e quer dizer “o que é grudento”, por causa do látex.',
   brasil='Na Amazônia, é mais conhecido como jacareúba; no Sudeste, como guanandi.'),
  wiki=W('O guanandi ou jacareúba (Calophyllum brasiliense Cambess.) é uma árvore brasileira da família Calophyllaceae (antigamente classificada como Clusiaceae ou Guttiferae). Altura de 20 a 30 m, tronco com diâmetro entre 40 e 60 cm, copa arredondada. O tronco segrega látex amarelo e pegajoso, que demora a sair.', 'Guanandi')),
 dict(id='taxi-branco', n='Taxi-branco', c='Tachigali vulgaris', f='Fabáceas', o='Cerrados e matas da Amazônia e do Brasil Central', b=['cerrado', 'amazonia', 'tropical-savanas'],
  nota='Árvore pioneira de crescimento rápido, que se dá bem em solo pobre e dá um carvão excelente.',
  img=('taxi-branco', '(Sclerobium paniculatum)', 'No original, Sclerobium paniculatum, nome antigo do taxi-branco. ' + VF),
  ficha=dict(resumo='Árvore de crescimento rápido, com longos cachos de flores amarelo-claras e perfumadas.',
   fatos=['Cresce depressa e aguenta solos pobres e muito quentes.', 'Como outras leguminosas, abriga nas raízes bactérias que fixam o nitrogênio do ar.', 'É plantada para recuperar áreas degradadas, inclusive minas abandonadas.'],
   curiosidade='Ao contrário da maioria das árvores tropicais, forma anéis de crescimento anuais no tronco.',
   brasil='No Cerrado é chamada de carvoeiro, pela qualidade da lenha e do carvão.'),
  wiki=W('Tachigali vulgaris é uma espécie arbórea nativa da América do Sul, com predominância na região amazônica e no Cerrado brasileiro. O tachi ou carvoeiro, como é chamada vulgarmente, é uma espécie pioneira de crescimento bastante rápido e poucas necessidades nutricionais, sendo adaptada a solos pobres em nutrientes e climas quentes.', 'Tachigali_vulgaris')),
 dict(id='pau-de-rosas', n='Pau-de-rosas', c='Physocalymma scaberrimum', f='Litráceas', o='Cerrados e matas do Brasil Central e da Amazônia', b=['cerrado', 'amazonia', 'tropical-savanas'],
  nota='Árvore que se cobre de flores rosa-magenta, às vezes quando já perdeu as folhas.',
  img=('pau-de-rosas', '(Physocalyma florida, Pohl.)', 'No original, Physocalymma florida (escrito “Physocalyma”), nome antigo do pau-de-rosas. ' + VF),
  ficha=dict(resumo='Árvore do Cerrado e da Amazônia, de folhas ásperas e cachos de flores rosa-arroxeadas.',
   fatos=['É a única espécie do seu gênero.', 'As folhas são ásperas ao toque, como uma lixa fina.', 'Os frutos são cápsulas infladas, com sementinhas aladas.'],
   curiosidade='Apesar das flores vistosas, ainda é pouco plantada em jardins; em Manaus, enfeita algumas ruas.',
   brasil='Também é chamada de cega-machado, itaúba-de-capoeira e resedá-brasileiro.'),
  wiki=W('O pau-de-rosa (Physocalymma scaberrimum Pohl) é uma espécie de planta da família Lythraceae. É a única espécie do gênero monotípico Physocalymma, sendo também conhecida pelos nomes grão-de-porco e itaúba-de-capoeira. Quando adulto, o pau-de-rosa apresenta-se como uma árvore com entre 3 e 25 metros de altura, casca espessa e fendida; caducifólia.', 'Pau-de-rosa')),
 dict(id='anani', n='Anani', c='Symphonia globulifera', f='Clusiáceas', o='Matas alagáveis da Amazônia e da Mata Atlântica; também na África', b=['amazonia', 'mata-atlantica', 'alagados', 'tropical-umida'],
  nota='Árvore de terreno alagado, de flores vermelhas e um látex amarelo que endurece como breu.',
  img=('anani', '(Moronocea coccinea, Aubl.).', 'No original, Moronobea coccinea (escrito “Moronocea”), nome antigo do anani. ' + VF),
  ficha=dict(resumo='Árvore de até 40 metros, de raízes em escora, flores vermelhas e um látex amarelo vivo.',
   fatos=['Prefere terrenos que alagam, nas várzeas e nos igapós.', 'O látex endurece e escurece; misturado com cera, vira um breu para calafetar barcos.', 'Ocorre também na África tropical, do outro lado do Atlântico.'],
   curiosidade='Um pica-pau de penas alaranjadas está entre os polinizadores de suas flores, descoberta de pesquisadores da Embrapa.',
   brasil='Povos indígenas da Amazônia usam a resina para fixar as pontas das flechas.'),
  wiki=W('Symphonia globulifera, vulgarmente chamado oanani, guanandi, olandi, anani e ananim, é uma árvore nativa da América Latina e da África tropical. Sua madeira é castanha, pesada, dura e com aproveitamento econômico. É uma árvore de até 40 metros de altura, com preferência por terrenos alagadiços. Seu tronco solta um látex de um amarelo intenso.', 'Symphonia_globulifera')),
 dict(id='sorva', n='Sorva', c='Couma macrocarpa', f='Apocináceas', o='Floresta amazônica', b=['amazonia', 'tropical-umida'],
  nota='Árvore amazônica de látex doce e frutos pegajosos do tamanho de um limão.',
  img=('sorva', '(Couma macrocarpa)', VF),
  ficha=dict(resumo='Árvore grande da Amazônia, de flores rosadas e frutos redondos de polpa doce.',
   fatos=['O látex é adocicado e pode ser bebido misturado com água ou café.', 'Os frutos, pegajosos por fora, são comidos maduros.', 'O látex da sorva já foi exportado para fazer goma de mascar.'],
   curiosidade='Outro de seus nomes, cumã-uaçu, quer dizer em tupi “sorva grande”.',
   brasil='Na Amazônia, também se chama sorveira e sorva-grande.'),
  wiki=W('Couma macrocarpa, popularmente conhecido como cumã-uaçu, sorva-grande e sorveira, é uma árvore da família das apocináceas. Os frutos são bagas comestíveis pegajosas do tamanho de limões. O látex é adocicado, podendo ser ingerido com água ou café.', 'Couma_macrocarpa', 0)),
 dict(id='jeniparana', n='Jeniparana', c='Gustavia augusta', f='Lecitidáceas', o='Amazônia e matas úmidas do Nordeste', b=['amazonia', 'tropical-umida'],
  nota='Arvoreta de beira de igarapé, de flores grandes, brancas e rosadas, parente da castanha-do-pará.',
  img=('jeniparana', '(Gustavia Augusta)', VF),
  ficha=dict(resumo='Árvore pequena de folhas longas e flores grandes e perfumadas, cheias de estames.',
   fatos=['As flores, brancas com tons de rosa, chegam a uns 10 centímetros.', 'Folhas e madeira cheiram mal quando cortadas; daí o nome pau-fedorento.', 'É da mesma família da castanha-do-pará e da sapucaia.'],
   curiosidade='O nome do gênero homenageia o rei Gustavo III, da Suécia.',
   brasil='Também se chama jenipaparana, mucurão e general.'),
  wiki=W('A jeniparana (Gustavia augusta) é uma espécie de árvore da família Lecythidaceae. Outros nomes populares incluem jenipaparana, jandiparana, pau-fedorento, general, mucurão.', 'Jeniparana', 0)),
 dict(id='sucuuba', n='Sucuuba', c='Himatanthus sucuuba', f='Apocináceas', o='Floresta amazônica', b=['amazonia', 'tropical-umida'],
  nota='Árvore amazônica de flores brancas e um látex branco muito usado na medicina popular.',
  img=('sucuuba', '(Himatanthus sucuuba, Woods.).', VF),
  ficha=dict(resumo='Árvore de casca grossa e flores brancas perfumadas, cujo tronco verte um leite branco.',
   fatos=['Ferida, a casca solta um látex branco e grosso.', 'As flores são brancas e perfumadas.', 'Os frutos vêm aos pares e soltam sementes com asas.'],
   curiosidade='É parente da alamanda e da janaguba, outras plantas de látex.',
   brasil='Nas feiras do Pará, o “leite de sucuuba” é vendido como remédio caseiro.'),
  wiki=None),
 dict(id='trapia', n='Trapiá', c='Crateva tapia', f='Caparáceas', o='Matas secas e beiras de rio, do México ao Brasil', b=['caatinga', 'amazonia', 'tropical-seca'],
  nota='Árvore de folhas de três folíolos e flores de estames compridos, como pincéis.',
  img=('trapia', '(Crataeva tapia, Linn.)', 'No original, Crataeva, grafia antiga de Crateva. ' + VF),
  ficha=dict(resumo='Árvore de copa larga, de folhas em três partes e flores claras de estames longos.',
   fatos=['Cada folha tem três folíolos, como a do feijão.', 'Os frutos são redondos e amarelados, de polpa comestível e cheiro forte.', 'Gosta de solos arenosos e de beira de rio.'],
   curiosidade='O nome tapiá vem do tupi antigo.',
   brasil='No Nordeste é mais chamada de trapiá; em outras regiões, de tapiá.'),
  wiki=None),
 dict(id='maraja', n='Marajá', c='Bactris maraja', f='Arecáceas', o='Matas úmidas e várzeas da Amazônia', b=['amazonia', 'alagados'],
  nota='Palmeirinha espinhenta da Amazônia, de cachos de frutinhos roxos comestíveis.',
  img=('maraja', '(Bactris Maraja, Mart.).', VF),
  ficha=dict(resumo='Palmeira pequena, em touceiras, de troncos finos cobertos de espinhos pretos.',
   fatos=['Cresce à sombra das árvores maiores, perto da água.', 'Os frutinhos roxo-escuros têm polpa adocicada.', 'É prima da pupunha, do mesmo gênero Bactris.'],
   curiosidade='Até as folhas são protegidas por espinhos.',
   brasil='Comum nas beiras de rio do Pará e do Amazonas.'),
  wiki=None),
 dict(id='pepino-do-mato', n='Pepino-do-mato', c='Ambelania acida', f='Apocináceas', o='Amazônia oriental e Guianas', b=['amazonia', 'tropical-umida'],
  nota='Arvoreta amazônica de frutos alongados, comestíveis depois de descascados.',
  img=('pepino-do-mato~2', '(Ambelania tenniflora, Müll)', 'No original, Ambelania tenuiflora (escrito “tenniflora”), nome antigo do pepino-do-mato. ' + VF),
  ficha=dict(resumo='Árvore pequena de frutos verdes e alongados, que lembram pepinos.',
   fatos=['A casca do fruto solta um látex branco e precisa ser tirada.', 'A polpa é comestível, ao natural ou em doce.', 'Em grande quantidade, o fruto solta o intestino.'],
   curiosidade='É parente da sorva e da sucuuba, outras árvores de látex da Amazônia.',
   brasil='Ocorre no Pará, no Amapá e no Amazonas.'),
  wiki=W('O pepino-do-mato (Ambelania acida) é uma árvore da família das apocináceas que é nativa das Guianas e dos estados do Brasil próximos às Guianas. Tais árvores possuem folhas opostas e flores em corimbos axilares; seus frutos podem ser comestíveis, desde que retirado o epicarpo lactescente. Contudo, podem ter efeito laxativo quando ingeridos em grande quantidade.', 'Pepino-do-mato', 0)),
 dict(id='pau-roxo', n='Pau-roxo', c='Peltogyne densiflora', f='Fabáceas', o='Floresta amazônica', b=['amazonia', 'tropical-umida'],
  nota='Árvore amazônica cuja madeira, cortada, vai ficando roxa com a luz e o ar.',
  img=('pau-roxo', '(Peltogyne densiflora, Spr.).', VF),
  ficha=dict(resumo='Árvore alta da Amazônia, de florzinhas brancas e madeira de cor púrpura.',
   fatos=['Recém-cortada, a madeira é parda e vai ficando roxa com o tempo.', 'É muito dura, procurada para pisos, móveis e peças torneadas.', 'O gênero tem pouco mais de vinte espécies, todas das Américas.'],
   curiosidade='No comércio internacional, essa madeira é vendida como purpleheart, “coração roxo”.',
   brasil='Também é chamada de roxinho.'),
  wiki=None),
 dict(id='mussambe', n='Mussambê', c='Tarenaya spinosa', f='Cleomáceas', o='Beiras de rio e terrenos abertos da América do Sul', b=['tropical-umida', 'tropical-seca'],
  nota='Erva alta de flores claras com estames longuíssimos, como patas de aranha.',
  img=('mussambe', '(Cleome spinosa, Wilh.)', 'No original, Cleome spinosa, nome antigo do mussambê. ' + VF),
  ficha=dict(resumo='Planta de cheiro forte, caule com espinhos pequenos e flores de estames compridos.',
   fatos=['Os estames muito longos dão às flores um ar de aranha.', 'Caule e folhas têm pelos grudentos e espinhos miúdos.', 'É parente da flor-aranha cultivada em jardins.'],
   curiosidade='No Nordeste, o xarope de mussambê é remédio caseiro antigo para tosse.',
   brasil='Nasce sozinha em terrenos baldios, roças e beiras de rio.'),
  wiki=None),
 dict(id='chicha', n='Chichá', c='Sterculia chicha', f='Malváceas', o='Florestas úmidas do Brasil, sobretudo na Mata Atlântica do Sudeste', b=['mata-atlantica', 'amazonia', 'tropical-umida'],
  nota='Árvore de frutos lenhosos em gomos, que se abrem e mostram sementes comestíveis.',
  img=('chicha', '(Sterculia chicha)', VF),
  ficha=dict(resumo='Árvore grande de frutos em gomos avermelhados, que se abrem mostrando sementes escuras.',
   fatos=['As sementes, torradas ou cozidas, lembram o amendoim.', 'Por dentro, o fruto tem pelos que irritam a pele: é preciso cuidado ao abrir.', 'A madeira é leve; daí nomes como pau-de-boia.'],
   curiosidade='O fruto se chama xixá; a árvore, chichá. Os dois nomes vêm do tupi.',
   brasil='Também é chamada de axixá e arachichá.'),
  wiki=W('Sterculia chicha é uma árvore da subfamília Sterculioideae (Malvaceae), também conhecida como chichá, boia-unha-d\'anta, pau-de-cortiça, pau-de-boia, arachichá, araxixá, axixá e bóia. O fruto se chama xixá (não confundir com o nome da árvore, que é chichá).', 'Sterculia_chicha', 0)),
 dict(id='sapucaia', n='Sapucaia', c='Lecythis pisonis', f='Lecitidáceas', o='Mata Atlântica, do Ceará ao Rio de Janeiro, e Amazônia', b=['mata-atlantica', 'amazonia', 'tropical-umida'],
  nota='Árvore enorme de folhas novas cor-de-rosa e frutos como potes com tampa, cheios de castanhas.',
  img=None,
  ficha=dict(resumo='Árvore alta, de flores lilases e frutos lenhosos em forma de pote com tampa.',
   fatos=['Quando o fruto amadurece, a tampa cai e as castanhas ficam à mostra.', 'As castanhas são comestíveis e disputadíssimas por macacos e morcegos.', 'Na brotação, a copa inteira fica cor-de-rosa.'],
   curiosidade='O ditado “macaco velho não mete a mão em cumbuca” costuma ser ligado ao fruto da sapucaia.',
   brasil='É muito plantada em parques e jardins do Rio de Janeiro e de São Paulo.'),
  wiki=W('A sapucaia (nome científico: Lecythis pisonis) é uma árvore brasileira que vai do Ceará ao Rio de Janeiro, com bastante predominância nos estados do Espírito Santo e Bahia e são encontradas na Amazônia e na mata atlântica.', 'Lecythis_pisonis', 0)),
 dict(id='mutamba', n='Mutamba', c='Guazuma ulmifolia', f='Malváceas', o='Do México ao Brasil, em quase todos os biomas', b=['amazonia', 'mata-atlantica', 'cerrado', 'caatinga', 'tropical-seca'],
  nota='Árvore de boa sombra, de frutinhos pretos e verrugosos com polpa doce.',
  img=('mutamba', '(Gnozuma)', 'Identificado no original como “Gnozuma”, grafia de Guazuma, o gênero da mutamba; a espécie não é indicada. ' + VF),
  ficha=dict(resumo='Árvore de crescimento rápido e copa larga, de frutos duros e escuros cheios de mucilagem doce.',
   fatos=['Os frutos lembram figo seco e se comem frescos ou cozidos.', 'Macacos, veados e o gado procuram os frutos e as folhas.', 'As flores, pequenas e amareladas, dão um mel muito bom.'],
   curiosidade='No sertão nordestino, os frutos fervidos em óleo dão o “óleo de mutamba”, passado no cabelo.',
   brasil='Ocorre naturalmente em todos os estados brasileiros.'),
  wiki=W('A Guazuma ulmifolia é espécie arbórea pioneira, integrante da família Malvaceae, conhecida com os nomes populares mutamba, mutambo, mucungo, fruta-de-macaco, embireira e pau-de-pomba, entre outros. É uma árvore que ocorre nativamente do México ao Brasil. A árvore apresenta crescimento rápido e atinge de oito a dezesseis metros de altura.', 'Mutambo')),
 dict(id='cupuacu', n='Cupuaçu', c='Theobroma grandiflorum', f='Malváceas', o='Amazônia; mais plantado no Pará, no Amazonas e no Amapá', b=['amazonia', 'tropical-umida'],
  nota='Parente do cacau, de frutos grandes e marrons com polpa branca, ácida e perfumada.',
  img=('theo1', '(Theobroma) (1)', 'Na folha, “Fructus arboris Cupuaçú”: o fruto do cupuaçu, inteiro e cortado; o catálogo registra apenas o gênero, Theobroma. ' + VF),
  ficha=dict(resumo='Árvore da Amazônia, parente do cacau, de frutos ovais de casca dura e aveludada.',
   fatos=['Um só fruto pode pesar mais de um quilo.', 'A polpa, ácida e muito perfumada, vira suco, sorvete, creme e doce.', 'Das sementes se faz o cupulate, um chocolate de cupuaçu.'],
   curiosidade='Estudos genéticos indicam que os povos da Amazônia o domesticaram há milhares de anos, a partir de uma árvore selvagem, o cupuí.',
   brasil='Pará, Amazonas e Amapá são os maiores produtores.'),
  wiki=W('Theobroma grandiflorum, comumente conhecido como cupuaçu, é uma árvore da floresta tropical relacionada ao cacau. Nativo e comum em toda a bacia amazônica, é cultivado nas selvas do norte do Brasil, com maior produção no Pará, Amazonas e Amapá. A polpa do fruto do cupuaçu é utilizada para fazer sorvetes e outros produtos. De sua semente é produzido o cupulate (chocolate de cupuaçu).', 'Cupua%C3%A7u')),
 dict(id='chanana', n='Chanana', c='Turnera ulmifolia', f='Turneráceas', o='México e Antilhas; espalhada pela América tropical', b=['tropical-seca', 'tropical-umida'],
  nota='Ervinha de flores amarelas que se abrem de manhã e se fecham no começo da tarde.',
  img=('chanana', '(Turnera ulmifolia, Linn.)', VF),
  ficha=dict(resumo='Pequeno arbusto de folhas serrilhadas e flores amarelas de cinco pétalas.',
   fatos=['As flores duram um só dia: abrem de manhã e murcham à tarde.', 'Nasce sozinha em jardins, calçadas e beiras de estrada.', 'É visitada por abelhas e borboletas.'],
   curiosidade='Pesquisas recentes estudam seus extratos contra bactérias resistentes a antibióticos.',
   brasil='Também é chamada de flor-do-guarujá; no Brasil, a chanana mais comum é uma parente, a Turnera subulata.'),
  wiki=None),
 dict(id='lombrigueira', n='Erva-lombrigueira', c='Spigelia anthelmia', f='Loganiáceas', o='América tropical', b=['tropical-umida', 'tropical-seca'],
  nota='Ervinha de flores rosadas, venenosa, antigamente usada contra vermes.',
  img=('lombrigueira', '(Spigelia anthelmintica, L.)', 'No original, Spigelia anthelmintica, variante do nome Spigelia anthelmia. ' + VF),
  ficha=dict(resumo='Erva pequena de folhas em roseta no alto do caule e espigas de florzinhas rosadas.',
   fatos=['É venenosa: contém espigelina, perigosa até para o gado.', 'Já foi usada contra vermes, daí o nome; hoje não se recomenda.', 'Nasce em quintais, roças e terrenos abertos.'],
   curiosidade='Outro nome popular, arapabaca, vem do tupi.',
   brasil='Também é chamada de espigélia e lombrigueira.'),
  wiki=W('Spigelia anthelmia, conhecido popularmente como arapabaca, espigélia, erva-lombrigueira e lombrigueira, é uma planta da família das loganiáceas. Contém o princípio ativo espigelina, que é venenoso, narcótico e mortal para o gado.', 'Spigelia_anthelmia')),
]
EXTRA_IMG = [
 ('sorva', 'sorva~2', '(Coumo utilis Muell)', 'Uma parente próxima, a sorvinha (Couma utilis). ' + VF),
 ('pepino-do-mato', 'pepino-do-mato', '(Ambelania tenuiflora, Aubl.).', 'O fruto inteiro e cortado, com o nome “pepino do mato” escrito na folha. ' + VF),
]
# sapucaia: a prancha principal e as extras são escolhidas entre as cinco aquarelas de Lecythis (ver SAPUCAIA abaixo)
SAPUCAIA = [('principal', 'lec1', '(Lecythis) (1)', 'Uma sapucaia, com o fruto em forma de pote; o original indica apenas o gênero, Lecythis. ' + VF),
            ('sapucaia', 'lec4', '(Lecythis) (4)', 'Outra Lecythis, com o fruto aberto e a tampa; a espécie não é indicada. ' + VF)]  # [(chave_local, titulo, legenda, principal?)]
AUTOR = {}  # chave_local -> autor (padrão: Freire)

def carrega(p):
    s = open(R + p, encoding='utf-8').read(); return s[: s.index('=') + 1], json.loads(s[s.index('=') + 1:].strip().rstrip(';'))
def salva(p, pre, d):
    open(R + p, 'w', encoding='utf-8').write(pre + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';')

def main(pasta, autores):
    pre, cat = carrega('data/catalogo.js')
    ids = {p['id'] for p in cat}
    ult = max(i for i, p in enumerate(cat) if p.get('d'))
    novos = [dict(id=p['id'], n=p['n'], c=p['c'], f=p['f'], o=p['o'], b=p['b'], nota=p['nota'], i='c-' + p['id'], d=1) for p in P if p['id'] not in ids]
    cat[ult + 1:ult + 1] = novos
    salva('data/catalogo.js', pre, cat)
    prew, Wk = carrega('data/wiki.js')
    for p in P:
        if p['wiki']: Wk[p['c']] = p['wiki']
    salva('data/wiki.js', prew, Wk)
    fx = open(R + 'data/fichas.js', encoding='utf-8').read().rstrip()
    assert fx.endswith('};')
    add = ''
    for p in P:
        if f'\n{json.dumps(p["c"], ensure_ascii=False)}:' in fx: continue
        f = p['ficha']
        add += ',\n' + json.dumps(p['c'], ensure_ascii=False) + ': { resumo: ' + json.dumps(f['resumo'], ensure_ascii=False) + ', fatos: ' + json.dumps(f['fatos'], ensure_ascii=False) + ', curiosidade: ' + json.dumps(f['curiosidade'], ensure_ascii=False) + ', brasil: ' + json.dumps(f['brasil'], ensure_ascii=False) + ' }'
    open(R + 'data/fichas.js', 'w', encoding='utf-8').write(fx[:-2].rstrip() + add + '\n};\n')
    man = json.load(open(R + 'ferramentas/extras.json'))
    for p in P:
        if not p['img']: continue
        src, tit, leg = p['img']
        man['principal:' + p['id']] = dict(id=p['id'], principal=True, src=f'{pasta}/{src}.jpg', file=tit + BI, autor=autores.get(src, FR), ano='c. 1785–1792', legenda=leg, licenca='Domínio público')
    for pid, src, tit, leg in EXTRA_IMG + SAPUCAIA:
        principal = pid == 'principal'
        if principal:
            man['principal:sapucaia'] = dict(id='sapucaia', principal=True, src=f'{pasta}/{src}.jpg', file=tit + BI, autor=autores.get(src, FR), ano='c. 1785–1792', legenda=leg, licenca='Domínio público')
        else:
            man[src] = dict(id=pid, src=f'{pasta}/{src}.jpg', file=tit + BI, autor=autores.get(src, FR), ano='c. 1785–1792', legenda=leg, licenca='Domínio público')
    json.dump(man, open(R + 'ferramentas/extras.json', 'w'), ensure_ascii=False, indent=1)
    print('novas:', len(novos))

if __name__ == '__main__':
    main(sys.argv[1], json.load(open(sys.argv[2])) if len(sys.argv) > 2 else {})
