// Preparação detalhada das receitas próprias.
// "# nome" (igual ao de receitas.js) e depois um passo por linha. Dentro dos passos:
//   {arroz}      quantidade desse ingrediente para a porção escolhida ("65 g")
//   {arroz*2}    líquido em proporção desse ingrediente ("130 ml")
//   {o}          o ingrediente principal da variante, com artigo ("o frango")
//   {=saltear}   passo comum, conforme o ingrediente principal (ver COMUNS)
//   [a,b=texto|*=texto]  texto só para essas variantes; um passo que fique vazio desaparece
const PASSOS = `
# Papas de aveia com banana
Põe {aveia} de aveia e {leite} de leite num tacho pequeno, ainda frio, e mistura para não formar grumos.
Leva a lume médio até começar a ferver, a mexer de vez em quando.
Baixa o lume e coze 5 a 7 min, a mexer sempre no fundo, até ficar cremoso. Se engrossar demais, junta um pouco de água.
Entretanto, descasca a banana e corta-a às rodelas.
Tira do lume, envolve metade da banana e deixa repousar 1 min.
Serve numa taça com o resto da banana e a canela por cima.
# Papas de aveia com maçã e nozes
Lava a maçã e corta-a em cubos pequenos, com a casca, que tem fibra.
Põe {aveia} de aveia, {leite} de leite, a maçã e a canela num tacho e mistura.
Leva a lume médio até ferver, a mexer.
Baixa o lume e coze 6 a 8 min, a mexer, até a maçã estar macia e as papas cremosas.
Parte as nozes grosseiramente com a mão.
Serve na taça e termina com as nozes, para ficarem estaladiças.
# Aveia de véspera com {X}
Escolhe um frasco ou uma caixa com tampa, com espaço para mexer.
Junta {aveia} de aveia e {sementes} de sementes de chia e mistura a seco.
Deita {leite} de leite e {iogurte} de iogurte e mexe bem até não veres sementes coladas umas às outras.
Espera 5 min e mexe outra vez: assim as sementes não assentam no fundo.
Tapa e deixa no frigorífico pelo menos 6 h, de preferência toda a noite.
De manhã, mexe; se estiver muito espesso, junta uma colher de leite.
{=fruta}
Põe a fruta por cima e come frio.
# Iogurte com granola e {X}
{=fruta}
Põe {iogurte} de iogurte numa taça e mexe-o um pouco para ficar cremoso.
Distribui a fruta por cima.
Junta {granola} de granola só na altura de comer, para não amolecer.
# Skyr com {X} e amêndoas
{=fruta}
Mexe {skyr} de skyr numa taça até ficar liso; se estiver muito espesso, junta uma colher de água.
Pica as amêndoas grosseiramente.
Põe a fruta sobre o skyr e termina com as amêndoas.
# Torradas com ovo mexido
Parte os ovos para uma taça, junta o sal e a pimenta e bate com um garfo só até misturar.
Torra o pão até ficar dourado.
Aquece o azeite numa frigideira antiaderente, em lume brando.
Deita os ovos e espera 20 segundos, sem mexer.
Com uma espátula, puxa os ovos das bordas para o centro, devagar, durante 2 a 3 min.
Tira do lume quando já não houver ovo líquido, mas ainda estiverem cremosos.
Serve logo por cima das torradas.
# Tosta de abacate e ovo
Põe água a ferver num tacho pequeno.
Baixa o ovo com uma colher e coze 7 min para gema cremosa ou 9 a 10 min para gema firme.
Passa-o por água fria 2 min e descasca-o.
Enquanto coze, abre o abacate, tira o caroço e esmaga a polpa com o limão e o sal.
Torra o pão até ficar estaladiço, para não amolecer com o abacate.
Barra a tosta com o abacate, junta o ovo às rodelas e termina com o piripíri.
# Pão com queijo fresco e tomate
Lava o tomate e corta-o às rodelas finas.
Deixa as rodelas 1 min em papel de cozinha, para não molharem o pão.
Corta o queijo fresco em fatias.
Torra ligeiramente o pão, se gostares dele estaladiço.
Põe o queijo, depois o tomate, e termina com os orégãos.
# Pão com fiambre e queijo
Lava as folhas de alface e seca-as bem.
Abre o pão ao meio.
Põe a alface em baixo, depois o fiambre e por fim o queijo.
Fecha e come logo. Se preferires quente, aquece 3 min numa frigideira tapada, sem a alface, e junta-a no fim.
# Panquecas de banana e aveia
Tritura a aveia sozinha até parecer farinha.
Junta a banana aos pedaços, os ovos e a canela e tritura até ficar liso.
Deixa a massa repousar 3 min: a aveia absorve líquido e as panquecas partem-se menos.
Aquece uma frigideira antiaderente em lume médio-baixo e espalha umas gotas de azeite com papel.
Deita cerca de 2 colheres de sopa de massa por panqueca, com espaço entre elas.
Espera 2 a 3 min, até aparecerem bolhas e as bordas ficarem secas.
Vira com cuidado e cozinha mais 1 a 2 min. Repete até acabar a massa.
# Omelete de {X}
[cogumelos=Limpa os cogumelos com papel húmido e corta-os às fatias.|espinafres=Lava os espinafres e escorre-os bem.|tomate=Lava o tomate, tira as sementes e corta-o em cubos pequenos.]
Bate os ovos com o sal numa taça, só até misturar. Pica a salsa e junta-a.
Aquece metade do azeite numa frigideira antiaderente, em lume médio.
[cogumelos=Salteia os cogumelos 5 min, até perderem a água e alourarem.|espinafres=Salteia os espinafres 2 min, até murcharem, e escorre o líquido.|tomate=Salteia o tomate 2 min, só para perder parte da água.] Reserva num prato.
Limpa a frigideira, junta o resto do azeite e deita os ovos.
Puxa as bordas para o centro durante 1 min, a inclinar a frigideira para o ovo líquido ocupar os espaços.
Quando estiver quase preso, põe o recheio numa metade.
Dobra a omelete, espera mais 1 min e passa-a para o prato.
# Batido de {X} e aveia
{=fruta}
Põe primeiro {leite} de leite no copo do liquidificador e depois {aveia} de aveia.
Espera 2 min para a aveia amolecer.
Junta a fruta e tritura 1 min, até ficar sem grumos.
Prova a textura: mais leite se estiver espesso, um cubo de gelo se quiseres mais fresco.
Bebe logo, antes de a aveia engrossar.
# Tosta de salmão fumado
Torra o pão e deixa-o arrefecer 1 min.
Lava o pepino e corta-o em rodelas muito finas.
Esmaga o queijo fresco com um garfo e junta metade do limão.
Barra o pão com o queijo.
Dispõe o pepino e depois o salmão fumado, em dobras soltas.
Termina com o resto do limão. Não precisa de sal, porque o salmão já é salgado.
# Pudim de chia com {X}
Mistura {bebidaveg} de bebida de aveia com o mel, num frasco com tampa.
Junta {sementes} de sementes de chia e mexe durante 1 min.
Espera 5 min e mexe outra vez, para desfazer os grumos.
Tapa e deixa no frigorífico pelo menos 2 h, até ganhar consistência de pudim.
{=fruta}
Serve o pudim com a fruta por cima.
# {X} e amêndoas
{=fruta}
Põe a fruta num prato pequeno.
Junta {amendoas} de amêndoas, cerca de uma mão pequena, e come devagar.
# Banana com manteiga de amendoim
Descasca a banana e corta-a às rodelas grossas.
Mexe a manteiga de amendoim, se o óleo estiver separado.
Barra um pouco em cada rodela.
# Cenoura e pepino com húmus
Lava bem a cenoura e o pepino e descasca a cenoura.
Corta tudo em palitos do tamanho de um dedo.
Põe {hummus} de húmus numa taça pequena.
Molha os palitos no húmus. Os que sobrarem aguentam 2 dias numa caixa com um pouco de água.
# Iogurte natural com canela
Deita o iogurte numa taça e mexe até ficar cremoso.
Parte as nozes em pedaços.
Junta a canela e as nozes por cima.
# Ovo cozido com tomate
Põe água a ferver num tacho pequeno.
Baixa o ovo com uma colher e conta 9 min com a água a ferver suavemente.
Passa-o para água fria durante 3 min: pára a cozedura e descasca-se melhor.
Lava o tomate e corta-o em gomos.
Descasca o ovo, corta-o ao meio e tempera com o sal.
Serve com o tomate e o pão.
# Tâmaras com nozes
Abre cada tâmara ao comprido e tira o caroço.
Parte as nozes em metades.
Mete um pedaço de noz dentro de cada tâmara e fecha.
# Caldo verde
Descasca a batata, a cebola e o alho e corta tudo em pedaços do mesmo tamanho.
Põe tudo num tacho com {batata*2.4} de água e o sal, tapa e coze 20 min depois de ferver, até a batata se desfazer.
Entretanto, lava a couve, tira o talo grosso, enrola as folhas e corta-as o mais fino que conseguires.
Corta o chouriço às rodelas e aloura-as 2 min numa frigideira, sem gordura.
Tritura a sopa até ficar lisa e volta a pô-la a ferver.
Junta a couve e coze 5 min, destapado, para manter a cor verde.
Tira do lume, junta o azeite em cru e serve com o chouriço.
# Sopa de legumes
Lava e descasca a cenoura, a batata e a cebola. Lava a curgete, sem a descascar.
Abre o alho-francês ao meio e passa-o por água, para sair a terra entre as folhas.
Corta tudo em pedaços do mesmo tamanho, para cozer por igual.
Põe os legumes num tacho com {courgette*4} de água e o sal.
Tapa e, depois de ferver, coze 25 min em lume médio, até a cenoura se esmagar com um garfo.
Tritura bem. Se estiver espessa, junta água quente aos poucos.
Desliga e junta o azeite em cru.
# Creme de abóbora e gengibre
Descasca a abóbora, tira as sementes e corta-a em cubos.
Descasca a cenoura e corta-a em rodelas finas, porque demora mais a cozer. Pica a cebola e rala o gengibre.
Aquece metade do azeite num tacho e amolece a cebola 4 min em lume brando.
Junta o gengibre e mexe 30 segundos.
Junta a abóbora, a cenoura, o sal e {abobora*1.1} de água, que deve quase cobrir os legumes.
Tapa e coze 20 min depois de ferver.
Tritura até ficar cremoso e termina com o resto do azeite.
# Sopa de feijão com couve
Passa o feijão por água e escorre-o.
Descasca e corta a cebola e a cenoura.
Põe a cebola, a cenoura, metade do feijão e o sal num tacho com {feijao*3.5} de água.
Tapa e coze 20 min depois de ferver.
Entretanto, lava a couve e corta-a em tiras finas.
Tritura a sopa até ficar lisa.
Junta a couve e coze 8 a 10 min.
Junta o resto do feijão inteiro, aquece 2 min e termina com o azeite.
# Sopa de lentilhas e tomate
Passa as lentilhas por água fria e tira alguma pedrinha que apareça.
Pica a cebola e corta a cenoura em cubos pequenos.
Aquece o azeite num tacho e refoga a cebola e a cenoura 5 min, em lume médio.
Junta os cominhos e mexe 30 segundos, até cheirarem.
Junta as lentilhas, o tomate pelado, o sal e {lentilhas*7} de água.
Tapa e coze 25 min em lume brando, a mexer de vez em quando.
Prova: as lentilhas devem estar macias. Tritura só metade, se gostares dela mais cremosa.
# Creme de espinafres
Descasca a batata, a cebola e o alho e corta em pedaços pequenos.
Coze-os com {batata*3.6} de água e o sal, tapado, 18 min depois de ferver.
Lava bem os espinafres e escorre-os.
Junta os espinafres e coze só 3 min, para manterem a cor.
Tritura até ficar cremoso.
Junta o azeite em cru, mexe e serve.
# Sopa minestrone
Pica a cebola e o aipo e corta a cenoura e a curgete em cubos pequenos.
Aquece o azeite num tacho e refoga a cebola, o aipo e a cenoura 6 min.
Junta a curgete e mexe 2 min.
Junta o tomate pelado, o sal e {feijao*5} de água e coze 15 a 20 min.
Junta a massa e coze o tempo indicado no pacote, a mexer para não colar.
Passa o feijão por água, junta-o nos últimos 3 min e serve. A massa continua a absorver caldo: junta água ao reaquecer.
# Bacalhau à Brás
Escorre o bacalhau demolhado, tira pele e espinhas e desfia-o com os dedos.
Descasca a batata, corta-a em palha fina, passa-a por água e seca-a muito bem com um pano.
Aquece metade do azeite numa frigideira larga e salteia a batata em duas vezes, 6 a 8 min, até dourar. Reserva.
Corta a cebola em meias-luas finas e lamina o alho.
Aquece o resto do azeite e amolece a cebola e o alho 8 min, em lume brando.
Junta o bacalhau e cozinha 4 a 5 min, até ficar opaco e se desfazer em lascas.
Junta a batata e envolve. Bate os ovos com a pimenta.
Baixa o lume ao mínimo, deita os ovos e mexe sem parar 1 a 2 min, até ficarem cremosos e já sem ovo líquido.
Serve logo, com a salsa picada e as azeitonas.
# Bacalhau com broa e grelos
Liga o forno a 190 °C.
Coze a batata com pele em água, 20 min, até um garfo entrar com facilidade.
Lava os grelos ou a couve e coze-os 4 min noutra água; escorre e aperta para sair o líquido.
Desfaz a broa em migalhas e mistura-a com metade do alho picado e metade do azeite.
Seca o bacalhau e põe-no num tabuleiro, com o resto do alho e do azeite à volta.
Cobre cada posta com a broa e calca com a mão.
Dá um murro leve em cada batata e põe-nas no tabuleiro.
Leva ao forno 25 a 30 min, até a broa estar dourada e o bacalhau se separar em lascas.
Junta os grelos nos últimos 5 min, para aquecerem no azeite do tabuleiro.
# {X} no forno com batata e legumes
Liga o forno a 200 °C.
Descasca a batata e corta-a em rodelas de meio centímetro. Corta a cebola, o tomate e o pimento às rodelas.
Espalha a batata e a cebola num tabuleiro, com metade do sal e metade do azeite, e assa 20 min.
[dourada=Seca a dourada já amanhada e faz 3 golpes de cada lado. Põe rodelas de limão e alho laminado na barriga.|pescada=Seca as postas de pescada e tempera-as com limão e alho laminado.|salmao=Seca o salmão e tempera-o com limão e alho laminado.]
Tira o tabuleiro, vira a batata e junta o tomate e o pimento.
Põe o peixe por cima, com o resto do azeite e do sal.
Assa mais [dourada=20 a 25|pescada=15 a 20|salmao=14 a 18] min, até o peixe se separar em lascas com um garfo e deixar de estar translúcido.
Deixa repousar 3 min e serve com o molho do tabuleiro.
# {X} grelhado com legumes salteados
Descasca a batata, corta-a em quartos e coze-a 15 min em água.
Separa os brócolos em raminhos e corta a cenoura em rodelas finas.
Junta os brócolos e a cenoura à água da batata nos últimos 4 min e escorre tudo.
Tempera {o} com metade do limão e metade do sal.
{=grelhar}
Lamina o alho e aloura-o 1 min no azeite, em lume brando, sem o deixar queimar.
Junta os brócolos e a cenoura e salteia 3 min, com o resto do sal.
Serve tudo no prato, com o resto do limão.
# Arroz de {X}
Pica a cebola e o alho e corta o pimento em tiras.
Aquece o azeite num tacho largo e refoga a cebola e o alho 5 min, em lume brando.
Junta o pimento e o tomate pelado e cozinha 6 a 8 min, até o molho engrossar.
Junta {arroz} de arroz, mexe 1 min e deita {arroz*3} de água quente e o sal.
Coze 8 min em lume médio-baixo, a mexer uma ou duas vezes.
[camarao=Junta o camarão e coze mais 4 a 5 min, até ficar rosado e opaco.|polvo=Corta o polvo já cozido em pedaços, junta-o e coze mais 5 min, só para aquecer.|lulas=Corta as lulas em argolas, junta-as e coze mais 6 a 8 min em lume brando, até estarem tenras.|feijao=Passa o feijão por água, junta-o e coze mais 5 min.]
Desliga com o arroz ainda solto e com caldo, porque continua a absorver.
Junta os coentros picados e serve logo.
# Frango assado com batata-doce
Liga o forno a 200 °C.
Esmaga o alho e mistura-o com a paprica, o limão, o azeite e o sal.
Seca o frango com papel e esfrega-o com o tempero, também por baixo da pele. Não laves o frango: espalha bactérias na cozinha.
Lava a batata-doce e corta-a em pedaços grandes. Corta a cebola em gomos.
Põe tudo num tabuleiro, numa só camada, com a pele do frango para cima.
Assa 25 min, rega com o molho do tabuleiro e vira a batata-doce.
Assa mais 20 a 25 min. Está pronto quando o suco junto ao osso sair transparente e a carne não estiver rosada (74 °C, se tiveres termómetro).
Deixa repousar 5 min antes de servir.
# Frango na air fryer com batata e salada
Mistura o azeite com a paprica, o alho em pó e o sal.
Seca o frango com papel e envolve-o em metade do tempero.
Descasca a batata, corta-a em palitos, seca-a bem e envolve-a no resto do tempero.
Aquece a air fryer 3 min a 190 °C.
Põe o frango e a batata no cesto, sem amontoar. Se não couberem, faz em duas vezes.
Cozinha 12 min, vira o frango e agita a batata.
Cozinha mais 12 a 13 min, até a carne junto ao osso não estar rosada (74 °C).
Lava a alface e o tomate, corta-os e serve ao lado.
# Jardineira de {X}
Pica a cebola. Descasca a batata e a cenoura e corta-as em cubos. Parte o feijão-verde em três.
Aquece o azeite num tacho largo. [vaca=Seca a carne de vaca em cubos e aloura-a 5 min, sem mexer demais.|peru=Corta o peru em cubos e aloura-o 4 min.|grao=Passa o grão por água e reserva-o para o fim.]
Junta a cebola e refoga 5 min.
Junta o tomate pelado, os orégãos e o sal e deixa ferver 3 min.
[vaca=Junta {vaca*0.8} de água quente, tapa e estufa 25 min em lume brando.|peru=Junta {peru*0.8} de água quente, tapa e estufa 10 min em lume brando.|grao=Junta {grao*0.8} de água quente.]
Junta a batata, a cenoura e o feijão-verde e coze 18 min, tapado.
Junta as ervilhas [grao=e o grão ]e coze mais 7 min.
Prova a batata[vaca= e a carne, que deve partir-se com o garfo; se estiver rija, dá-lhe mais tempo|*=] e deixa repousar 5 min.
# Feijoada leve de {X}
Pica a cebola, corta a cenoura às rodelas e a couve em tiras largas. Corta o chouriço em rodelas finas.
Aquece o azeite num tacho e aloura o chouriço 2 min. Junta a cebola e refoga 5 min.
[frango=Corta o frango em cubos, junta-o e aloura 5 min.|porco=Corta o porco em cubos, junta-o e aloura 6 min.|cogumelos=Corta os cogumelos ao meio, junta-os e cozinha 6 min, até perderem a água.]
Junta a paprica, mexe 20 segundos e deita logo o tomate pelado, para ela não queimar.
Junta a cenoura, a couve, o sal e {feijao*0.8} de água quente.
Tapa e estufa [cogumelos=15|frango=20|porco=25] min em lume brando.
Passa o feijão por água, junta-o e coze mais 12 a 15 min, destapado, até o molho engrossar.
Esmaga umas colheres de feijão contra o tacho, se quiseres o molho mais cremoso.
# Bitoque de {X} com ovo e arroz
{=arroz}
Lava a alface e o tomate, corta-os e reserva.
Tira {o} do frigorífico 10 min antes, seca com papel e tempera com o sal.
Aquece bem uma frigideira com metade do azeite.
[vaca=Grelha os bifes 2 a 3 min de cada lado para médio, ou mais 1 min se gostares bem passados.|peru=Grelha os bifes de peru 3 a 4 min de cada lado, até não haver rosa no interior.]
Junta o alho laminado no último minuto e rega a carne com a gordura. Reserva a carne num prato quente.
Na mesma frigideira, com o resto do azeite, estrela os ovos em lume médio. Tapa 1 min para a clara prender.
Serve a carne com o ovo por cima, o arroz e a salada.
# Massa à lavrador simples
Corta o porco em cubos pequenos e seca-o. Pica a cebola, corta a cenoura às rodelas e a couve em tiras.
Aquece o azeite num tacho largo e aloura o porco 6 min.
Junta a cebola e refoga 4 min.
Junta o tomate pelado e o sal e estufa 10 min, tapado.
Junta {massa*4} de água quente, a cenoura e a couve e deixa ferver.
Junta {massa} de massa e coze o tempo do pacote, a mexer para não pegar.
Junta o feijão passado por água nos últimos 3 min.
Desliga com algum caldo e serve logo, porque a massa continua a absorver.
# Meia desfeita de bacalhau com grão
Põe os ovos em água a ferver, coze 9 min e passa-os por água fria.
Noutro tacho, cobre o bacalhau com água, leva quase a ferver e deixa 8 min em lume mínimo, até lascar.
Escorre o bacalhau, tira pele e espinhas e separa em lascas.
Passa o grão por água e aquece-o 2 min na água do bacalhau. Escorre.
Pica a cebola, o alho e a salsa muito finos.
Mistura o azeite com o vinagre e tempera o grão ainda morno, que absorve melhor.
Envolve o bacalhau, a cebola, o alho e a salsa, com cuidado para não desfazer.
Descasca os ovos, corta-os em quartos e põe por cima. Serve morno ou frio.
# Salada de atum com {X}
[grao=Passa o grão por água fria e escorre-o bem.|feijao=Passa o feijão-frade por água fria e escorre-o bem.]
Corta a cebola muito fina e deixa-a 5 min em água fria, para ficar mais suave.
Lava o tomate e o pepino e corta-os em cubos.
Escorre o atum e separa-o em lascas grandes.
Mistura o azeite, o vinagre e o sal no fundo da saladeira.
Junta tudo menos o atum e envolve.
Põe o atum e a salsa picada por cima e deixa repousar 5 min antes de servir.
# Sardinhas assadas com pimentos
Lava a batata e coze-a com pele em água, 20 min.
Seca bem as sardinhas e salga-as com metade do sal 10 min antes de grelhar.
Aquece um grelhador ou uma frigideira em lume forte, com a janela aberta.
Grelha o pimento inteiro, a virar, até a pele ficar queimada, cerca de 12 min. Tapa-o numa taça 5 min, tira a pele e corta em tiras.
Grelha as sardinhas 3 a 4 min de cada lado, sem mexer, até a pele se soltar sozinha.
Corta a cebola em rodelas finas e mistura-a com o pimento, o azeite e o resto do sal.
Serve as sardinhas com a batata e os pimentos.
# Ervilhas com ovos escalfados
Pica a cebola e corta o chouriço às rodelas finas.
Aquece o azeite num tacho largo e aloura o chouriço 2 min. Junta a cebola e refoga 5 min.
Junta o tomate pelado e o sal e cozinha 4 min.
Junta as ervilhas e {ervilhas*0.4} de água, tapa e coze 12 a 15 min.
Faz covas no preparado com uma colher.
Parte cada ovo para uma chávena e deita-o numa cova.
Tapa e coze 4 a 5 min em lume brando, até a clara estar branca. Para gema firme, espera mais 2 min.
Serve logo, com o pão para o molho.
# Legumes à portuguesa no forno com ovo
Liga o forno a 200 °C.
Descasca a abóbora e corta-a em cubos de 2 cm. Corta a cebola em gomos e o pimento em tiras.
Passa o grão por água e seca-o com papel, para tostar.
Mistura tudo num tabuleiro com o azeite, a paprica e o sal, numa só camada.
Assa 25 min, a mexer uma vez a meio, até a abóbora estar macia e dourada.
Envolve os espinafres no tabuleiro quente: murcham em 1 min.
Abre espaço com uma colher, deita os ovos e assa mais 7 a 8 min, até as claras prenderem.
# Esparguete à bolonhesa de {X}
Pica muito fino a cebola, a cenoura, o aipo e o alho.
Aquece o azeite num tacho largo e refoga os legumes 8 min em lume brando, até amolecerem.
[picada=Sobe o lume, junta a carne picada e desfaz com a colher 6 a 8 min, até perder toda a cor rosada.|peru=Sobe o lume, junta o peru picado e desfaz com a colher 6 a 8 min, até perder toda a cor rosada.|lentilhas=Passa as lentilhas por água, junta-as e envolve 1 min.]
Junta o tomate pelado, os orégãos e o sal[lentilhas= e {lentilhas*2.5} de água|*=].
Tapa e coze 25 min em lume brando, a mexer de vez em quando.[lentilhas= Junta água se secar antes de as lentilhas estarem macias.|*=]
Quando faltarem 12 min, coze {massa} de massa em bastante água, 1 min a menos do que diz o pacote.
Guarda uma chávena da água da massa e escorre.
Envolve a massa no molho 1 min, com um pouco dessa água, e serve com o parmesão.
# Massa com {X}, brócolos e alho
Põe água a ferver com o sal. Separa os brócolos em raminhos pequenos.
Coze {massa} de massa o tempo do pacote e junta os brócolos nos últimos 4 min.
{=saltear}
Baixa o lume, junta o resto do azeite, o alho laminado e o piripíri e mexe 1 min, sem queimar.
Guarda meia chávena da água da massa e escorre.
Junta a massa e os brócolos à frigideira, com um pouco dessa água, e envolve 1 min.
Desliga, junta o parmesão e mexe até o molho ficar ligado.
# Massa com tomate, mozarela e manjericão
Põe água a ferver com metade do sal e coze {massa} de massa, 1 min a menos do que diz o pacote.
Lamina o alho e aloura-o 1 min no azeite, em lume brando.
Junta o tomate pelado e o resto do sal, esmaga-o com a colher e cozinha 8 min, até engrossar.
Corta a mozarela em cubos e escorre-a em papel.
Guarda um pouco da água da massa e escorre.
Envolve a massa no molho 1 min, com uma ou duas colheres dessa água.
Desliga, junta a mozarela e o manjericão rasgado à mão e serve antes de o queijo derreter todo.
# Risoto de {X}
Aquece {caldo} de caldo num tacho e mantém-no quente em lume mínimo.
[cogumelos=Corta os cogumelos às fatias e salteia-os com metade do azeite 6 min, em lume forte. Reserva.|abobora=Corta a abóbora em cubos pequenos e salteia-a com metade do azeite 8 min. Reserva.|espargos=Corta a ponta rija dos espargos, parte-os aos pedaços e salteia-os com metade do azeite 3 min. Reserva.|camarao=Seca o camarão e salteia-o com metade do azeite 1 min de cada lado. Reserva.]
Pica a cebola e amolece-a no resto do azeite 5 min, em lume brando.
Junta {arborio} de arroz e mexe 2 min, até os bagos ficarem translúcidos nas pontas.
Deita o vinho e mexe até evaporar.
Junta uma concha de caldo quente e mexe até ser absorvido. Repete durante 16 a 18 min.
[abobora=Junta a abóbora a meio, para se desfazer em parte.|*=Junta {o} nos últimos 2 min.]
Prova: o arroz deve estar cremoso, mas firme no centro.
Desliga, junta a manteiga e o parmesão, mexe com força e deixa repousar 2 min. Termina com a salsa.
# Lasanha de legumes
Pica a cebola e corta a curgete em fatias finas ao comprido.
Aquece metade do azeite e refoga a cebola 5 min. Junta o tomate pelado, os orégãos e o sal e coze 12 min.
Grelha a curgete numa frigideira com o resto do azeite, 2 min de cada lado, para perder água.
Salteia os espinafres 2 min, escorre-os e aperta-os bem. Mistura-os com o queijo fresco esmagado.
Liga o forno a 190 °C.
Num tabuleiro, faz camadas: molho, placas de massa, curgete, espinafres com queijo. Repete e acaba com molho.
Cobre com a mozarela em pedaços.
Assa 30 a 35 min, até borbulhar e a massa estar macia ao espetar uma faca.
Deixa repousar 10 min antes de cortar, para não se desmanchar.
# Frango à caçador italiano
Corta o frango em pedaços grandes, seca-o e tempera com metade do sal.
Corta a cebola e o pimento em tiras e os cogumelos em quartos.
Aquece metade do azeite num tacho largo e aloura o frango 3 min de cada lado. Reserva.
No mesmo tacho, com o resto do azeite, cozinha a cebola, o pimento e os cogumelos 7 min.
Junta o tomate pelado e os orégãos e volta a pôr o frango.
Tapa e estufa 20 min em lume brando. Junta as azeitonas nos últimos 5 min.
Para a polenta, ferve {farinhamilho*4.5} de água com o resto do sal e deita {farinhamilho} de farinha de milho em chuva, sempre a mexer.
Mexe em lume brando o tempo do pacote, até se soltar do tacho, e serve com o frango por cima.
# Beringela à parmegiana
Liga o forno a 200 °C.
Corta a beringela em fatias de 1 cm, pincela-as com metade do azeite e assa 20 min num tabuleiro, a virar a meio.
Pica o alho e aloura-o 1 min no resto do azeite. Junta o tomate pelado e o sal e coze 12 min.
Corta a mozarela em fatias e escorre-a em papel.
Num tabuleiro mais pequeno, faz camadas: molho, beringela, mozarela, folhas de manjericão. Repete.
Termina com molho e o parmesão.
Assa 20 a 25 min, até borbulhar e dourar.
Deixa repousar 10 min e serve com o pão.
# Piza caseira em tortilha
Liga o forno a 210 °C com o tabuleiro lá dentro: a base fica mais estaladiça.
Corta os cogumelos e o pimento em fatias muito finas, para cozinharem depressa.
Escorre o tomate pelado, esmaga-o e barra a tortilha numa camada fina.
Junta a mozarela em pedaços, os cogumelos, o pimento e os orégãos.
Passa para o tabuleiro quente e assa 8 a 10 min, até as bordas dourarem.
Espera 1 min antes de cortar.
# Salada grega com {X}
[quinoa=Passa {quinoa} de quinoa por água, coze-a com {quinoa*2} de água 12 min, tapada, e deixa arrefecer.|grao=Passa o grão por água e escorre-o bem.|atum=Escorre o atum e separa-o em lascas.]
Corta a cebola em meias-luas finas e deixa-a 5 min em água fria.
Corta o tomate em gomos, o pepino em meias-luas grossas e o pimento em tiras.
Mistura o azeite com os orégãos no fundo da saladeira.
Junta os legumes, a cebola escorrida, as azeitonas e {o} e envolve.
Põe o feta em cubos por cima, sem mexer mais, para não se desfazer. Não precisa de sal.
Aquece a pita 1 min de cada lado numa frigideira seca e serve ao lado.
# Pita com {X} e tzatziki
Mistura metade do limão, metade do azeite, os orégãos e metade do sal.
[frango=Corta o frango em tiras e envolve-o|porco=Corta o porco em tiras e envolve-o|halloumi=Corta o halloumi em fatias de 1 cm e envolve-o] nesse tempero. Espera 10 min.
Rala o pepino, junta o resto do sal, espera 5 min e espreme-o bem com as mãos.
Mistura o pepino com {grego} de iogurte grego, o alho picado muito fino e o resto do limão e do azeite.
{=grelhar}
Corta o tomate em rodelas e a cebola em tiras finas.
Aquece a pita 1 min de cada lado numa frigideira seca.
Barra com o molho e recheia com {o}, o tomate e a cebola.
# Moussaka simplificada
Liga o forno a 200 °C.
Corta a beringela e a batata em rodelas de meio centímetro.
Espalha-as em dois tabuleiros com metade do azeite e metade do sal e assa 20 min, até ficarem macias.
Pica a cebola e refoga-a 5 min no resto do azeite.
Junta a carne picada e desfaz com a colher 7 min, até perder a cor rosada.
Junta o tomate pelado, a canela e o resto do sal e coze 12 min, até quase não ter líquido.
Num tabuleiro, faz camadas: batata, metade da beringela, carne, resto da beringela.
Bate o iogurte grego com o ovo e metade do queijo ralado e espalha por cima. Cobre com o resto do queijo.
Assa 20 min, até dourar, e deixa repousar 10 min antes de cortar.
# Camarão com tomate e feta
{=arroz}
Pica a cebola e o alho.
Aquece o azeite numa frigideira larga e refoga a cebola 5 min. Junta o alho e mexe 1 min.
Junta o tomate pelado e os orégãos, esmaga e cozinha 10 min, até engrossar.
Seca o camarão, junta-o ao molho e cozinha 3 a 4 min, a virar, até ficar rosado e opaco.
Esfarela o feta por cima, tapa e desliga. Espera 2 min.
Serve com o arroz. O feta já dá o sal.
# Tacos de {X}
Lava a alface e corta-a em tiras. Corta o tomate em cubos e a cebola muito fina.
{=saltear}
Junta o resto do azeite, os cominhos, a paprica, o piripíri e o sal e mexe 30 segundos.
Passa o feijão por água, junta-o com 2 colheres de sopa de água e cozinha 3 min, a esmagar parte dele.
Aquece as tortilhas 30 segundos de cada lado numa frigideira seca e tapa-as com um pano.
Recheia com a mistura quente, a alface, o tomate e a cebola.
Termina com o iogurte e come logo.
# Taça mexicana com {X}
{=arroz}
{=saltear}
Junta os cominhos e o sal e mexe 30 segundos.
Passa o feijão e o milho por água e aquece-os 2 min na mesma frigideira, com o resto do azeite.
Corta o tomate em cubos e o abacate em fatias e rega-o com metade do limão, para não escurecer.
Divide o arroz pelas taças e põe por cima, lado a lado, {o}, o feijão, o milho, o tomate e o abacate.
Termina com os coentros picados e o resto do limão.
# Chili de {X}
Pica a cebola e corta o pimento em cubos.
Aquece o azeite num tacho largo e refoga a cebola e o pimento 6 min.
[picada=Junta a carne picada e desfaz com a colher 7 min, até perder a cor rosada.|peru=Pica o peru muito fino, junta-o e cozinha 7 min, até perder a cor rosada.|lentilhas=Passa as lentilhas por água, junta-as e mexe 1 min.]
Junta os cominhos, o piripíri e o sal e mexe 30 segundos.
Junta o tomate pelado e {feijao*[lentilhas=1.2|*=0.4]} de água, tapa e coze [lentilhas=20|*=15] min em lume brando.
Passa o feijão e o milho por água, junta-os e coze mais 10 min, destapado, até engrossar.
{=arrozmeio}
Serve o chili com o arroz. No dia seguinte ainda sabe melhor.
# Quesadilha de feijão e queijo
Passa o feijão por água, escorre-o e esmaga-o grosseiramente com os cominhos.
Corta o pimento em tiras muito finas e rala o queijo.
Espalha o feijão em metade da tortilha e junta o pimento e o queijo. Dobra ao meio.
Aquece uma frigideira em lume médio-baixo, sem gordura.
Tosta 3 min de cada lado, a calcar com a espátula, até o queijo derreter.
Corta em triângulos e serve com o tomate em cubos.
# {X} salteado com legumes e arroz
{=arroz}
Mistura o molho de soja, o gengibre ralado, a maizena e 4 colheres de sopa de água fria.
Corta o pimento em tiras, a cenoura em palitos finos e os brócolos em raminhos pequenos. Lamina o alho.
{=saltear} Reserva num prato.
Na mesma frigideira, com o resto do azeite, salteia a cenoura e os brócolos 4 min em lume forte.
Junta o pimento e o alho e salteia mais 2 min: os legumes devem ficar estaladiços.
Volta a pôr {o}, mexe o molho e deita-o. Mexe 1 min, até engrossar e brilhar.
Serve logo sobre o arroz.
# Arroz frito com {X}
Usa arroz cozido na véspera e guardado logo no frigorífico. Se cozeres agora, junta {arroz} de arroz a {arroz*2} de água, coze 12 min e arrefece-o depressa, espalhado num tabuleiro.
Corta a cebola e a cenoura em cubos muito pequenos.
Bate os ovos e mexe-os 1 min numa frigideira larga com umas gotas de azeite. Reserva.
{=saltear} Reserva também.
Com o resto do azeite, salteia a cebola, a cenoura e as ervilhas 5 min, em lume forte.
Junta o arroz frio, desfaz os grumos e deixa tostar 3 min, a mexer pouco.
Junta o molho de soja pela borda da frigideira, {o} e os ovos.
Envolve 1 a 2 min, até tudo estar bem quente.
# Noodles com {X}
Cobre os noodles com água a ferver o tempo do pacote, escorre-os e passa-os por água fria.
Mistura a manteiga de amendoim, o molho de soja, o sumo do limão e 3 colheres de sopa de água morna até ficar liso.
Corta a cenoura em palitos finos e a couve em tiras. Rala o gengibre.
{=saltear} Reserva.
Junta o resto do azeite, a cenoura, a couve, o gengibre e o piripíri e salteia 4 min em lume forte.
Junta os noodles, {o} e o molho.
Envolve 1 a 2 min com duas pinças. Se colar, junta uma colher de água.
# Caril tailandês de {X}
Pica o alho e o gengibre. Corta o pimento em tiras e o feijão-verde em três.
Aquece o azeite num tacho largo e refoga o alho e o gengibre 1 min.
Junta o caril e o piripíri e mexe 30 segundos, até cheirarem.
Junta o leite de coco e o sal, mexe e deixa quase ferver.
[frango=Corta o frango em tiras, junta-o e coze 10 min em lume brando.|grao=Passa o grão por água, junta-o e coze 8 min em lume brando.|camarao=Coze o molho 5 min sozinho, para ganhar sabor. O camarão entra no fim.]
Junta o feijão-verde e o pimento e coze 6 a 8 min.
[camarao=Junta o camarão e coze 3 a 4 min, até ficar rosado e opaco.|frango=Confirma que o frango não está rosado no interior.]
{=arrozmeio}
Desliga o caril, junta o sumo do limão e serve com o arroz.
# Taça de {X} com arroz e edamame
{=arroz} Mistura o vinagre no arroz ainda quente.
Coze o edamame 4 min em água a ferver e escorre-o.
Corta o pepino em rodelas finas e a cenoura em fitas com o descascador.
[salmao=Pincela o salmão com metade do molho de soja e grelha-o numa frigideira antiaderente bem quente, com a pele para baixo, 5 min. Vira e dá mais 3 min, até lascar.|tofu=Seca bem o tofu e corta-o em cubos. Doura-o 8 min numa frigideira antiaderente e junta metade do molho de soja no fim.|atum=Escorre o atum e tempera-o com metade do molho de soja.]
Tosta o sésamo 1 min numa frigideira seca.
Divide o arroz por taças e dispõe por cima {o}, o edamame, o pepino e a cenoura.
Termina com o resto do molho de soja e o sésamo.
# Caril de {X}
Pica a cebola, o alho e o gengibre.
Aquece o azeite num tacho largo e refoga a cebola 8 min, até começar a dourar: é o que dá sabor ao molho.
Junta o alho e o gengibre, mexe 1 min, e depois o caril, mais 30 segundos.
Junta o tomate pelado e o sal e cozinha 8 min, até engrossar.
[grao=Passa o grão por água, junta-o com {grao*0.4} de água e coze 12 min.|frango=Corta o frango em cubos, junta-o com {frango*0.3} de água e coze 12 a 15 min, até não haver rosa no interior.|pescada=Junta {pescada*0.3} de água e coze o molho 5 min. Põe a pescada em pedaços grandes e coze 6 a 8 min, sem mexer, até lascar.]
{=arrozmeio}
Junta os espinafres ao caril e deixa-os murchar 2 min.
Desliga, espera 1 min e junta o iogurte aos poucos, para não talhar. Serve com o arroz.
# Dahl de lentilhas
Passa as lentilhas por água até sair limpa. Pica a cebola, rala o gengibre e corta a cenoura em cubos pequenos.
Aquece o azeite num tacho e refoga a cebola e a cenoura 6 min.
Junta o gengibre, o caril e os cominhos e mexe 30 segundos.
Junta as lentilhas, o tomate pelado, o sal e {lentilhas*3} de água.
Coze 15 min em lume brando, a mexer de vez em quando.
Junta o leite de coco e coze mais 8 a 10 min, até as lentilhas se desfazerem. Junta água se secar.
{=arrozmeio}
Serve o dahl sobre o arroz.
# Frango tandoori no forno
Mistura dois terços do iogurte com a paprica, o caril, os cominhos, o alho picado, metade do limão e o sal.
Faz golpes no frango e envolve-o na marinada. Deixa 10 min, ou no frigorífico de um dia para o outro.
Liga o forno a 210 °C e forra um tabuleiro.
Dispõe o frango com espaço entre os pedaços e assa 25 a 30 min, a virar a meio, até tostar nas bordas e não haver rosa no interior (74 °C).
{=arrozmeio}
Corta o tomate e o pepino em cubos e mistura-os com o resto do limão.
Deixa o frango repousar 3 min e serve com o arroz, a salada e o resto do iogurte, que não tocou no frango cru.
# Cuscuz com {X} e legumes assados
Liga o forno a 200 °C.
Corta a curgete e a cenoura em pedaços, a cenoura mais fina, e a cebola em gomos.
[frango=Corta o frango em cubos grandes.|borrego=Corta o borrego em cubos.|halloumi=Corta o halloumi em cubos grandes e reserva.]
Envolve os legumes[halloumi= e o grão escorrido|*=, o grão escorrido e {o}] com o azeite, os cominhos, a canela e o sal, num tabuleiro largo.
Assa 25 a 30 min, a mexer a meio[halloumi=. Junta o halloumi nos últimos 12 min, até dourar|frango=, até o frango não estar rosado no interior|borrego=, até o borrego estar bem cozinhado].
Põe {cuscuz} de cuscuz numa taça, cobre com {cuscuz*1.2} de água a ferver, tapa 5 min e solta com um garfo.
Mistura o limão no cuscuz e serve com o assado por cima.
# Shakshuka
Corta a cebola e o pimento em tiras e lamina o alho.
Aquece o azeite numa frigideira larga e cozinha a cebola e o pimento 8 min, até amolecerem.
Junta o alho, os cominhos, a paprica e o sal e mexe 1 min.
Junta o tomate pelado, esmaga-o e cozinha 10 min, até o molho estar espesso.
Abre covas com uma colher e deita um ovo em cada uma.
Tapa e coze 5 a 6 min em lume brando, até as claras prenderem. Mais 2 min para gema firme.
Serve na frigideira, com o pão.
# Tabule de bulgur com {X}
Põe {bulgur} de bulgur numa taça, cobre com {bulgur*1.5} de água a ferver, tapa 12 min e escorre o que sobrar.
Espalha o bulgur num prato para arrefecer.
[grao=Passa o grão por água e escorre-o.|feta=Corta o feta em cubos pequenos.|frango=Seca o frango e grelha-o com umas gotas do azeite, 5 a 6 min de cada lado, até não haver rosa no interior. Corta em tiras.]
Corta o tomate e o pepino em cubos muito pequenos e deixa-os escorrer 5 min.
Lava, seca e pica a salsa à faca.
Mistura o limão, o azeite e o sal e tempera o bulgur.
Junta os legumes, a salsa e {o} e envolve.
Deixa repousar 5 min para ganhar sabor.
# Falafel no forno com salada
Liga o forno a 200 °C e forra um tabuleiro com papel.
Passa o grão por água e seca-o muito bem: com água, a massa desfaz-se.
Tritura aos impulsos o grão, a cebola, o alho, a salsa, os cominhos e metade do sal, sem fazer puré.
Junta a farinha, mistura e deixa 5 min no frigorífico.
Molda bolinhas, achata-as um pouco e pincela-as com o azeite dos dois lados.
Assa 22 a 25 min, a virar a meio, até dourarem.
Corta a alface e o tomate. Mistura o iogurte com o resto do sal.
Aquece a pita 1 min de cada lado e recheia com os falafel, a salada e o molho.
# Salmão no forno com espargos
Liga o forno a 200 °C.
Lava a batata, corta-a em cubos de 2 cm e envolve-a em metade do azeite e metade do sal.
Assa a batata 10 min num tabuleiro largo.
Corta a ponta rija dos espargos. Lamina o alho.
Seca o salmão e tempera-o com o resto do sal e metade do limão.
Vira a batata, junta os espargos, o alho e o resto do azeite e põe o salmão ao centro, com a pele para baixo.
Assa mais 12 a 15 min, até o salmão se separar em lascas.
Rega com o resto do limão e serve.
# Salmão na air fryer com brócolos
Passa a quinoa por água, para tirar o amargo.
Coze {quinoa} de quinoa com {quinoa*2} de água, tapada, 12 min em lume brando. Desliga e deixa 5 min.
Separa os brócolos em raminhos e envolve-os em metade do azeite e metade do sal.
Aquece a air fryer 3 min a 190 °C e cozinha os brócolos 5 min.
Seca o salmão, pincela-o com o resto do azeite e do sal e põe-no sobre os brócolos.
Cozinha mais 8 a 9 min, até o salmão lascar com um garfo.
Solta a quinoa e serve tudo com o limão.
# Hambúrguer caseiro de {X}
Lava a batata-doce, corta-a em rodelas finas, tapa-a e coze-a em água 12 min, ou assa-a na air fryer.
[feijao=Passa o feijão por água, seca-o muito bem e esmaga-o com a cebola picada, a mostarda e o sal.|picada=Mistura a carne picada com a cebola picada, a mostarda e o sal, sem amassar demais.|peru=Mistura o peru picado com a cebola picada, a mostarda e o sal.]
Forma hambúrgueres com 2 cm de altura e faz uma cova no centro com o polegar.[feijao= Deixa-os 10 min no frigorífico para firmarem.|*=]
Aquece o azeite numa frigideira em lume médio-alto.
[feijao=Cozinha 4 min de cada lado, até ganharem crosta. Vira com cuidado, porque são mais frágeis.|*=Cozinha 5 a 6 min de cada lado, sem calcar, até não haver rosa no interior: a carne picada deve ficar sempre bem passada.]
Abre o pão e tosta-o 1 min na mesma frigideira.
Lava a alface e corta o tomate às rodelas.
Monta: alface, hambúrguer, tomate. Serve com a batata-doce.
# Salada César com {X}
Lava a alface, seca-a bem e rasga-a em pedaços.
Corta o pão em cubos, envolve-o em metade do azeite e tosta-o 5 min numa frigideira. Reserva.
{=grelhar}
Mistura {grego} de iogurte grego, a mostarda, o limão, o alho ralado, o resto do azeite e metade do parmesão.
Envolve a alface em metade do molho.
Junta {o} e o pão tostado.
Termina com o resto do molho e do parmesão. Não precisa de sal.
# Wrap de {X} e húmus
[frango=Corta o frango em tiras e grelha-o 6 a 8 min numa frigideira antiaderente, até não haver rosa no interior.|peru=Corta o peru em tiras e grelha-o 5 a 6 min numa frigideira antiaderente, até não haver rosa no interior.|tofu=Seca o tofu, corta-o em tiras e doura-o 6 a 8 min numa frigideira antiaderente.]
Rala a cenoura e corta o pimento em tiras finas. Lava e seca a alface.
Aquece a tortilha 20 segundos de cada lado, para dobrar sem partir.
Barra o centro com o húmus e deixa 2 cm livres à volta.
Põe a alface, a cenoura, o pimento e {o} numa linha, mais perto de ti.
Dobra os lados para dentro, enrola apertado e corta ao meio.
# Batata-doce recheada
Lava e seca a batata-doce e pica-a com um garfo em vários sítios, para não rebentar.
Coze-a no micro-ondas, na potência máxima, 4 min. Vira e dá mais 4 a 5 min, até ceder ao apertar.
Deixa repousar 2 min.
Escorre o atum e o milho e pica a cebola muito fina.
Mistura o atum, o milho, a cebola, o iogurte grego, o limão e o sal.
Abre a batata ao comprido, solta a polpa com um garfo e recheia. Cuidado com o vapor.
# Arroz de {X} no robot
Põe a cebola e o alho no copo e pica 5 segundos na velocidade 5. Raspa as paredes.
Junta o azeite e refoga 5 min a 120 °C, velocidade 1.
[frango=Corta o frango em cubos, junta-o e cozinha 5 min a 120 °C, velocidade colher, em sentido inverso.|cogumelos=Corta os cogumelos às fatias, junta-os e cozinha 5 min a 120 °C, velocidade colher, em sentido inverso.|bacalhau=Tira pele e espinhas ao bacalhau, separa-o em lascas e reserva-o.]
Corta a cenoura em cubos pequenos e junta-a com {caldo} de caldo e o sal. Aquece 6 min a 100 °C.
Junta {arroz} de arroz e coze 10 min a 100 °C, velocidade colher, em sentido inverso.
Junta as ervilhas[bacalhau= e o bacalhau|*=] e coze mais 4 a 5 min.
Prova o arroz e deixa repousar 3 min no copo. Os nomes das velocidades mudam conforme o robot: segue o manual do teu.
# Quinoa com legumes assados e feta
Liga o forno a 200 °C.
Descasca a abóbora e corta-a em cubos de 2 cm. Corta a curgete e o pimento em pedaços maiores, que cozem mais depressa.
Envolve os legumes com o azeite, os orégãos e o sal e espalha-os num tabuleiro, sem amontoar.
Assa 25 a 28 min, a mexer a meio, até dourarem nas pontas.
Passa a quinoa por água e coze {quinoa} com {quinoa*2} de água, tapada, 12 min. Deixa 5 min e solta com um garfo.
Mistura a quinoa com os legumes e o molho do tabuleiro.
Esfarela o feta por cima e serve morno ou frio.
# Tofu na air fryer com arroz integral
Coze {arrozint} de arroz integral com {arrozint*2.5} de água, tapado, em lume brando, cerca de 30 min.
Embrulha o tofu em papel de cozinha e põe um peso em cima 10 min, para sair a água.
Corta-o em cubos de 2 cm e envolve-o no molho de soja com o gengibre ralado.
Polvilha com a maizena e envolve até ficar todo coberto.
Aquece a air fryer 3 min a 200 °C. Junta metade do azeite ao tofu e cozinha 8 min.
Separa os brócolos em raminhos, envolve-os no resto do azeite e junta-os ao cesto.
Agita e cozinha mais 7 min, até o tofu estar estaladiço.
Serve sobre o arroz, com o sésamo.
# Empadão de {X}
Descasca a batata, corta-a em pedaços iguais e coze-a 18 min em água com metade do sal.
Pica a cebola e corta a cenoura em cubos pequenos. Refoga-as no azeite 7 min.
[picada=Junta a carne picada e desfaz com a colher 7 min, até perder a cor rosada. Junta o tomate pelado e o resto do sal e coze 10 min.|atum=Junta o tomate pelado e o resto do sal e coze 10 min. Escorre o atum e envolve-o no fim.|lentilhas=Junta as lentilhas passadas por água, o tomate pelado, o resto do sal e {lentilhas*3} de água e coze 25 min, até o líquido quase desaparecer.]
Liga o forno a 200 °C.
Escorre a batata, deixa evaporar 1 min e esmaga-a com {leite} de leite quente até ficar cremosa.
Num tabuleiro, espalha metade do puré, depois o recheio e cobre com o resto.
Bate o ovo, pincela por cima e risca a superfície com um garfo.
Assa 20 a 25 min, até dourar, e deixa repousar 5 min.
# Peixe à Bulhão Pato com arroz
Põe as amêijoas em água fria com sal 30 min, se não vierem já limpas, e deita fora as partidas ou as que não fecham ao toque.
{=arroz}
Lamina o alho e aloura-o 1 min no azeite, em lume brando, numa frigideira larga com tampa.
Junta o vinho e deixa ferver 2 min.
Seca a pescada, tempera-a com o sal e põe-na na frigideira. Tapa e coze 4 min.
Junta as amêijoas, tapa e coze mais 4 a 5 min, até abrirem. Deita fora as que ficarem fechadas.
Junta os coentros picados e o limão, agita a frigideira e serve com o arroz.
`;

const NOMES = { frango: 'o frango', peru: 'o peru', vaca: 'a carne de vaca', picada: 'a carne', porco: 'o porco', borrego: 'o borrego', bacalhau: 'o bacalhau', salmao: 'o salmão', pescada: 'a pescada', dourada: 'a dourada', atum: 'o atum', camarao: 'o camarão', polvo: 'o polvo', lulas: 'as lulas', tofu: 'o tofu', halloumi: 'o halloumi', feta: 'o feta', grao: 'o grão', feijao: 'o feijão', lentilhas: 'as lentilhas', edamame: 'o edamame', fiambre: 'o fiambre', quinoa: 'a quinoa', cogumelos: 'os cogumelos', abobora: 'a abóbora', espargos: 'os espargos' };

const COMUNS = {
  arroz: { '*': 'Coze {arroz} de arroz com {arroz*2} de água, tapado, em lume brando, 12 min. Desliga e deixa repousar 5 min, sem destapar.' },
  arrozmeio: { '*': 'Enquanto o resto cozinha, coze {arroz} de arroz com {arroz*2} de água, tapado, em lume brando, 12 min. Desliga e deixa repousar 5 min.' },
  fruta: {
    morangos: 'Lava os morangos, tira-lhes o pé e corta-os em quartos.', kiwi: 'Descasca o kiwi e corta-o às rodelas.', banana: 'Descasca a banana e corta-a às rodelas.', manga: 'Descasca a manga e corta a polpa em cubos.',
    pera: 'Lava a pera, tira o caroço e corta-a em cubos, com a casca.', maca: 'Lava a maçã, tira o caroço e corta-a em gomos finos, com a casca.', laranja: 'Descasca a laranja e corta-a em gomos, sem a parte branca.', uvas: 'Lava as uvas e separa-as do cacho.',
    frutosverm: 'Passa os frutos vermelhos do congelador para uma taça e deixa-os descongelar 10 min, ou aquece-os 1 min no micro-ondas até ferverem.',
  },
  saltear: {
    frango: 'Corta o frango em tiras finas e seca-o com papel. Salteia-o com metade do azeite, em lume forte, 6 a 8 min, até dourar e não haver rosa no interior.',
    peru: 'Corta o peru em tiras finas e seca-o com papel. Salteia-o com metade do azeite, em lume forte, 5 a 7 min, até dourar e não haver rosa no interior.',
    vaca: 'Corta a carne de vaca em tiras finas, contra a fibra, e seca-a. Salteia-a com metade do azeite, em lume muito forte, 2 a 3 min.',
    picada: 'Põe a carne picada numa frigideira quente com metade do azeite e desfaz com a colher 6 a 8 min, até perder toda a cor rosada.',
    camarao: 'Seca o camarão com papel e salteia-o com metade do azeite, 1 a 2 min de cada lado, só até ficar rosado e opaco. Mais tempo deixa-o rijo.',
    tofu: 'Escorre o tofu, seca-o bem com papel e corta-o em cubos. Doura-o com metade do azeite 8 a 10 min, a virar poucas vezes, até ganhar crosta.',
    atum: 'Escorre o atum e separa-o em lascas. Aquece-o 1 min com metade do azeite, sem o desfazer.',
    cogumelos: 'Limpa os cogumelos com papel húmido e corta-os às fatias. Salteia-os com metade do azeite, em lume forte, 6 a 8 min, até perderem a água e alourarem.',
    fiambre: 'Corta o fiambre em cubos e salteia-o 2 min com metade do azeite.',
    edamame: 'Salteia o edamame 4 min com metade do azeite, até estar bem quente e macio.',
  },
  grelhar: {
    salmao: 'Seca o salmão e grelha-o numa frigideira bem quente, com a pele para baixo, 5 min. Vira e dá mais 3 a 4 min, até se separar em lascas.',
    frango: 'Seca o frango e grelha-o numa frigideira bem quente, 5 a 6 min de cada lado (as tiras, 6 a 8 min no total), até não haver rosa no interior.',
    peru: 'Seca o peru e grelha-o numa frigideira bem quente, 3 a 4 min de cada lado, até não haver rosa no interior.',
    lulas: 'Seca muito bem as lulas e faz-lhes golpes leves. Grelha-as em lume muito forte 2 a 3 min de cada lado: mais tempo deixa-as rijas. Se usares polvo, tem de estar já cozido.',
    porco: 'Grelha o porco numa frigideira bem quente, 6 a 8 min, a virar, até não haver rosa no interior.',
    halloumi: 'Grelha o halloumi numa frigideira bem quente, 2 min de cada lado, até ficar dourado.',
    camarao: 'Seca o camarão e grelha-o numa frigideira bem quente, 1 a 2 min de cada lado, até ficar rosado e opaco.',
    grao: 'Passa o grão por água, seca-o muito bem e tosta-o 6 a 8 min numa frigideira quente, a agitar, até ficar estaladiço.',
  },
};

const LISTA = Object.fromEntries(PASSOS.trim().split(/^# /m).filter(Boolean).map((b) => { const [nome, ...p] = b.trim().split('\n'); return [nome, p]; }));
export const NOMES_COM_PASSOS = Object.keys(LISTA);

/** Passos de uma receita para um ingrediente principal. As quantidades ({arroz}) ficam para `escreverPasso`. */
export function passosDe(nome, principal) {
  const maius = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  return (LISTA[nome] ?? []).map((linha) => maius(linha
    .replace(/\{=(\w+)\}/g, (_, k) => COMUNS[k][principal] ?? COMUNS[k]['*'] ?? `{falta:${k}}`)
    .replace(/\[([^\]]*=[^\]]*)\]/g, (_, alts) => {
      let geral = ''; let achou = null; let atual = null;
      // "a,b=texto|c=texto": um | sem "chave=" a seguir faz parte do texto anterior.
      const partes = []; for (const p of alts.split('|')) { const m = p.match(/^([a-z,]+|\*)=([\s\S]*)$/); if (m) { atual = { chaves: m[1].split(','), texto: m[2] }; partes.push(atual); } else if (atual) atual.texto += p; }
      for (const p of partes) { if (p.chaves.includes(principal)) achou = p.texto; if (p.chaves[0] === '*') geral = p.texto; }
      return achou ?? geral;
    })
    .replace(/\{o\}/g, NOMES[principal] ?? 'o ingrediente principal').trim())).filter(Boolean);
}

const redondo = (v) => (v >= 200 ? Math.round(v / 50) * 50 : v >= 50 ? Math.round(v / 10) * 10 : v >= 15 ? Math.round(v / 5) * 5 : Math.max(1, Math.round(v)));
const LIQUIDOS = new Set(['leite', 'bebidaveg', 'caldo', 'vinho', 'leitecoco', 'agua']);
/** Põe as quantidades no texto, para o número de doses pedido. */
export function escreverPasso(texto, receita, doses) {
  return texto.replace(/\{(\w+)(?:\*([\d.]+))?\}/g, (tudo, id, k) => {
    const i = receita.ingredientes.find((x) => x.id === id); if (!i) return tudo;
    const v = (i.g * doses * (k ? +k : 1)) / receita.doses; const liquido = k || LIQUIDOS.has(id);
    const r = liquido ? redondo(v) : v >= 50 ? Math.round(v / 5) * 5 : Math.max(1, Math.round(v));
    return r >= 1000 ? `${(r / 1000).toLocaleString('pt-PT', { maximumFractionDigits: 2 })} ${liquido ? 'l' : 'kg'}` : `${r} ${liquido ? 'ml' : 'g'}`;
  });
}
