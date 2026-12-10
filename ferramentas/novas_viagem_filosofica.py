"""Acrescenta ao Atlas as 12 plantas novas da Viagem Filosófica: catálogo, fichas, trecho da Wikipédia e manifesto de imagens."""
import json, sys
R = '/home/claude/atlas-botanico/'
VF = 'Aquarela da Viagem Filosófica de Alexandre Rodrigues Ferreira, Biblioteca Nacional'
BI = ', da Coleção Brasiliana Iconográfica.jpg'

P = [
 dict(id='acai', n='Açaí', c='Euterpe oleracea', f='Arecáceas', o='Várzeas e beiras de rio do estuário amazônico', b=['amazonia', 'alagados'],
  nota='Palmeira de vários troncos finos, com cachos de frutinhas roxas, que cresce na beira dos rios da Amazônia.',
  img=('acai', '(Euterpe oleracea, Mart.).', 'José Joaquim Freire', VF),
  ficha=dict(resumo='Palmeira que cresce em touceiras na beira dos rios amazônicos, com cachos de frutinhas quase pretas.',
   fatos=['Cada pé forma uma touceira, com vários troncos finos que passam dos 15 metros.', 'A polpa batida com água vira o “vinho” de açaí, que no Pará se come com farinha e peixe.', 'Do miolo do tronco se tira palmito.'],
   curiosidade='Para colher os cachos, o apanhador sobe pelo tronco com a peconha, um laço de fibra preso aos pés.',
   brasil='Em Belém, o açaí é comida de todo dia; o resto do país só o conheceu como sobremesa gelada no fim do século XX.'),
  wiki=dict(t='O açaí (nome científico: Euterpe oleracea) é uma palmeira muito comum na região da Amazônia que produz um fruto de cor roxa, muito utilizado na confecção de alimentos e bebidas. A palmeira do açaí é por vezes confundida, no estado do Pará, com a palmeira juçara, que embora seja outro tipo de palmeira, dá palmito de excelente qualidade.', u='https://pt.wikipedia.org/wiki/A%C3%A7a%C3%AD', a=1)),
 dict(id='jenipapo', n='Jenipapeiro', c='Genipa americana', f='Rubiáceas', o='Matas úmidas e beiras de rio da América tropical', b=['amazonia', 'mata-atlantica', 'tropical-umida'],
  nota='Árvore de beira de rio cujo fruto verde dá uma tinta preto-azulada, usada na pintura do corpo.',
  img=('jenipapo', '(Genipa americana, Linn.)', 'José Joaquim Freire', VF),
  ficha=dict(resumo='Árvore alta da América tropical, de frutos pardos e perfumados, cujo sumo tinge a pele.',
   fatos=['O sumo do fruto verde é quase incolor, mas escurece em contato com a pele e com o ar.', 'A pintura de jenipapo dura cerca de duas semanas e depois some sozinha.', 'O fruto maduro, de cheiro forte, vira doce, compota e licor.'],
   curiosidade='É da mesma família do café, a das rubiáceas.',
   brasil='O licor de jenipapo é o mais tradicional do São João no Recôncavo baiano.'),
  wiki=dict(t='Jenipapo é o fruto do jenipapeiro (Genipa americana), uma árvore que chega a vinte metros de altura e é da família Rubiaceae, a mesma do café. É encontrada em toda a América tropical. No Brasil, encontramos pés de jenipapo nativos na Amazônia e na mata atlântica, principalmente em matas mais úmidas, ou próximo a rios — a planta inclusive aguenta encharcamento. O jenipapo é usado por muitas etnias da América do Sul como pintura corporal e some depois de aproximadamente duas semanas.', u='https://pt.wikipedia.org/wiki/Jenipapo', a=1)),
 dict(id='pupunha', n='Pupunha', c='Bactris gasipaes', f='Arecáceas', o='Domesticada na Amazônia; cultivada até a América Central', b=['amazonia', 'tropical-umida'],
  nota='Palmeira de tronco espinhento, com cachos de frutos alaranjados que se comem cozidos.',
  img=('pupunha', '(Pupunha)', 'José Joaquim Freire', VF),
  ficha=dict(resumo='Palmeira espinhenta domesticada pelos povos indígenas, de frutos cor de laranja ricos em amido.',
   fatos=['Os frutos se comem cozidos em água e sal, ainda quentes.', 'Dá também um palmito macio, hoje muito plantado no Sudeste.', 'O tronco é cercado de anéis de espinhos negros.'],
   curiosidade='É uma das poucas palmeiras domesticadas de verdade: as plantas cultivadas dão frutos muito maiores que as selvagens.',
   brasil='Em Manaus e em Belém, pupunha cozida com café é merenda de fim de tarde.'),
  wiki=dict(t='Bactris gasipaes é uma espécie de palmeira multicaule da família Arecaceae, cujo fruto é conhecido por pupunha ou babunha. A espécie é nativa da região amazônica, onde é conhecida popularmente pelos nomes pupunheira e pupunha-verde-amarela. Pode crescer até 20m, frutificando grandes cachos em cinco anos em condições naturais. É há séculos consumida como alimento pelas populações nativas da América Central até a Floresta Amazônica.', u='https://pt.wikipedia.org/wiki/Pupunha', a=1)),
 dict(id='mangaba', n='Mangabeira', c='Hancornia speciosa', f='Apocináceas', o='Cerrados e tabuleiros do litoral, do Norte ao Sudeste do Brasil', b=['cerrado', 'mata-atlantica', 'tropical-savanas'],
  nota='Árvore pequena, de látex branco, cujo fruto amadurece depois de colhido.',
  img=('mangaba', '(Hancormia speciosa, Gom.)', 'Joaquim José Codina', 'No original, Hancornia escrito “Hancormia”. ' + VF),
  ficha=dict(resumo='Árvore pequena e retorcida do Cerrado e do litoral nordestino, de frutos amarelos manchados de vermelho.',
   fatos=['A planta inteira, e também o fruto verde, solta um látex branco e grudento.', 'A mangaba se colhe caída ou “de vez” e termina de amadurecer fora do pé.', 'Do látex já se fez uma borracha de cor rosada.'],
   curiosidade='Em Sergipe, as catadoras de mangaba colhem os frutos na vegetação nativa, num ofício passado de mãe para filha.',
   brasil='Sergipe é o maior produtor, e lá o sorvete de mangaba é o mais pedido.'),
  wiki=dict(t='Mangaba é o fruto da mangabeira (Hancornia speciosa), também chamada de mangaba-ovo. É comestível e utilizado na fabricação de sucos, sorvetes, doces e bebida vinosa. No nordeste é muito apreciada. Sergipe é o maior produtor brasileiro, vindo quase toda a produção da vegetação nativa. A mangabeira é uma árvore que pode atingir os sete metros de altura, pertencendo à família das apocináceas. É nativa do Brasil, sendo encontrada do norte até o sudeste.', u='https://pt.wikipedia.org/wiki/Mangaba', a=1)),
 dict(id='bacuri', n='Bacurizeiro', c='Platonia insignis', f='Clusiáceas', o='Amazônia oriental, do Pará ao Piauí', b=['amazonia', 'cerrado', 'tropical-umida'],
  nota='Árvore grande de flores rosadas, cujo fruto de casca grossa guarda uma polpa branca e perfumada.',
  img=('bacuri', '(Platonia insignis)', 'José Joaquim Freire', VF),
  ficha=dict(resumo='Árvore alta da Amazônia oriental, de flores rosadas e frutos amarelos de casca grossa.',
   fatos=['A polpa branca e agridoce fica presa às sementes e rende pouco por fruto.', 'Os frutos caem maduros e são catados no chão.', 'Rebrota das raízes com facilidade e forma bosques em matas que se recuperam.'],
   curiosidade='Um de seus nomes antigos, ibacurupari, quer dizer em tupi “fruta do caroço torto”.',
   brasil='Em Belém e em São Luís, o sorvete e o creme de bacuri estão entre os mais disputados.'),
  wiki=dict(t='Platonia insignis (antigamente, Platonia esculenta), conhecido popularmente como bacurizeiro, bacuri, ibacurupari e mucuri, é uma grande árvore da família das clusiáceas (antigamente, gutíferas). É nativa da região das Guianas, do Brasil (da Amazônia ao Piauí), Paraguai e partes da Colômbia.', u='https://pt.wikipedia.org/wiki/Bacurizeiro', a=1)),
 dict(id='cumaru', n='Cumaru', c='Dipteryx odorata', f='Fabáceas', o='Floresta amazônica', b=['amazonia', 'tropical-umida'],
  nota='Árvore gigante da Amazônia cuja semente perfumada, a fava-tonca, lembra baunilha.',
  img=('cumaru', '(Dipteryse odorata, Will.)', 'José Joaquim Freire', 'No original, Dipteryx escrito “Dipteryse”. ' + VF),
  ficha=dict(resumo='Árvore de até 30 metros e madeira duríssima, com sementes de cheiro adocicado, entre baunilha e feno.',
   fatos=['A semente, chamada fava-tonca, é rica em cumarina, a substância do cheiro de feno recém-cortado.', 'Foi muito usada para perfumar tabaco e rapé.', 'A madeira, pesada e resistente, é procurada para pisos e decks.'],
   curiosidade='A cumarina foi isolada pela primeira vez dessa semente, e seu nome vem justamente de “cumaru”.',
   brasil='No Cerrado vive um parente próximo, o baru, de castanhas muito apreciadas.'),
  wiki=dict(t='Dipteryx odorata, popularmente conhecido como cumaru, cumaru-ferro, cumbaru, cumburu, paru, cumaru-verdadeiro, cumaru-amarelo, cumaru-do-amazonas e curumazeiro, é uma árvore da família das leguminosas, subfamília papilionoídea. A árvore pode atingir 30 metros de altura. A semente desse fruto, conhecida como fava-de-cumaru ou fava-tonca, contém cumarina, substância também usada em perfumaria como um sucedâneo da baunilha.', u='https://pt.wikipedia.org/wiki/Cumaru', a=1)),
 dict(id='andiroba', n='Andiroba', c='Carapa guianensis', f='Meliáceas', o='Várzeas e matas da Amazônia', b=['amazonia', 'alagados', 'tropical-umida'],
  nota='Árvore alta da Amazônia, parente do mogno, de cujas sementes se tira um óleo amargo.',
  img=('andiroba', '(Yandiróba)', 'José Joaquim Freire', 'No original, “yandiróba”, grafia antiga do nome tupi. ' + VF),
  ficha=dict(resumo='Árvore de até 30 metros, parente do mogno, de frutos que se abrem ao cair e soltam sementes oleosas.',
   fatos=['O nome vem do tupi e quer dizer “óleo amargo”.', 'O óleo das sementes é usado como repelente de insetos e na medicina popular.', 'As sementes boiam e se espalham com as águas das cheias.'],
   curiosidade='O azeite-de-andiroba já serviu, na Amazônia, para acender lamparinas.',
   brasil='É uma das plantas medicinais reconhecidas oficialmente pelo Ministério da Saúde.'),
  wiki=dict(t='A andiroba (Carapa guianensis Aubl.), também conhecida como andirova, andiroba-suruba, angirova, carapa e purga-de-santo-inácio, é uma árvore da família Meliaceae. O nome deriva de nhandyroba, termo tupi que significa "óleo amargo", numa referência ao óleo extraído das sementes da planta. O fruto é uma cápsula que se abre quando cai no chão, liberando de quatro a seis sementes. É nativa da Amazônia.', u='https://pt.wikipedia.org/wiki/Andiroba', a=1)),
 dict(id='embauba', n='Embaúba', c='Cecropia', f='Urticáceas', o='Florestas tropicais das Américas', b=['mata-atlantica', 'amazonia', 'tropical-umida'],
  nota='Árvore de tronco oco e folhas como mãos abertas, prateadas por baixo, que surge primeiro nas clareiras.',
  img=('embauba', '(Cecropia peltata, Linn.).', 'José Joaquim Freire', 'Na aquarela, Cecropia peltata, uma das embaúbas. ' + VF),
  ficha=dict(resumo='Árvore pioneira das clareiras, de crescimento rápido, tronco oco e grandes folhas recortadas.',
   fatos=['O tronco oco abriga formigas, que defendem a árvore dos bichos que comem folhas.', 'As folhas, brancas por baixo, salpicam de prata as encostas da mata.', 'Os frutos atraem aves e morcegos, que espalham as sementes.'],
   curiosidade='É a árvore preferida das preguiças, que passam dias comendo suas folhas.',
   brasil='Na Mata Atlântica, é sinal de floresta se recuperando: aparece primeiro onde a mata foi derrubada.'),
  wiki=dict(t='Embaúba é a designação comum de várias espécies de árvores, principalmente do gênero Cecropia. São árvores de tronco oco. Pode chegar a quinze metros de altura. Pertence ao estrato das plantas pioneiras da mata atlântica. As embaúbas são leves, pouco exigentes quanto a solo e muito comuns em áreas desmatadas em recuperação. Possuem frutos atrativos a várias espécies de aves. Como possuem caule e ramos ocos, vivem em simbiose com formigas, especialmente as do gênero Azteca, que habitam o seu interior e que as protegem de animais herbívoros.', u='https://pt.wikipedia.org/wiki/Emba%C3%BAba_(%C3%A1rvore)', a=1)),
 dict(id='murumuru', n='Murumuru', c='Astrocaryum murumuru', f='Arecáceas', o='Várzeas do estuário e da bacia amazônica', b=['amazonia', 'alagados'],
  nota='Palmeira espinhenta das várzeas, de sementes que dão uma manteiga usada em cosméticos.',
  img=('murumuru~2', '(Astrocaryum Murumuru, M.)', 'José Joaquim Freire', VF),
  ficha=dict(resumo='Palmeira de porte médio, coberta de espinhos negros, que prefere as terras que os rios inundam.',
   fatos=['Chega a uns 10 metros e cresce na beira dos rios, em ilhas e várzeas.', 'Da semente se tira a manteiga de murumuru, usada em cremes e xampus.', 'Espinhos longos e pretos protegem tronco, folhas e cachos.'],
   curiosidade='As sementes são tão duras que precisam passar por moinhos reforçados antes de ir à prensa.',
   brasil='Na ilha de Marajó e no Amapá, a coleta dos frutos é fonte de renda de comunidades ribeirinhas.'),
  wiki=dict(t='Murumuru ou palmeira murumuru (Astrocaryum murumuru) é uma planta tropical amplamente encontrada na região amazônica da América do Sul, especialmente na bacia do rio Amazonas, abrangendo o Brasil, Bolívia e Peru. A palmeira murumuru é uma árvore de estatura média, atingindo aproximadamente 10 metros de altura. Tem preferência por solos de várzea, áreas alagadas pelos rios ou regiões com períodos de inundação durante a estação chuvosa.', u='https://pt.wikipedia.org/wiki/Murumuru', a=1)),
 dict(id='bacaba', n='Bacaba', c='Oenocarpus bacaba', f='Arecáceas', o='Matas de terra firme da Amazônia', b=['amazonia', 'tropical-umida'],
  nota='Palmeira alta de tronco liso, cujos frutos roxos dão um “vinho” parecido com o de açaí.',
  img=('bacaba~2', '(Oenocarpus bacaba) (2)', 'José Joaquim Freire', VF),
  ficha=dict(resumo='Palmeira de um só tronco, liso e alto, com grandes cachos de frutinhos roxos e oleosos.',
   fatos=['Pode chegar a 20 metros de altura.', 'O “vinho” de bacaba se prepara como o de açaí e é servido com açúcar e farinha.', 'Um único cacho pode pesar mais de 20 quilos.'],
   curiosidade='O nome vem do tupi e quer dizer “fruto gorduroso”, por causa do óleo da polpa.',
   brasil='Menos famosa que o açaí, é muito apreciada no Pará e no Amazonas, também em sorvete.'),
  wiki=dict(t='A bacaba, bacaba-açu ou bacaba-verdadeira (Oenocarpus bacaba) é uma palmeira nativa da Amazônia. Distribui-se por toda Bacia Amazônica, com maior freqüência no Amazonas, Pará, Acre, Tocantins e no sul do Maranhão. Possui como habitat a mata virgem alta de terra firme. É uma palmeira monocaule de porte alto e estipe liso. Pode atingir até 20 metros de altura.', u='https://pt.wikipedia.org/wiki/Bacaba', a=1)),
 dict(id='piacaba', n='Piaçaba', c='Leopoldinia piassaba', f='Arecáceas', o='Bacia do rio Negro, no Brasil e na Venezuela', b=['amazonia', 'tropical-umida'],
  nota='Palmeira do rio Negro cujas fibras duras, que pendem do tronco, viram vassouras.',
  img=('piacava', '(Leopoldimia piassaba)', 'José Joaquim Freire', 'No original, Leopoldinia escrito “Leopoldimia”. ' + VF),
  ficha=dict(resumo='Palmeira de tronco envolto numa cabeleira de fibras escuras, colhidas para fazer vassouras e cordas.',
   fatos=['As fibras nascem na base das folhas e descem pelo tronco como uma barba.', 'São tiradas à mão pelos piaçabeiros, nas matas do rio Negro.', 'Com elas se fazem vassouras, escovas e coberturas de casas.'],
   curiosidade='A piaçava da Bahia vem de outra palmeira, a Attalea funifera, de fibra parecida.',
   brasil='Barcelos, no médio rio Negro, é o centro tradicional da extração no Amazonas.'),
  wiki=dict(t='Leopoldinia piassaba é uma espécie de planta da família Arecaceae. Pode ser encontrada na floresta amazônica no Brasil e na Venezuela. Da palmeira é extraído a piaçava.', u='https://pt.wikipedia.org/wiki/Leopoldinia_piassaba', a=1)),
 dict(id='abiu', n='Abiu', c='Pouteria caimito', f='Sapotáceas', o='Amazônia ocidental, aos pés dos Andes', b=['amazonia', 'tropical-umida'],
  nota='Árvore de quintal da Amazônia, de frutos amarelos com polpa branca, cremosa e doce.',
  img=('abiu', '(Lucuma caimito)', 'José Joaquim Freire', 'No original, Lucuma caimito, nome antigo do abiu. ' + VF),
  ficha=dict(resumo='Árvore frutífera de origem amazônica, de frutos amarelos e lisos com polpa translúcida.',
   fatos=['A polpa é gelatinosa e lembra o sapoti no sabor.', 'A casca solta um látex que gruda nos lábios; por isso se come com colher.', 'Foi espalhado pela Amazônia pelos povos indígenas, que o cultivavam.'],
   curiosidade='Hoje é cultivado também na Austrália e no Taiti, bem longe da terra natal.',
   brasil='É comum nos quintais do Pará e aparece, mais raro, na Mata Atlântica do Rio de Janeiro e da Bahia.'),
  wiki=dict(t='O abieiro (Pouteria caimito) é uma árvore frutífera tropical originária da região amazônica, na América do Sul. Sua altura média é de 10 metros e pode chegar a 35 metros em boas condições. Quando maduros, os frutos têm casca lisa e amarela brilhante e de uma a quatro sementes ovais. O interior da fruta é translúcido e branco. Possui uma textura cremosa e gelatinosa e seu sabor é semelhante ao do sapotizeiro.', u='https://pt.wikipedia.org/wiki/Abieiro', a=1)),
]
# pranchas adicionais das novas fichas
EXTRA_IMG = [
 ('andiroba', 'andiroba~2', '(Carapa)', 'José Joaquim Freire', 'O fruto aberto e as sementes. Identificado no original apenas pelo gênero, Carapa. ' + VF),
 ('murumuru', 'murumuru', '(Astrocaryum murumura, Mart.)', 'José Joaquim Freire', 'Flores e fruto. ' + VF),
 ('bacaba', 'bacaba', '(Oenocarpus bacaba) (1)', 'José Joaquim Freire', 'Cachos de flores e de frutos. ' + VF),
 ('cumaru', 'cumaru~2', '(Chrysophyllum e Dipteryx odorata, Wilh)', 'José Joaquim Freire', 'Na mesma folha, frutos do cumaru e de um Chrysophyllum. ' + VF),
]

def carrega(p):
    s = open(R + p, encoding='utf-8').read(); return s[: s.index('=') + 1], json.loads(s[s.index('=') + 1:].strip().rstrip(';'))
def salva(p, pre, d):
    open(R + p, 'w', encoding='utf-8').write(pre + json.dumps(d, ensure_ascii=False, separators=(',', ':')) + ';')

pre, cat = carrega('data/catalogo.js')
ids = {p['id'] for p in cat}
ult = max(i for i, p in enumerate(cat) if p.get('d'))
novos = [dict(id=p['id'], n=p['n'], c=p['c'], f=p['f'], o=p['o'], b=p['b'], nota=p['nota'], i='c-' + p['id'], d=1) for p in P if p['id'] not in ids]
cat[ult + 1:ult + 1] = novos
salva('data/catalogo.js', pre, cat)

prew, W = carrega('data/wiki.js')
for p in P: W[p['c']] = p['wiki']
salva('data/wiki.js', prew, W)

fx = open(R + 'data/fichas.js', encoding='utf-8').read()
add = ''
for p in P:
    if f'\n"{p["c"]}":' in fx: continue
    f = p['ficha']
    add += ',\n' + json.dumps(p['c'], ensure_ascii=False) + ': { resumo: ' + json.dumps(f['resumo'], ensure_ascii=False) + ', fatos: ' + json.dumps(f['fatos'], ensure_ascii=False) + ', curiosidade: ' + json.dumps(f['curiosidade'], ensure_ascii=False) + ', brasil: ' + json.dumps(f['brasil'], ensure_ascii=False) + ' }'
k = fx.rstrip().rindex('}\n};') if '}\n};' in fx else None
fx = fx.rstrip()
assert fx.endswith('};')
fx = fx[:-2].rstrip() + add + '\n};\n'
open(R + 'data/fichas.js', 'w', encoding='utf-8').write(fx)

man = json.load(open(R + 'ferramentas/extras.json'))
for p in P:
    src, tit, autor, leg = p['img']
    man['principal:' + p['id']] = dict(id=p['id'], principal=True, src=f'nov/{src}.jpg', file=tit + BI, autor=autor, ano='c. 1785–1792', legenda=leg, licenca='Domínio público')
for pid, src, tit, autor, leg in EXTRA_IMG:
    man[src] = dict(id=pid, src=f'nov/{src}.jpg', file=tit + BI, autor=autor, ano='c. 1785–1792', legenda=leg, licenca='Domínio público')
json.dump(man, open(R + 'ferramentas/extras.json', 'w'), ensure_ascii=False, indent=1)
print('novas:', len(novos))
