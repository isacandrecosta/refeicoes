// Receitas próprias da app. Quantidades em gramas para o total das doses.
// nome | cozinha | refeições (P pequeno-almoço, L lanche, R almoço/jantar, S sopa) | minutos | doses | aparelho:minutos (,) | forma de fazer | ingredientes id:g | passos (;) | variantes id=Nome (,)
// Numa receita com variantes, {X} no nome é trocado, e o 1.º ingrediente também.
const LINHAS = `
Papas de aveia com banana|internacional|P|10|1|fogao:7|cozido|aveia:50 leite:250 banana:110 canela:1|Coze a aveia no leite em lume brando, a mexer, 5 a 7 min;Junta a banana às rodelas e a canela
Papas de aveia com maçã e nozes|internacional|P|12|1|fogao:8|cozido|aveia:50 leite:250 maca:120 nozes:12 canela:1|Coze a aveia no leite com a maçã em cubos;Termina com nozes e canela
Aveia de véspera com {X}|internacional|P|5|1||cru|frutosverm:100 aveia:50 iogurte:125 leite:100 sementes:10|Mistura tudo num frasco;Deixa no frigorífico durante a noite|frutosverm=frutos vermelhos,morangos=morangos,manga=manga,pera=pera
Iogurte com granola e {X}|internacional|P,L|5|1||cru|morangos:120 iogurte:180 granola:35|Põe o iogurte numa taça;Junta a granola e a fruta|morangos=morangos,kiwi=kiwi,banana=banana,frutosverm=frutos vermelhos
Skyr com {X} e amêndoas|internacional|P,L|5|1||cru|frutosverm:100 skyr:170 amendoas:12|Junta tudo numa taça|frutosverm=frutos vermelhos,maca=maçã,pera=pera,laranja=laranja
Torradas com ovo mexido|internacional|P|10|1|fogao:5|salteado|paoint:80 ovo:110 azeite:4 pimenta:0.3 sal:0.5|Torra o pão;Mexe os ovos em lume brando com o azeite;Serve por cima com pimenta
Tosta de abacate e ovo|internacional|P,L|12|1|fogao:8|cozido|paoint:80 abacate:70 ovo:55 limao:5 sal:0.4 piripiri:0.3|Coze ou escalfa o ovo;Esmaga o abacate com limão e sal;Monta na tosta
Pão com queijo fresco e tomate|portuguesa|P,L|5|1||cru|paoint:80 fresco:70 tomate:80 oregaos:0.5|Corta o tomate e o queijo;Monta no pão com orégãos
Pão com fiambre e queijo|portuguesa|P,L|5|1||cru|pao:70 fiambre:40 queijo:20 alface:20|Monta a sandes
Panquecas de banana e aveia|internacional|P|15|2|fogao:10|salteado|banana:220 ovo:110 aveia:80 canela:1 azeite:4|Tritura tudo menos o azeite;Faz panquecas pequenas numa frigideira antiaderente
Omelete de {X}|internacional|P,R|12|1|fogao:8|salteado|cogumelos:100 ovo:165 azeite:5 salsa:3 sal:0.7|Salteia o recheio;Junta os ovos batidos e deixa prender;Dobra e serve|cogumelos=cogumelos,espinafres=espinafres,tomate=tomate
Batido de {X} e aveia|internacional|P,L|5|1||cru|banana:110 leite:250 aveia:30|Tritura tudo|banana=banana,morangos=morangos,manga=manga
Tosta de salmão fumado|nórdica|P,L|7|1||cru|paoint:80 salmaofumado:50 fresco:40 pepino:50 limao:5|Barra o pão com o queijo;Junta pepino, salmão e limão
Pudim de chia com {X}|internacional|P,L|5|1||cru|manga:100 sementes:25 bebidaveg:200 mel:5|Mistura a chia com a bebida e o mel;Deixa 2 h no frio;Junta a fruta|manga=manga,frutosverm=frutos vermelhos,kiwi=kiwi
{X} e amêndoas|internacional|L|1|1||cru|maca:160 amendoas:18|Lava a fruta e junta as amêndoas|maca=Maçã,pera=Pera,banana=Banana,laranja=Laranja,uvas=Uvas
Banana com manteiga de amendoim|internacional|L|2|1||cru|banana:110 manteigaamendoim:15|Corta a banana e barra
Cenoura e pepino com húmus|mediterrânica|L|5|1||cru|hummus:50 cenoura:80 pepino:80|Corta os legumes em palitos;Serve com húmus
Iogurte natural com canela|internacional|L|1|1||cru|iogurte:125 canela:0.5 nozes:8|Mistura e serve
Ovo cozido com tomate|internacional|L|12|1|fogao:10|cozido|ovo:55 tomate:100 pao:30 sal:0.3|Coze o ovo 9 min;Serve com o tomate e o pão
Tâmaras com nozes|mediterrânica|L|2|1||cru|tamaras:30 nozes:12|Recheia as tâmaras com as nozes
Caldo verde|portuguesa|S|35|4|fogao:30|cozido|batata:500 couve:200 cebola:120 alho:8 chourico:60 azeite:15 sal:5|Coze batata, cebola e alho e tritura;Junta a couve cortada fina e ferve 5 min;Serve com o chouriço e o azeite
Sopa de legumes|portuguesa|S|35|4|fogao:30|cozido|cenoura:200 courgette:250 alhofrances:150 batata:200 cebola:100 azeite:15 sal:4|Corta e coze os legumes 25 min;Tritura e junta o azeite em cru
Creme de abóbora e gengibre|internacional|S|35|4|fogao:30|cozido|abobora:700 cenoura:150 cebola:120 gengibre:8 azeite:15 sal:4|Coze tudo com água a cobrir;Tritura até ficar cremoso
Sopa de feijão com couve|portuguesa|S|40|4|fogao:35|cozido|feijao:300 couve:250 cenoura:150 cebola:120 azeite:15 sal:4|Coze metade do feijão com cebola e cenoura e tritura;Junta a couve e o resto do feijão
Sopa de lentilhas e tomate|árabe|S|35|4|fogao:30|cozido|lentilhas:160 tomatepelado:300 cenoura:150 cebola:120 cominhos:3 azeite:12 sal:4|Refoga cebola e cenoura com cominhos;Junta lentilhas, tomate e água e coze 25 min
Creme de espinafres|internacional|S|30|4|fogao:25|cozido|espinafres:300 batata:250 cebola:120 alho:5 azeite:15 sal:4|Coze batata, cebola e alho;Junta os espinafres 3 min e tritura
Sopa minestrone|italiana|S|40|4|fogao:35|cozido|feijao:200 massa:70 tomatepelado:200 cenoura:120 courgette:200 aipo:60 cebola:100 azeite:15 sal:4|Refoga os legumes;Junta tomate e água e coze 20 min;Junta massa e feijão até cozer
Bacalhau à Brás|portuguesa|R|35|4|fogao:25|salteado|bacalhau:500 batata:600 ovo:275 cebola:250 alho:8 azeite:45 azeitonas:40 salsa:8 pimenta:0.5|Corta a batata em palha e salteia-a em azeite até dourar;Refoga cebola e alho e junta o bacalhau desfiado;Envolve a batata e os ovos fora do lume;Termina com salsa e azeitonas
Bacalhau com broa e grelos|portuguesa|R|50|4|forno:30,fogao:12|assado|bacalhau:700 broa:200 couve:400 batata:600 alho:12 azeite:50|Coze os grelos e a batata;Tritura a broa com alho e azeite;Cobre o bacalhau e leva ao forno a 190 °C, 30 min
{X} no forno com batata e legumes|portuguesa|R|50|4|forno:40|assado|dourada:900 batata:700 tomate:250 cebola:200 pimento:160 azeite:35 limao:50 alho:8 sal:5|Faz uma cama de batata às rodelas e legumes;Assa 20 min a 200 °C;Junta o peixe com limão e assa mais 20 min|dourada=Dourada,pescada=Pescada,salmao=Salmão
{X} grelhado com legumes salteados|portuguesa|R|25|2|fogao:20|grelhado|salmao:280 brocolos:300 cenoura:160 batata:300 azeite:14 alho:5 limao:30 sal:2|Coze a batata e os brócolos;Grelha o peixe ou a carne 4 a 5 min de cada lado, até ficar bem cozinhado;Salteia os legumes com alho|salmao=Salmão,frango=Frango,peru=Peru,lulas=Lulas (polvo ou choco)
Arroz de {X}|portuguesa|R|40|4|fogao:30|cozido|camarao:500 arroz:280 tomatepelado:250 cebola:150 alho:8 pimento:120 azeite:30 coentros:15 sal:4|Refoga cebola, alho, pimento e tomate;Junta o arroz e 3 partes de água;A meio da cozedura junta a proteína;Termina com coentros|camarao=camarão,polvo=polvo já cozido,lulas=lulas,feijao=feijão
Frango assado com batata-doce|portuguesa|R|60|4|forno:50|assado|coxafrango:900 batatadoce:800 cebola:200 paprica:5 alho:10 azeite:20 limao:50 sal:5|Tempera o frango com paprica, alho e limão;Assa com a batata-doce a 200 °C até o frango estar bem cozinhado
Frango na air fryer com batata e salada|portuguesa|R|35|2|airfryer:25|air fryer|coxafrango:450 batata:400 alface:80 tomate:150 azeite:12 paprica:3 alhopo:2 sal:3|Tempera o frango e a batata;Air fryer a 190 °C, 25 min, a virar a meio;Serve com salada
Jardineira de {X}|portuguesa|R|60|4|fogao:50|estufado|vaca:500 batata:500 cenoura:200 ervilhas:200 feijaoverde:150 cebola:150 tomatepelado:200 azeite:25 oregaos:2 sal:5|Refoga cebola e proteína;Junta tomate e água e estufa;Junta os legumes nos últimos 25 min|vaca=vaca,peru=peru,grao=grão
Feijoada leve de {X}|portuguesa|R|50|4|fogao:40|estufado|frango:450 feijao:500 couve:250 cenoura:200 cebola:150 tomatepelado:200 chourico:50 azeite:20 paprica:4 sal:4|Refoga cebola, chouriço e proteína;Junta tomate, legumes e água;Junta o feijão nos últimos 15 min|frango=frango,porco=porco,cogumelos=cogumelos
Bitoque de {X} com ovo e arroz|portuguesa|R|30|2|fogao:25|grelhado|vaca:280 ovo:110 arroz:120 alface:100 tomate:120 alho:6 azeite:14 sal:3|Coze o arroz;Grelha a carne com alho;Estrela o ovo com pouca gordura e serve com salada|vaca=vaca,peru=peru
Massa à lavrador simples|portuguesa|R|40|4|fogao:35|cozido|porco:400 massa:260 feijao:260 couve:200 cenoura:150 cebola:120 tomatepelado:200 azeite:20 sal:4|Estufa a carne com cebola e tomate;Junta água, legumes e massa;Junta o feijão no fim
Meia desfeita de bacalhau com grão|portuguesa|R|25|4|fogao:15|cozido|bacalhau:500 grao:520 ovo:220 cebola:120 azeite:40 vinagre:15 salsa:10 alho:5|Coze o bacalhau e os ovos;Mistura com grão, cebola e alho picados;Tempera com azeite, vinagre e salsa
Salada de atum com {X}|portuguesa|R|15|2||cru|grao:260 atum:170 tomate:200 pepino:150 cebola:60 azeite:14 vinagre:8 salsa:5 sal:1|Escorre e mistura tudo;Tempera com azeite e vinagre|grao=grão,feijao=feijão-frade
Sardinhas assadas com pimentos|portuguesa|R|35|2|fogao:25|grelhado|sardinha:360 batata:400 pimento:240 cebola:80 azeite:14 sal:4|Coze a batata com pele;Grelha as sardinhas e os pimentos;Tempera com azeite
Ervilhas com ovos escalfados|portuguesa|R|30|2|fogao:25|estufado|ervilhas:400 ovo:220 cebola:120 tomatepelado:150 chourico:40 azeite:12 pao:80 sal:2|Refoga cebola e chouriço;Junta tomate e ervilhas, 15 min;Escalfa os ovos por cima
Legumes à portuguesa no forno com ovo|portuguesa|R|45|2|forno:35|assado|abobora:400 grao:260 ovo:220 cebola:120 pimento:160 espinafres:100 azeite:20 paprica:3 sal:2|Assa os legumes e o grão 25 min a 200 °C;Abre espaço, junta os ovos e assa mais 8 min
Esparguete à bolonhesa de {X}|italiana|R|40|4|fogao:35|estufado|picada:400 massa:320 tomatepelado:500 cebola:150 cenoura:120 aipo:40 alho:8 azeite:20 oregaos:2 parmesao:30 sal:4|Refoga os legumes picados;Junta a proteína e o tomate e coze 25 min;Envolve na massa|picada=vaca,lentilhas=lentilhas,peru=peru picado
Massa com {X}, brócolos e alho|italiana|R|25|2|fogao:20|salteado|frango:260 massa:160 brocolos:300 alho:10 azeite:16 piripiri:0.5 parmesao:20 sal:2|Coze a massa com os brócolos;Salteia a proteína com alho;Envolve tudo com um pouco da água da massa|frango=frango,camarao=camarão,atum=atum
Massa com tomate, mozarela e manjericão|italiana|R|20|2|fogao:15|cozido|massa:170 tomatepelado:300 mozarela:125 alho:6 azeite:12 manjericao:8 sal:2|Faz um molho rápido com alho e tomate;Junta a massa, a mozarela e o manjericão
Risoto de {X}|italiana|R|35|2|fogao:30|cozido|cogumelos:300 arborio:160 cebola:80 vinho:60 caldo:600 parmesao:30 azeite:10 manteiga:8 salsa:5|Refoga cebola e arroz;Junta o vinho e depois o caldo quente aos poucos;Junta o ingrediente principal e termina com queijo|cogumelos=cogumelos,abobora=abóbora,espargos=espargos,camarao=camarão
Lasanha de legumes|italiana|R|65|4|forno:35,fogao:20|assado|courgette:500 massa:200 tomatepelado:500 espinafres:250 fresco:250 mozarela:125 cebola:120 azeite:20 oregaos:2 sal:4|Faz um molho com tomate e legumes;Intercala massa, molho e queijo;Assa 35 min a 190 °C
Frango à caçador italiano|italiana|R|45|4|fogao:40|estufado|frango:600 tomatepelado:400 pimento:200 cogumelos:200 cebola:150 azeitonas:40 farinhamilho:200 azeite:20 oregaos:2 sal:4|Aloura o frango;Estufa com tomate e legumes;Serve com polenta
Beringela à parmegiana|italiana|R|55|4|forno:45|assado|beringela:900 tomatepelado:500 mozarela:250 parmesao:40 pao:160 azeite:30 manjericao:8 alho:6 sal:4|Assa a beringela às fatias 20 min;Monta em camadas com tomate e queijo;Assa mais 25 min
Piza caseira em tortilha|italiana|R|15|1|forno:10|assado|tortilha:120 tomatepelado:80 mozarela:80 cogumelos:60 pimento:50 oregaos:1|Barra a tortilha com tomate;Junta queijo e legumes;Forno a 210 °C, 8 a 10 min
Salada grega com {X}|grega|R|15|2||cru|grao:260 tomate:300 pepino:250 pimento:120 cebola:60 feta:100 azeitonas:40 azeite:16 oregaos:1 pita:100|Corta tudo em pedaços;Junta o feta e as azeitonas;Tempera e serve com pita|grao=grão,atum=atum,quinoa=quinoa
Pita com {X} e tzatziki|grega|R|25|2|fogao:12|grelhado|frango:260 pita:130 grego:150 pepino:150 tomate:120 cebola:40 alho:4 limao:20 azeite:10 oregaos:2 sal:2|Marina a proteína com limão e orégãos e grelha;Mistura iogurte, pepino ralado e alho;Recheia a pita|frango=frango,porco=porco,halloumi=halloumi
Moussaka simplificada|grega|R|75|4|forno:40,fogao:25|assado|beringela:700 picada:350 batata:400 tomatepelado:400 cebola:150 grego:250 ovo:55 queijo:50 canela:1 azeite:25 sal:4|Assa a beringela e a batata às rodelas;Estufa a carne com tomate e canela;Cobre com iogurte e ovo e gratina
Camarão com tomate e feta|grega|R|30|2|fogao:25|estufado|camarao:350 tomatepelado:400 feta:80 cebola:80 alho:6 azeite:12 oregaos:1 arroz:120|Faz um molho de tomate com cebola e alho;Junta o camarão 4 min;Termina com feta e serve com arroz
Tacos de {X}|mexicana|R|25|2|fogao:15|salteado|picada:240 tortilha:180 feijao:130 alface:80 tomate:150 cebola:50 cominhos:2 paprica:2 piripiri:0.5 iogurte:60 azeite:6 sal:1.5|Salteia a proteína com especiarias e feijão;Recheia as tortilhas com salada e iogurte|picada=vaca,frango=frango,cogumelos=cogumelos,camarao=camarão
Taça mexicana com {X}|mexicana|R|30|2|fogao:20|salteado|frango:240 arroz:120 feijao:200 milho:100 abacate:100 tomate:150 limao:30 cominhos:2 coentros:6 azeite:8 sal:2|Coze o arroz;Salteia a proteína com cominhos;Monta a taça com o resto|frango=frango,tofu=tofu,peru=peru
Chili de {X}|mexicana|R|45|4|fogao:40|estufado|picada:400 feijao:500 tomatepelado:400 pimento:200 cebola:150 milho:140 arroz:200 cominhos:4 piripiri:1 azeite:15 sal:4|Refoga cebola, pimento e proteína;Junta especiarias, tomate e feijão, 25 min;Serve com arroz|picada=vaca,lentilhas=lentilhas,peru=peru
Quesadilha de feijão e queijo|mexicana|R|15|1|fogao:8|grelhado|tortilha:120 feijao:100 queijo:40 pimento:60 tomate:80 cominhos:1|Recheia a tortilha;Aquece na frigideira dos dois lados;Serve com tomate
{X} salteado com legumes e arroz|chinesa|R|25|2|fogao:20|salteado|frango:260 arroz:130 pimento:150 cenoura:120 brocolos:200 soja:20 gengibre:6 alho:6 azeite:12 maizena:4|Coze o arroz;Salteia a proteína em lume forte e reserva;Salteia os legumes e junta o molho com a maizena|frango=Frango,tofu=Tofu,vaca=Vaca,camarao=Camarão
Arroz frito com {X}|chinesa|R|20|2|fogao:15|salteado|camarao:220 arroz:140 ovo:110 ervilhas:120 cenoura:100 cebola:60 soja:18 azeite:12|Usa arroz cozido e frio;Mexe os ovos e reserva;Salteia tudo com o molho de soja|camarao=camarão,fiambre=fiambre,edamame=edamame
Noodles com {X}|tailandesa|R|25|2|fogao:15|salteado|frango:240 noodles:140 cenoura:120 couve:150 manteigaamendoim:30 soja:18 limao:30 gengibre:5 piripiri:0.5 azeite:6|Hidrata os noodles;Mistura amendoim, soja e lima com água morna;Salteia tudo e envolve|frango=frango,tofu=tofu,camarao=camarão
Caril tailandês de {X}|tailandesa|R|35|4|fogao:30|estufado|frango:500 leitecoco:400 pimento:200 feijaoverde:200 arroz:260 caril:10 gengibre:10 alho:8 limao:40 piripiri:1 azeite:10 sal:3|Refoga alho, gengibre e caril;Junta leite de coco e proteína, 15 min;Junta os legumes e serve com arroz|frango=frango,camarao=camarão,grao=grão
Taça de {X} com arroz e edamame|japonesa|R|25|2|fogao:18|grelhado|salmao:260 arroz:130 edamame:120 pepino:150 cenoura:100 soja:16 sesamo:6 vinagre:8|Coze o arroz e tempera com vinagre;Grelha a proteína com soja;Monta a taça|salmao=salmão,tofu=tofu,atum=atum
Caril de {X}|indiana|R|40|4|fogao:35|estufado|grao:520 tomatepelado:400 espinafres:250 cebola:200 arroz:260 iogurte:125 caril:10 gengibre:10 alho:8 azeite:20 sal:4|Refoga cebola, alho, gengibre e caril;Junta o ingrediente principal e o tomate, 25 min;Junta os espinafres e serve com arroz|grao=grão e espinafres,frango=frango e espinafres,pescada=pescada e espinafres
Dahl de lentilhas|indiana|R|35|4|fogao:30|cozido|lentilhas:300 tomatepelado:300 leitecoco:200 cebola:150 cenoura:200 arroz:200 caril:8 cominhos:3 gengibre:8 azeite:15 sal:4|Refoga cebola e especiarias;Junta lentilhas, tomate, coco e água, 25 min;Serve com arroz
Frango tandoori no forno|indiana|R|45|4|forno:30,fogao:15|assado|frango:600 iogurte:180 arroz:260 pepino:200 tomate:200 paprica:5 caril:6 cominhos:3 limao:40 alho:8 sal:4|Marina o frango em iogurte e especiarias;Assa a 210 °C, 25 a 30 min;Serve com arroz e salada
Cuscuz com {X} e legumes assados|marroquina|R|40|4|forno:30|assado|frango:500 cuscuz:260 courgette:400 cenoura:250 cebola:150 grao:200 cominhos:4 canela:1 azeite:30 limao:40 sal:4|Assa a proteína e os legumes com especiarias, 30 min a 200 °C;Hidrata o cuscuz com água a ferver;Envolve com limão|frango=frango,borrego=borrego,halloumi=halloumi
Shakshuka|árabe|R|30|2|fogao:25|estufado|ovo:220 tomatepelado:400 pimento:200 cebola:120 alho:6 cominhos:2 paprica:3 azeite:12 pao:120 sal:2|Refoga cebola e pimento;Junta tomate e especiarias, 15 min;Escalfa os ovos no molho e serve com pão
Tabule de bulgur com {X}|árabe|R|20|2|fogao:10|cozido|grao:240 bulgur:120 tomate:250 pepino:200 salsa:30 limao:50 azeite:18 sal:1.5|Hidrata o bulgur;Mistura com os legumes, a salsa e o ingrediente principal;Tempera com limão|grao=grão,feta=feta,frango=frango grelhado
Falafel no forno com salada|árabe|R|40|2|forno:25|assado|grao:400 cebola:60 alho:6 salsa:10 cominhos:3 farinha:25 pita:130 alface:80 tomate:120 iogurte:80 azeite:14 sal:2|Tritura grão, ervas e especiarias;Forma bolinhas e assa 25 min a 200 °C;Serve na pita com salada
Salmão no forno com espargos|mediterrânica|R|30|2|forno:20|assado|salmao:280 espargos:300 batata:350 azeite:12 limao:40 alho:5 sal:2|Assa a batata em cubos 10 min;Junta salmão e espargos, mais 12 a 15 min a 200 °C
Salmão na air fryer com brócolos|mediterrânica|R|20|2|airfryer:14,fogao:10|air fryer|salmao:280 brocolos:350 quinoa:110 limao:40 azeite:8 sal:2|Coze a quinoa;Air fryer a 190 °C: brócolos 5 min, junta o salmão mais 9 min
Hambúrguer caseiro de {X}|americana|R|25|2|fogao:14|grelhado|picada:280 pao:140 alface:60 tomate:120 cebola:40 mostarda:12 batatadoce:300 azeite:8 sal:2|Molda e grelha os hambúrgueres até ficarem bem cozinhados;Coze ou assa a batata-doce;Monta no pão com salada|picada=vaca,peru=peru picado,feijao=feijão
Salada César com {X}|americana|R|20|2|fogao:10|grelhado|frango:260 alface:250 pao:80 parmesao:25 grego:100 mostarda:8 limao:20 alho:3 azeite:10|Grelha a proteína;Tosta o pão em cubos;Mistura iogurte, mostarda e limão e envolve|frango=frango,camarao=camarão,grao=grão
Wrap de {X} e húmus|mediterrânica|R|10|1|fogao:5|grelhado|frango:110 tortilha:70 hummus:50 alface:50 cenoura:60 pimento:50|Grelha a proteína;Barra a tortilha com húmus;Recheia e enrola|frango=frango,peru=peru,tofu=tofu
Batata-doce recheada|internacional|R|15|1|microondas:9|micro-ondas|batatadoce:300 atum:85 milho:50 grego:40 cebola:20 limao:10 sal:0.5|Pica a batata e coze-a no micro-ondas 8 a 9 min;Mistura o recheio e serve lá dentro
Arroz de {X} no robot|portuguesa|R|35|4|robot:30|robot|frango:500 arroz:280 cenoura:200 ervilhas:150 cebola:150 alho:6 azeite:25 caldo:800 sal:2|Pica cebola e alho e refoga no robot;Junta o resto e coze até o arroz ficar pronto|frango=frango,bacalhau=bacalhau,cogumelos=cogumelos
Quinoa com legumes assados e feta|mediterrânica|R|40|2|forno:28,fogao:15|assado|quinoa:130 abobora:300 pimento:150 courgette:200 feta:80 azeite:16 oregaos:1 sal:1.5|Assa os legumes 28 min a 200 °C;Coze a quinoa;Junta tudo com o feta
Tofu na air fryer com arroz integral|japonesa|R|35|2|airfryer:15,fogao:30|air fryer|tofu:300 arrozint:130 brocolos:300 soja:18 maizena:12 gengibre:5 sesamo:5 azeite:8|Coze o arroz;Envolve o tofu em soja e maizena;Air fryer a 200 °C, 15 min
Empadão de {X}|portuguesa|R|55|4|forno:25,fogao:25|assado|picada:450 batata:900 leite:150 cebola:150 tomatepelado:200 cenoura:150 ovo:55 azeite:20 sal:5|Coze a batata e faz puré com o leite;Estufa a proteína com tomate e cenoura;Monta em camadas, pincela com ovo e gratina|picada=vaca,atum=atum,lentilhas=lentilhas
Peixe à Bulhão Pato com arroz|portuguesa|R|25|2|fogao:20|estufado|pescada:320 ameijoa:200 arroz:130 alho:10 coentros:12 vinho:80 limao:30 azeite:16 sal:1.5|Refoga o alho e junta o vinho;Coze o peixe e as amêijoas tapados até abrirem;Termina com coentros e limão
`.trim().split('\n');

const slug = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const RECEITAS = LINHAS.flatMap((l) => {
  const [nome, cozinha, refs, min, doses, energia, metodo, ings, passos, variantes] = l.split('|');
  const ingredientes = ings.split(' ').map((x) => { const [id, g] = x.split(':'); return { id, g: +g }; });
  const base = {
    cozinha, refeicoes: refs.split(','), minutos: +min, doses: +doses, metodo,
    energia: energia ? energia.split(',').map((e) => { const [aparelho, m] = e.split(':'); return { aparelho, min: +m }; }) : [],
    passos: passos.split(';'),
  };
  if (!variantes) return [{ ...base, id: slug(nome), nome, ingredientes }];
  return variantes.split(',').map((v) => {
    const [id, rot] = v.split('=');
    const n = nome.replace('{X}', rot);
    // Leguminosas secas incham; usa-se menos peso do que a carne que substituem.
    const g = id === 'lentilhas' ? Math.round(ingredientes[0].g * 0.5) : id === 'quinoa' && ingredientes[0].id === 'grao' ? 110 : id === 'feta' ? 100 : id === 'halloumi' ? Math.round(ingredientes[0].g * 0.6) : ingredientes[0].g;
    const resto = ingredientes.slice(1).filter((i) => i.id !== id);
    return { ...base, id: slug(n), nome: n, ingredientes: [{ id, g }, ...resto] };
  });
});
