// Base de alimentos. Valores APROXIMADOS por 100 g (em cru, salvo indicação) e preços aproximados em €/kg.
// id | nome | sinónimos (,) | kcal | proteína | hidratos | gordura | fibra | açúcar | sal | €/kg | g por unidade | secção | alergénios (,) | tipo | derivado de
const LINHAS = `
frango|Peito de frango|bife de frango,frango|110|23|0|1.5|0|0|0.15|7.5|150|talho||ave|
coxafrango|Coxas de frango|coxa de frango,perna de frango,frango inteiro|175|18|0|11|0|0|0.2|3.8|150|talho||ave|
peru|Bife de peru|peru,peito de peru|108|23|0|1.6|0|0|0.15|8.5|130|talho||ave|
vaca|Carne de vaca|bife de vaca,vitela,novilho,carne de novilho,vazia,alcatra|150|21|0|7|0|0|0.15|13|150|talho||vermelha|
picada|Carne picada de vaca|carne picada,carne de vaca picada|200|19|0|13|0|0|0.18|9.5|0|talho||vermelha|
porco|Lombo de porco|carne de porco,porco,febras,costeleta de porco,bifana,entrecosto|145|21|0|6.5|0|0|0.15|6|130|talho||vermelha|
borrego|Borrego|cabrito,costeleta de borrego|210|18|0|15|0|0|0.2|14|0|talho||vermelha|
chourico|Chouriço|chourico,linguica,farinheira,morcela|380|22|2|32|0|1|4|11|200|talho|||
bacon|Bacon|toucinho|300|16|1|26|0|0.5|2.8|10|0|talho|||
fiambre|Fiambre de peru|fiambre|100|18|2|2.5|0|1|2|10|0|talho||ave|
presunto|Presunto||240|28|0|14|0|0|5|18|0|talho|||
salmao|Salmão|lombo de salmao,posta de salmao|205|20|0|13.5|0|0|0.12|17|140|peixaria|peixe|peixe|
salmaofumado|Salmão fumado||180|23|0|10|0|0|3|32|0|peixaria|peixe|peixe|salmao
pescada|Pescada|posta de pescada,medalhao de pescada,maruca,peixe branco|85|18|0|1.3|0|0|0.25|9|140|peixaria|peixe|peixe|
bacalhau|Bacalhau demolhado|bacalhau,bacalhau desfiado,posta de bacalhau|85|19|0|0.7|0|0|1.5|14|200|peixaria|peixe|peixe|
dourada|Dourada|robalo|120|19|0|5|0|0|0.2|9.5|350|peixaria|peixe|peixe|
sardinha|Sardinha||170|20|0|10|0|0|0.25|6|60|peixaria|peixe|peixe|
atum|Atum em lata (escorrido)|atum,atum em conserva,atum ao natural|115|26|0|1|0|0|0.8|11|120|mercearia|peixe|peixe|
camarao|Camarão descascado|camarao,gamba,miolo de camarao|85|19|0.5|0.8|0|0|0.8|14|12|congelados|marisco|peixe|
polvo|Polvo||75|15|1.5|1|0|0|0.8|14|0|peixaria|marisco|peixe|
lulas|Lulas|lula,choco,pota|85|16|2|1.3|0|0|0.4|9|100|congelados|marisco|peixe|
ameijoa|Amêijoas|ameijoa,mexilhao,berbigao|75|12|3|1.2|0|0|1.2|9|0|peixaria|marisco|peixe|
ovo|Ovos|ovo,gema,clara|145|12.5|0.7|10|0|0.4|0.35|4|55|laticinios|ovo|ovo|
tofu|Tofu||125|13|2|7.5|1|0.5|0.03|8.5|0|laticinios|soja|legum|
leite|Leite meio-gordo|leite|47|3.3|4.9|1.6|0|4.9|0.1|0.9|0|laticinios|leite||
bebidaveg|Bebida de aveia|bebida vegetal,bebida de soja,bebida de amendoa,leite de aveia|45|1|7.5|1.3|0.8|3.5|0.1|1.6|0|mercearia|gluten||
iogurte|Iogurte natural|iogurte|60|4|5|3|0|5|0.13|2.2|125|laticinios|leite||
grego|Iogurte grego|iogurte grego|95|6|4.5|6.5|0|4.5|0.12|3.8|125|laticinios|leite||
skyr|Skyr natural|skyr,quark|62|11|4|0.2|0|4|0.12|5|150|laticinios|leite||
queijo|Queijo flamengo|queijo,queijo ralado,queijo fatiado|330|25|0.5|25|0|0.5|1.8|9|20|laticinios|leite||
fresco|Queijo fresco|requeijao,ricotta,cottage|150|11|3|10.5|0|3|0.7|7.5|80|laticinios|leite||
mozarela|Mozarela|mozzarella|250|19|1|19|0|1|0.6|9|125|laticinios|leite||
feta|Queijo feta|feta|270|15|1|23|0|1|2.6|13|0|laticinios|leite||
parmesao|Parmesão|queijo parmesao,parmigiano|400|34|0|29|0|0|1.7|19|0|laticinios|leite||
halloumi|Queijo halloumi|halloumi|320|22|2|25|0|2|2.7|14|0|laticinios|leite||
natas|Natas para culinária|natas,creme de leite|165|3|4|15|0|4|0.1|4.5|0|laticinios|leite||
manteiga|Manteiga||740|0.6|0.6|82|0|0.6|0.8|10|0|laticinios|leite||
arroz|Arroz|arroz agulha,arroz carolino,arroz basmati|355|7|78|0.7|1.3|0.2|0.01|1.6|0|mercearia||hidrato|
arrozint|Arroz integral||350|7.5|73|2.7|3.5|0.7|0.01|2.3|0|mercearia||hidrato|
arborio|Arroz para risoto|arroz arborio|350|7|78|0.6|1.5|0.2|0.01|4|0|mercearia||hidrato|
massa|Massa|esparguete,macarrao,penne,fusilli,tagliatelle,massinha,lasanha|355|12.5|71|1.6|3.2|3|0.01|1.8|0|mercearia|gluten|hidrato|
massaint|Massa integral||345|13|64|2.5|8.5|3|0.01|2.3|0|mercearia|gluten|hidrato|
noodles|Noodles de arroz|noodle,massa de arroz|350|6|80|0.6|1.5|0.2|0.1|5|0|mercearia||hidrato|
cuscuz|Cuscuz|couscous|355|12.5|70|1.8|4.5|2|0.02|3|0|mercearia|gluten|hidrato|
quinoa|Quinoa||365|14|60|6|7|3|0.01|7|0|mercearia||hidrato|
bulgur|Bulgur||345|12|68|1.5|10|1|0.02|4|0|mercearia|gluten|hidrato|
aveia|Flocos de aveia|aveia|370|13|59|7|10|1|0.01|2.2|0|mercearia|gluten|hidrato|
granola|Granola||440|10|62|15|8|18|0.1|7|0|mercearia|gluten,frutos secos|hidrato|
farinha|Farinha de trigo|farinha|350|10|73|1.2|3|0.5|0|1|0|mercearia|gluten||
farinhamilho|Farinha de milho|polenta,semola de milho|355|7.5|76|2|4|0.6|0|1.8|0|mercearia||hidrato|
maizena|Amido de milho|maizena|350|0.4|86|0.1|0.5|0|0|4|0|mercearia|||
paoralado|Pão ralado||365|12|72|3|4.5|4|1.3|2.2|0|mercearia|gluten||
pao|Pão de mistura|pao,carcaca,baguete|260|8.5|51|1.5|4|2|1.2|2.8|60|padaria|gluten|hidrato|
paoint|Pão integral||240|9.5|41|2.8|7.5|3|1.1|3.5|40|padaria|gluten|hidrato|
broa|Broa de milho|broa|210|5.5|41|1.8|4.5|2|1.2|3|60|padaria|gluten|hidrato|
tortilha|Tortilhas de trigo|tortilha,wrap|300|8|50|7|3|2|1.2|6|60|padaria|gluten|hidrato|
pita|Pão pita|pita|265|9|54|1.2|3|2|1.1|5|65|padaria|gluten|hidrato|
massafolhada|Massa folhada|massa quebrada|390|6|38|24|1.5|2|1|6|0|laticinios|gluten||
batata|Batata|batatas|77|2|17|0.1|2|0.8|0.01|1.3|130|legumes||hidrato|
batatadoce|Batata-doce|batata doce|86|1.6|20|0.1|3|4.2|0.1|1.8|200|legumes||hidrato|
grao|Grão-de-bico cozido|grao de bico,grao|130|7.5|18|2.5|6|0.8|0.4|2.4|0|mercearia||legum|
feijao|Feijão cozido|feijao,feijao encarnado,feijao preto,feijao branco,feijao frade,feijao manteiga|110|7.5|17|0.6|6.5|0.6|0.4|2.2|0|mercearia||legum|
lentilhas|Lentilhas secas|lentilha|340|24|52|1.5|11|2|0.02|3.5|0|mercearia||legum|
ervilhas|Ervilhas|ervilha|78|5.5|11|0.5|5|4|0.01|2.3|0|congelados||legum|
edamame|Edamame|favas,fava|120|11|7|5|5|2|0.02|5|0|congelados|soja|legum|
hummus|Húmus|hummus|240|7.5|13|17|5|1|1|8|0|laticinios|sesamo|legum|
cebola|Cebola|cebolas,cebola roxa,chalota|40|1.1|8.5|0.1|1.7|4.5|0.01|1.3|120|legumes||veg|
cebolapo|Cebola em pó||340|10|70|1|15|7|0.2|20|0|temperos|||cebola
alho|Alho|dente de alho,alhos|140|6|30|0.5|2|1|0.04|6|5|legumes|||
alhopo|Alho em pó||330|16|65|0.7|9|2|0.15|20|0|temperos|||alho
alhofrances|Alho-francês|alho frances|35|1.5|6.5|0.3|2.5|3|0.03|2|200|legumes||veg|
tomate|Tomate|tomates,tomate cereja|20|0.9|3.5|0.2|1.3|2.6|0.01|2.2|120|legumes||veg|
tomatepelado|Tomate pelado em lata|tomate pelado,tomate triturado,polpa de tomate,passata,molho de tomate|25|1.2|4|0.2|1.2|3.8|0.2|2|0|mercearia||veg|tomate
concentrado|Concentrado de tomate||85|4.5|16|0.4|4|12|0.3|6|0|mercearia|||tomate
cenoura|Cenoura|cenouras|40|0.9|8|0.2|2.8|4.7|0.15|1.1|80|legumes||veg|
courgette|Curgete|courgette,curgetes|18|1.3|2.5|0.3|1|2.2|0.01|1.9|250|legumes||veg|
beringela|Beringela||25|1|3.5|0.2|3|3|0|2.3|280|legumes||veg|
pimento|Pimento|pimentos,pimento vermelho,pimento verde|28|1|5|0.3|2|4|0.01|2.9|160|legumes||veg|
pepino|Pepino||14|0.7|2.2|0.1|0.7|1.7|0.01|1.7|250|legumes||veg|
alface|Alface|salada,rucula,mistura de folhas|15|1.3|1.8|0.2|1.4|0.8|0.03|5|200|legumes||veg|
espinafres|Espinafres|espinafre|23|2.8|1.5|0.4|2.3|0.4|0.15|5|0|legumes||veg|
brocolos|Brócolos|brocolo|34|2.8|4|0.4|2.7|1.6|0.05|2.6|350|legumes||veg|
couveflor|Couve-flor|couve flor|25|2|3|0.3|2.1|1.9|0.05|2.3|700|legumes||veg|
couve|Couve|couve portuguesa,couve lombarda,couve galega,repolho,grelos,caldo verde|27|2.2|3.5|0.3|3|2.5|0.04|1.8|0|legumes||veg|
feijaoverde|Feijão-verde|feijao verde|30|1.9|4.5|0.2|3|2.5|0.01|3.5|0|legumes||veg|
abobora|Abóbora|abobora|26|1|5.5|0.1|1|2.7|0|1.4|0|legumes||veg|
nabo|Nabo||25|0.9|4.8|0.1|1.8|3.8|0.15|1.5|150|legumes||veg|
cogumelos|Cogumelos|cogumelo,champignon|22|3|2.3|0.3|1.2|1.8|0.01|5|15|legumes||veg|
espargos|Espargos|espargo|20|2.2|2|0.1|2.1|1.9|0|8|20|legumes||veg|
milho|Milho doce|milho|85|3|15|1.3|2.5|5|0.4|4|0|mercearia||veg|
beterraba|Beterraba cozida|beterraba|43|1.6|8.5|0.2|2.5|7|0.15|3|100|legumes||veg|
aipo|Aipo||16|0.7|2|0.2|1.6|1.5|0.2|3|40|legumes|aipo|veg|
abacate|Abacate||160|2|2|15|6.5|0.7|0.02|4.5|150|legumes||fruta|
banana|Banana|bananas|90|1.1|20|0.3|2.6|13|0|1.3|110|legumes||fruta|
maca|Maçã|maca,macas|52|0.3|12|0.2|2.4|10|0|1.8|160|legumes||fruta|
pera|Pera|peras|57|0.4|13|0.1|3.1|10|0|2|160|legumes||fruta|
laranja|Laranja|laranjas,tangerina|47|0.9|9.5|0.1|2.4|9|0|1.4|180|legumes||fruta|
limao|Limão|limao,lima|30|0.9|4|0.3|2.5|2.5|0|2|100|legumes|||
morangos|Morangos|morango|32|0.7|5.7|0.3|2|4.9|0|5|15|legumes||fruta|
frutosverm|Frutos vermelhos congelados|frutos vermelhos,mirtilos,framboesas|45|1|8|0.4|4|7|0|7|0|congelados||fruta|
manga|Manga|ananas|60|0.8|13|0.4|1.6|13|0|3.5|300|legumes||fruta|
kiwi|Kiwi||61|1.1|11|0.5|3|9|0|3|80|legumes||fruta|
uvas|Uvas|uva|69|0.7|17|0.2|0.9|16|0|3|0|legumes||fruta|
tamaras|Tâmaras|tamara,passas,uvas passas|285|2.5|67|0.4|7.5|63|0.02|8|10|mercearia||fruta|
azeitonas|Azeitonas|azeitona|145|1|1|15|3|0|3.5|6|4|mercearia|||
nozes|Nozes|noz|670|15|7|65|6.7|2.6|0|13|5|mercearia|frutos secos||
amendoas|Amêndoas|amendoa,amendoas|600|21|7|51|12|4.5|0|12|1.2|mercearia|frutos secos||
caju|Caju||570|18|27|45|3.3|6|0.03|15|0|mercearia|frutos secos||
manteigaamendoim|Manteiga de amendoim|amendoim,amendoins|610|25|13|50|7|6|0.2|8|0|mercearia|amendoim||
sementes|Sementes de chia|chia,linhaca,sementes|460|18|6|31|32|1|0.03|10|0|mercearia|||
sesamo|Sementes de sésamo|sesamo,tahini|590|18|10|50|11|0.5|0.03|10|0|mercearia|sesamo||
azeite|Azeite|oleo,oleo de girassol|895|0|0|99|0|0|0|7.5|0|mercearia|||
vinagre|Vinagre|vinagre balsamico|40|0|6|0|0|6|0.02|3|0|mercearia|||
soja|Molho de soja|shoyu|60|8|6|0.1|0.8|1.5|14|8|0|mercearia|soja,gluten||
mostarda|Mostarda||100|6|7|5|4|3|4|5|0|mercearia|mostarda||
mel|Mel||320|0.4|80|0|0|80|0|8|0|mercearia|||
acucar|Açúcar|acucar amarelo|400|0|100|0|0|100|0|1.3|0|mercearia|||
cacau|Cacau em pó|cacau,chocolate em po|355|20|14|21|30|1|0.05|14|0|mercearia|||
chocolate|Chocolate negro|chocolate|580|8|36|43|11|28|0.02|14|0|mercearia|leite,soja||
leitecoco|Leite de coco||185|1.8|3|18|0|2|0.05|4.5|0|mercearia|||
vinho|Vinho branco|vinho,vinho tinto,cerveja|75|0.1|1.5|0|0|0.6|0|3|0|mercearia|sulfitos||
caldo|Caldo de legumes|caldo de galinha,caldo de carne,caldo de peixe,caldo|5|0.2|0.6|0.2|0|0.2|0.8|1|0|mercearia|aipo||
sal|Sal|flor de sal|0|0|0|0|0|0|99|0.5|0|temperos|||
pimenta|Pimenta-preta|pimenta preta,pimenta|250|10|39|3|25|0.6|0.05|25|0|temperos|||
piripiri|Piripíri|malagueta,chili,piri piri,jalapeno|320|12|30|14|28|8|0.1|25|3|temperos||picante|
paprica|Paprica|colorau,pimentao doce,pimentao fumado|290|14|20|13|35|10|0.1|18|0|temperos|||
cominhos|Cominhos|cominho|375|18|34|22|10|2|0.4|20|0|temperos|||
caril|Caril em pó|caril,curry,acafrao,curcuma,garam masala|325|14|25|14|50|3|0.1|18|0|temperos|mostarda||
oregaos|Orégãos|oregao,tomilho,ervas de provence,louro,alecrim|265|9|25|4|42|4|0.06|25|0|temperos|||
manjericao|Manjericão|manjericao|25|3|1|0.6|1.6|0.3|0|25|0|temperos|||
salsa|Salsa|salsa picada,cebolinho,hortela|36|3|3|0.8|3.3|0.9|0.1|15|0|temperos|||
coentros|Coentros|coentro|23|2|1|0.5|2.8|0.9|0.1|15|0|temperos|||
gengibre|Gengibre||80|1.8|16|0.8|2|1.7|0.03|7|0|legumes|||
canela|Canela||250|4|27|1.2|53|2|0.02|25|0|temperos|||
fermento|Fermento em pó|fermento,bicarbonato|100|0|25|0|0|0|25|10|0|mercearia|||
agua|Água|agua|0|0|0|0|0|0|0|0|0|mercearia|||
`.trim().split('\n');

export const ALIMENTOS = Object.fromEntries(LINHAS.map((l) => {
  const [id, nome, sin, kcal, p, h, g, fibra, acucar, sal, preco, un, seccao, alerg, tipo, de] = l.split('|');
  return [id, {
    id, nome, sinonimos: sin ? sin.split(',') : [],
    kcal: +kcal, proteina: +p, hidratos: +h, gordura: +g, fibra: +fibra, acucar: +acucar, sal: +sal,
    preco: +preco, unidade: +un || 0, seccao, alergenios: alerg ? alerg.split(',') : [], tipo: tipo || '', de: de || '',
  }];
}));

// Gramas por colher de sopa / lata / chávena quando fogem à regra (15 / 240 / 240).
export const MEDIDAS = {
  sopa: { farinha: 8, maizena: 8, aveia: 7, cebola: 10, queijo: 8, parmesao: 6, paoralado: 7, salsa: 4, coentros: 4, manjericao: 3, cacau: 7, sementes: 10, sesamo: 9, azeite: 13, acucar: 13, mel: 20, oregaos: 3, paprica: 7, caril: 7 },
  lata: { atum: 85, milho: 140, grao: 260, feijao: 260, tomatepelado: 400, leitecoco: 400, cogumelos: 180 },
  chavena: { farinha: 125, aveia: 90, arroz: 190, acucar: 200, cuscuz: 180, espinafres: 30 },
};

export const SECCOES = { legumes: 'Fruta e legumes', talho: 'Talho e charcutaria', peixaria: 'Peixaria', laticinios: 'Frescos e laticínios', padaria: 'Padaria', mercearia: 'Mercearia', congelados: 'Congelados', temperos: 'Temperos' };
export const ALERGENIOS = { gluten: 'Glúten', leite: 'Leite', ovo: 'Ovo', peixe: 'Peixe', marisco: 'Marisco', amendoim: 'Amendoim', 'frutos secos': 'Frutos secos', soja: 'Soja', sesamo: 'Sésamo', mostarda: 'Mostarda', aipo: 'Aipo', sulfitos: 'Sulfitos' };
