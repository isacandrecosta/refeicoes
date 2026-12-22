import test from 'node:test';
import assert from 'node:assert/strict';
import { ALIMENTOS } from '../js/alimentos.js';
import { RECEITAS } from '../js/receitas.js';
import { NOMES_COM_PASSOS, escreverPasso } from '../js/passos.js';
import { imagem } from '../js/imagens.js';
import * as M from '../js/motor.js';

const mapa = new Map(RECEITAS.map((r) => [r.id, r]));
const perfil = (x = {}) => ({ ...structuredClone(M.PERFIL_BASE), ...x });
const itens = (plano) => Object.values(plano).flat().flatMap((r) => r.itens);

test('base coerente: ids únicos, alimentos existentes, valores plausíveis', () => {
  assert.equal(mapa.size, RECEITAS.length);
  for (const r of RECEITAS) {
    for (const i of r.ingredientes) assert.ok(ALIMENTOS[i.id] && i.g > 0, `${r.nome}: ${i.id}`);
    assert.ok(M.COZINHAS.includes(r.cozinha), r.cozinha); assert.ok(M.METODOS.includes(r.metodo), r.metodo);
    for (const e of r.energia) assert.ok(M.APARELHOS[e.aparelho]);
    const n = M.nutricao(r); const [min, max] = r.refeicoes.includes('R') ? [230, 900] : [60, 600];
    assert.ok(n.kcal >= min && n.kcal <= max, `${r.nome}: ${Math.round(n.kcal)} kcal`);
    assert.ok(n.sal < 4.5, `${r.nome}: sal ${n.sal.toFixed(1)}`);
  }
  for (const a of Object.values(ALIMENTOS)) { const k = a.proteina * 4 + a.hidratos * 4 + a.gordura * 9 + a.fibra * 2; if (!['vinho', 'canela', 'vinagre'].includes(a.id)) assert.ok(Math.abs(k - a.kcal) <= Math.max(25, a.kcal * 0.2), `${a.nome}: ${k} vs ${a.kcal}`); }
});

test('lê os ingredientes no formato do Pingo Doce', () => {
  const ler = (t) => { const { id, g } = M.lerIngrediente(t); return [id, g]; };
  assert.deepEqual(ler('2 unid. ovo'), ['ovo', 110]);
  assert.deepEqual(ler('10 c. de sopa pão ralado'), ['paoralado', 70]);
  assert.deepEqual(ler('5 lata atum posta natural em conserva Pingo Doce'), ['atum', 425]);
  assert.deepEqual(ler('3 c. de sopa cebola'), ['cebola', 30]);
  assert.deepEqual(ler('3 c. de sopa queijo parmesão ralado Pingo Doce'), ['parmesao', 18]);
  assert.deepEqual(ler('1,5 kg batatas'), ['batata', 1500]);
  assert.deepEqual(ler('1/2 unid. limão'), ['limao', 50]);
  assert.deepEqual(ler('2 dentes de alho'), ['alho', 10]);
  assert.deepEqual(ler('500 kg batatinhas'), ['batata', 500]);
  assert.deepEqual(ler('1 q.b. pimenta'), ['pimenta', 2]);
  assert.deepEqual(ler('q.b. sal'), ['sal', 3]);
  assert.equal(M.lerIngrediente('300 g seitan').id, null);
});

test('não gosto: exclui sempre; derivados só se pedido', () => {
  const sem = M.alimentosExcluidos([{ termo: 'cebolas', derivados: false }]); const com = M.alimentosExcluidos([{ termo: 'Cebola', derivados: true }]);
  assert.ok(sem.has('cebola') && !sem.has('cebolapo')); assert.ok(com.has('cebolapo')); assert.ok(!com.has('alhofrances'));
  for (let s = 0; s < 30; s++) {
    const p = perfil({ naoGosto: [{ termo: 'cebola', derivados: true }, { termo: 'cogumelos', derivados: true }] });
    for (const i of itens(M.gerarPlano(RECEITAS, p, '2026-12-21', 7, { semente: s }))) assert.ok(!mapa.get(i.receita).ingredientes.some((x) => ['cebola', 'cebolapo', 'cogumelos'].includes(x.id)));
  }
});

test('alergias, aparelhos, cozinhas e tempo são respeitados', () => {
  const p = perfil({ alergias: ['gluten', 'leite'], aparelhos: ['fogao'], cozinhas: { portuguesa: 0 }, minutosSemana: 30, minutosFds: 30 });
  for (let s = 0; s < 30; s++) for (const i of itens(M.gerarPlano(RECEITAS, p, '2026-12-21', 7, { semente: s }))) {
    const r = mapa.get(i.receita);
    assert.ok(!r.ingredientes.some((x) => ALIMENTOS[x.id].alergenios.some((a) => p.alergias.includes(a))), r.nome);
    assert.ok(r.minutos <= 30 && r.cozinha !== 'portuguesa' && r.energia.every((e) => e.aparelho === 'fogao'), r.nome);
  }
  const desconhecida = M.prepararReceita({ nome: 'X', ingredientes: ['300 g seitan'] });
  assert.match(M.motivoExclusao(desconhecida, p), /identificar/);
});

test('o plano aproxima-se das calorias e desligar o pequeno-almoço redistribui', () => {
  for (const x of [{}, { sexo: 'm', peso: 85, altura: 182, atividade: 1.6 }, { sexo: 'f', peso: 58, altura: 162, objetivo: 'perder' }, { sopa: 'ambas' }]) {
    const p = perfil(x); const alvo = M.necessidades(p).kcal; let soma = 0; let n = 0;
    for (let s = 0; s < 10; s++) for (const d of Object.values(M.gerarPlano(RECEITAS, p, '2026-12-21', 7, { semente: s }))) { soma += M.totaisDoDia(d, mapa).kcal; n++; }
    assert.ok(Math.abs(soma / n / alvo - 1) < 0.1, `média ${Math.round(soma / n)} vs ${alvo}`);
  }
  const p = perfil(); p.refeicoes.pequeno.ativa = false;
  const partes = M.partesDoDia(p); assert.ok(!partes.some((r) => r.id === 'pequeno')); assert.ok(Math.abs(partes.reduce((s, r) => s + r.parte, 0) - 1) < 1e-9);
});

test('necessidades: sem défice com peso baixo ou menos de 18 anos', () => {
  assert.equal(M.necessidades(perfil({ peso: 48, altura: 170, objetivo: 'perder' })).avisos.length, 1);
  assert.equal(M.necessidades(perfil({ idade: 16, objetivo: 'perder' })).kcal, M.necessidades(perfil({ idade: 16 })).kcal);
});

test('carrinho: soma, desconta a despensa, ignora o que já foi feito', () => {
  const r = { id: 'a', nome: 'A', doses: 2, energia: [{ aparelho: 'forno', min: 50 }], ingredientes: [{ id: 'arroz', g: 200 }, { id: 'ovo', g: 110 }, { id: 'sal', g: 2 }] };
  const m = new Map([['a', r]]); const it = [{ receita: 'a', fator: 1 }];
  const plano = { d1: [{ refeicao: 'jantar', itens: it }], d2: [{ refeicao: 'jantar', itens: it }], d3: [{ refeicao: 'jantar', itens: it, feita: true }] };
  const c = M.carrinho(plano, ['d1', 'd2', 'd3'], m, { pessoas: 2, despensa: { arroz: 150, sal: 'sempre' } });
  const arroz = c.comprar.find((l) => l.id === 'arroz'); assert.equal(arroz.precisa, 400); assert.equal(arroz.comprar, 250); assert.equal(arroz.casa, 150);
  assert.ok(!c.comprar.some((l) => l.id === 'sal') && c.casa.some((l) => l.id === 'sal'));
  assert.ok(Math.abs(c.energia - 2 * 1.4 * 0.2) < 1e-9);
  assert.equal(M.carrinho(plano, ['d1'], m).comprar.find((l) => l.id === 'arroz').comprar, 100);
});

test('eletricidade: forno gasta mais do que fogão e air fryer no mesmo tempo', () => {
  const k = (aparelho) => M.kwh({ energia: [{ aparelho, min: 25 }] }); assert.ok(k('forno') > k('fogao') && k('forno') > k('airfryer'));
});

test('importar: dados do botão, CSV e ligação insegura', () => {
  const r = M.prepararReceita({ name: 'Croquetes de atum', totalTime: 'PT35M', cookTime: 'PT20M', recipeYield: 3, recipeCategory: 'Entradas', recipeIngredient: ['2 unid. ovo', '5 lata atum posta natural em conserva Pingo Doce'], pistas: 'forno', url: 'https://www.pingodoce.pt/receitas/croquetes-de-atum/' });
  assert.equal(r.minutos, 35); assert.deepEqual(r.energia, [{ aparelho: 'forno', min: 20 }]); assert.equal(r.doses, 3); assert.ok(M.nutricao(r).proteina > 30);
  assert.equal(M.prepararReceita({ nome: 'X', ingredientes: ['1 ovo'], url: 'javascript:alert(1)' }).url, '');
  const [c] = M.lerCsv('nome;refeicoes;minutos;doses;ingredientes;passos\r\n"Arroz; simples";R;20;2;160 g arroz|1 c. de sopa azeite;Coze|Serve\r\n');
  const rc = M.prepararReceita(c); assert.equal(rc.nome, 'Arroz; simples'); assert.equal(rc.ingredientes[1].g, 13); assert.equal(rc.passos.length, 2);
});

test('sobras: o almoço repete o jantar anterior', () => {
  const pl = M.gerarPlano(RECEITAS, perfil({ sobras: true }), '2026-12-21', 3, { semente: 4 }); const de = (d, r) => pl[d].find((x) => x.refeicao === r).itens.at(-1);
  assert.equal(de('2026-12-22', 'almoco').receita, de('2026-12-21', 'jantar').receita); assert.ok(de('2026-12-22', 'almoco').sobra);
});

test('preparação: detalhada, sem marcas por preencher e com todos os ingredientes', () => {
  const norm = (x) => M.normalizar(x).replace(/[,.\/]/g, ' '); const erros = [];
  const extra = { atum: ['atum'], coxafrango: ['frango'], frutosverm: ['frutos vermelhos'], lulas: ['lulas'], couve: ['couve', 'grelos'], paoint: ['pao'], pao: ['pao'], tomatepelado: ['tomate pelado'], alhopo: ['alho em po'], massa: ['massa'], picada: ['carne picada'], arborio: ['arroz'], noodles: ['noodles'], bebidaveg: ['bebida de aveia'], sementes: ['chia'], soja: ['molho de soja'], limao: ['limao'], grego: ['iogurte grego'], fresco: ['queijo fresco'], caldo: ['caldo'], ameijoa: ['ameijoas'] };
  for (const r of RECEITAS) {
    const texto = r.passos.map((p) => escreverPasso(p, r, 1)); const tudo = norm(texto.join(' '));
    if (r.passos.length < (r.minutos <= 5 ? 3 : 5)) erros.push(`${r.nome}: só ${r.passos.length} passos`);
    for (const p of texto) if (/[{}[\]|=*]|undefined|NaN|ingrediente principal|  | [.,]/.test(p) || !/[.!)]$/.test(p)) erros.push(`${r.nome}: «${p}»`);
    for (const i of r.ingredientes) { const a = ALIMENTOS[i.id]; if (!(extra[i.id] ?? [a.nome.replace(/\(.*?\)/g, ''), ...a.sinonimos]).some((s) => tudo.includes(norm(s).replace(/s$/, '')))) erros.push(`${r.nome}: falta ${a.nome}`); }
  }
  assert.deepEqual(erros, []); assert.equal(NOMES_COM_PASSOS.length, new Set(NOMES_COM_PASSOS).size);
  const r = mapa.get('risoto-de-cogumelos'); assert.match(escreverPasso('{arborio} e {arborio*2}', r, 1), /^80 g e 160 ml$/);
});

test('balanço do dia: só diz que é equilibrado quando cumpre tudo', () => {
  const p = perfil(); let bons = 0; let n = 0;
  for (let s = 0; s < 20; s++) for (const d of Object.values(M.gerarPlano(RECEITAS, p, '2026-12-21', 7, { semente: s }))) {
    const b = M.balanco(p, d, mapa); const t = M.totaisDoDia(d, mapa); n++; assert.ok(b.porque.length + b.melhorar.length >= 5);
    if (b.nivel === 'bom') { bons++; assert.ok(t.legumes >= 400 && t.fibra >= 25 && t.sal <= 5); } else assert.ok(b.melhorar.length);
  }
  console.log(`dias equilibrados: ${bons} de ${n}`);
  assert.equal(M.balanco(p, [], mapa).nivel, 'melhorar');
  assert.deepEqual(M.agua(perfil({ sexo: 'f' })), { litros: 1.6, copos: 6, refeicoes: 4, entre: 2 }); assert.ok(M.agua(perfil({ sexo: 'm', atividade: 1.6 })).litros === 2.5);
  for (let i = 0; i < 12; i++) assert.equal(new Set(M.dicas(M.somarDias('2026-12-21', i))).size, 2);
});

test('imagens: todas as receitas têm desenho válido, sempre igual, também as importadas', () => {
  const imp = M.prepararReceita({ nome: 'Coisa <b>nova</b>', ingredientes: ['300 g seitan', '2 ovos'] });
  for (const r of [...RECEITAS, imp]) { const s = imagem(r); assert.match(s, /^<svg [\s\S]+<\/svg>$/); assert.ok(!/NaN|undefined|Infinity|style=|<b>/.test(s), r.nome); assert.equal(imagem(structuredClone(r)), s); }
  assert.ok(!imagem(mapa.get('hamburguer-caseiro-de-peru-picado')).includes('#cc4327'), 'hambúrguer desenhado como piza');
});
