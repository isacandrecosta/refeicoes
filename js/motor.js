// Regras e contas da app. Sem ecrã e sem internet, para poder ser testado à parte.
import { ALIMENTOS, MEDIDAS } from './alimentos.js';

export const normalizar = (t) => String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9,.\/]+/g, ' ').trim();
const singular = (p) => (p.length > 3 ? p.replace(/oes$|aes$/, 'ao').replace(/s$/, '').replace(/^(batat|cenour|cebol|tomat)(inha|inho)$/, (_, b) => ({ batat: 'batata', cenour: 'cenoura', cebol: 'cebola', tomat: 'tomate' })[b] ?? p) : p);
const palavras = (t) => normalizar(t).replace(/[,.\/]/g, ' ').split(/\s+/).filter(Boolean).map(singular);
const contem = (texto, termo) => termo.length > 0 && ` ${texto.join(' ')} `.includes(` ${termo.join(' ')} `);

const INDICE = Object.values(ALIMENTOS)
  .flatMap((a) => [a.nome.replace(/\(.*?\)/g, ''), ...a.sinonimos].map((n) => ({ id: a.id, termo: palavras(n) })))
  .sort((x, y) => y.termo.join(' ').length - x.termo.join(' ').length);

/** O alimento cujo nome mais comprido aparece no texto, ou null. */
export function encontrarAlimento(texto) {
  const t = palavras(texto);
  return INDICE.find((i) => contem(t, i.termo))?.id ?? null;
}

const UNIDADES = [
  [/^(kg|quilos?)\b\.?/, 'g', 1000], [/^(g|gr|gramas?)\b\.?/, 'g', 1], [/^(ml)\b\.?/, 'g', 1], [/^(cl)\b\.?/, 'g', 10], [/^(dl)\b\.?/, 'g', 100], [/^(l|litros?)\b\.?/, 'g', 1000],
  [/^(c\.?|colher(es)?) ?(de )?sopa\b/, 'sopa', 15], [/^(c\.?|colher(es)?) ?(de )?cha\b/, 'cha', 5], [/^(c\.?|colher(es)?) ?(de )?(cafe|sobremesa)\b/, 'cafe', 3],
  [/^(chavenas?|copos?)( de cha)?\b/, 'chavena', 240], [/^latas?\b/, 'lata', 240], [/^frascos?\b/, 'lata', 300], [/^(emb|embalagem|embalagens|pacotes?)\b\.?/, 'embalagem', 250],
  [/^dentes?\b/, 'peso', 5], [/^fatias?\b/, 'peso', 30], [/^folhas?\b/, 'peso', 3], [/^(ramos?|molhos?|raminhos?)\b/, 'peso', 20], [/^pitadas?\b/, 'peso', 0.5], [/^fios?\b/, 'peso', 8],
  [/^(postas?|lombos?|files?|filetes?|bifes?|medalh(ao|oes))\b/, 'unid', 150], [/^(unid(ade)?s?|un)\b\.?/, 'unid', 100],
];

function lerNumero(t) {
  let m = t.match(/^(\d+) (\d+)\/(\d+)/); if (m) return [+m[1] + m[2] / m[3], m[0].length];
  m = t.match(/^(\d+)\/(\d+)/); if (m) return [m[1] / m[2], m[0].length];
  m = t.match(/^(\d+(?:[.,]\d+)?)/); if (m) return [+m[1].replace(',', '.'), m[0].length];
  return [null, 0];
}

/** "2 c. de sopa azeite" → { texto, id, g }. id null = alimento desconhecido (a pessoa escolhe). */
export function lerIngrediente(texto) {
  const id = encontrarAlimento(texto);
  let t = normalizar(String(texto).replace(/½/g, ' 1/2').replace(/¼/g, ' 1/4').replace(/¾/g, ' 3/4'));
  const [n, usado] = lerNumero(t);
  t = t.slice(usado).trim();
  if (n === null || /^q\.? ?b\b/.test(t)) return { texto, id, g: /q\.? ?b/.test(t) ? (id === 'sal' ? 3 : 2) : ALIMENTOS[id]?.unidade || 5, estimado: true };
  const un = UNIDADES.find(([re]) => re.test(t));
  const a = ALIMENTOS[id];
  if (!un) return { texto, id, g: Math.round(n * (a?.unidade || (a?.seccao === 'temperos' ? 2 : 100))), estimado: !a?.unidade };
  const [, tipo, gr] = un;
  if (gr === 1000 && n >= 50) return { texto, id, g: n, estimado: true }; // gralha: "500 kg" quer dizer 500 g
  let porUn = gr;
  if (tipo === 'sopa') porUn = MEDIDAS.sopa[id] ?? 15;
  if (tipo === 'cha') porUn = (MEDIDAS.sopa[id] ?? 15) / 3;
  if (tipo === 'cafe') porUn = (MEDIDAS.sopa[id] ?? 15) / 6;
  if (tipo === 'lata') porUn = MEDIDAS.lata[id] ?? gr;
  if (tipo === 'chavena') porUn = MEDIDAS.chavena[id] ?? gr;
  if (tipo === 'unid') porUn = a?.unidade || gr;
  return { texto, id, g: Math.round(n * porUn * 10) / 10, estimado: ['embalagem', 'lata'].includes(tipo) };
}

// ---------- Receitas: nutrição, custo, energia ----------
export const APARELHOS = { fogao: 'Fogão', forno: 'Forno', airfryer: 'Air fryer', microondas: 'Micro-ondas', robot: 'Robot de cozinha' };
// Consumo médio aproximado durante o uso (kW) e minutos de pré-aquecimento.
const CONSUMO = { fogao: [1.2, 0], forno: [1.4, 10], airfryer: [1.1, 3], microondas: [1.2, 0], robot: [0.8, 0] };
const NUTRIENTES = ['kcal', 'proteina', 'hidratos', 'gordura', 'fibra', 'acucar', 'sal'];

export const precoDe = (id, precos = {}) => precos[id] ?? ALIMENTOS[id]?.preco ?? 0;

export function nutricao(receita) {
  const t = Object.fromEntries(NUTRIENTES.map((n) => [n, 0]));
  let legumes = 0; let desconhecidos = 0;
  for (const i of receita.ingredientes) {
    const a = ALIMENTOS[i.id];
    if (!a) { desconhecidos++; continue; }
    for (const n of NUTRIENTES) t[n] += (a[n] * i.g) / 100;
    if (['veg', 'fruta', 'legum'].includes(a.tipo)) legumes += i.g;
  }
  for (const n of NUTRIENTES) t[n] /= receita.doses;
  return { ...t, legumes: legumes / receita.doses, desconhecidos };
}

export function kwh(receita) {
  return (receita.energia ?? []).reduce((s, e) => { const [kw, pre] = CONSUMO[e.aparelho] ?? [0, 0]; return s + (kw * (e.min + pre)) / 60; }, 0);
}

/** Custo da receita inteira: ingredientes usados + eletricidade. */
export function custo(receita, precos = {}, eurKwh = 0.2) {
  const ingredientes = receita.ingredientes.reduce((s, i) => s + (precoDe(i.id, precos) * i.g) / 1000, 0);
  const energia = kwh(receita) * eurKwh;
  return { ingredientes, energia, total: ingredientes + energia, porDose: (ingredientes + energia) / receita.doses };
}

/** Avaliação simples por dose: verde / amarelo / vermelho, com razões. */
export function avaliar(receita) {
  const n = nutricao(receita); const bom = []; const mau = [];
  const refeicao = receita.refeicoes.includes('R');
  if (n.fibra >= (refeicao ? 7 : 4)) bom.push('rica em fibra'); else if (refeicao && n.fibra < 4) mau.push('pouca fibra');
  if (n.proteina >= (refeicao ? 22 : 10)) bom.push('boa proteína'); else if (refeicao && n.proteina < 12) mau.push('pouca proteína');
  if (n.legumes >= 150) bom.push('muitos legumes ou fruta'); else if (refeicao && n.legumes < 80) mau.push('poucos legumes');
  if (n.sal > 2.3) mau.push('salgada');
  if (n.acucar > 25 && !receita.ingredientes.some((i) => ALIMENTOS[i.id]?.tipo === 'fruta')) mau.push('muito açúcar');
  if (n.kcal > 0 && (n.gordura * 9) / n.kcal > 0.5) mau.push('bastante gordura');
  const cor = mau.length === 0 ? 'verde' : mau.length > bom.length ? 'vermelho' : 'amarelo';
  return { cor, bom, mau };
}

export function tipoPrincipal(receita) {
  const pesos = { vermelha: 0, ave: 0, peixe: 0, ovo: 0, legum: 0 };
  for (const i of receita.ingredientes) { const a = ALIMENTOS[i.id]; if (a && a.tipo in pesos) pesos[a.tipo] += a.proteina * i.g; }
  const [t, v] = Object.entries(pesos).sort((x, y) => y[1] - x[1])[0];
  return v > 0 ? t : 'outro';
}

// ---------- Perfil ----------
export const REFEICOES = [
  { id: 'pequeno', nome: 'Pequeno-almoço', cod: 'P', peso: 20 }, { id: 'manha', nome: 'Lanche da manhã', cod: 'L', peso: 8 },
  { id: 'almoco', nome: 'Almoço', cod: 'R', peso: 35 }, { id: 'lanche', nome: 'Lanche da tarde', cod: 'L', peso: 12 },
  { id: 'jantar', nome: 'Jantar', cod: 'R', peso: 30 }, { id: 'ceia', nome: 'Ceia', cod: 'L', peso: 6 },
];
export const COZINHAS = ['portuguesa', 'italiana', 'grega', 'mediterrânica', 'mexicana', 'chinesa', 'japonesa', 'tailandesa', 'indiana', 'árabe', 'marroquina', 'americana', 'nórdica', 'internacional'];
export const METODOS = ['cozido', 'estufado', 'salteado', 'grelhado', 'assado', 'air fryer', 'micro-ondas', 'robot', 'cru'];

export const PERFIL_BASE = {
  nome: '', sexo: '', idade: 35, peso: 70, altura: 170, atividade: 1.4, objetivo: 'manter', pessoas: 1,
  refeicoes: { pequeno: { ativa: true, hora: '08:00' }, manha: { ativa: false, hora: '10:30' }, almoco: { ativa: true, hora: '13:00' }, lanche: { ativa: true, hora: '16:30' }, jantar: { ativa: true, hora: '20:00' }, ceia: { ativa: false, hora: '22:30' } },
  naoGosto: [], alergias: [], cozinhas: {}, aparelhos: Object.keys(APARELHOS).filter((a) => a !== 'robot'), metodosNao: [],
  picante: true, minutosSemana: 40, minutosFds: 75, sopa: 'nao', sobras: false, eurKwh: 0.2,
};

/** Necessidades diárias (Mifflin-St Jeor). São estimativas para adultos, não aconselhamento médico. */
export function necessidades(p) {
  const base = 10 * p.peso + 6.25 * p.altura - 5 * p.idade + (p.sexo === 'm' ? 5 : p.sexo === 'f' ? -161 : -78);
  const imc = p.peso / (p.altura / 100) ** 2;
  const avisos = [];
  let fator = p.objetivo === 'perder' ? 0.85 : p.objetivo === 'ganhar' ? 1.1 : 1;
  if (p.objetivo === 'perder' && imc < 18.5) { fator = 1; avisos.push('O teu peso já está abaixo do intervalo habitual para a tua altura. O plano mantém as calorias em vez de as reduzir; fala com um profissional de saúde.'); }
  if (p.idade < 18) { fator = 1; avisos.push('Estas contas são para adultos. Antes dos 18 anos, segue a orientação de um profissional de saúde.'); }
  const kcal = Math.max(p.sexo === 'm' ? 1500 : 1300, Math.round((base * p.atividade * fator) / 10) * 10);
  const pesoRef = Math.min(p.peso, 25 * (p.altura / 100) ** 2);
  return { kcal, proteina: Math.round(pesoRef * (p.objetivo === 'manter' ? 1.2 : 1.6)), fibra: 25, sal: 5, imc, avisos };
}

/** Alimentos excluídos por um "não gosto". derivados = também cebola em pó, etc. */
export function alimentosExcluidos(naoGosto) {
  const fora = new Set();
  for (const x of naoGosto) {
    const termo = palavras(x.termo);
    for (const a of Object.values(ALIMENTOS)) {
      if (a.de) continue;
      if ([a.nome, ...a.sinonimos].some((n) => contem(palavras(n), termo))) fora.add(a.id);
    }
    for (const a of Object.values(ALIMENTOS)) {
      if (!a.de) continue;
      const direto = [a.nome, ...a.sinonimos].some((n) => palavras(n).join(' ') === termo.join(' '));
      if (direto || (x.derivados && fora.has(a.de))) fora.add(a.id);
    }
  }
  return fora;
}

/** null se a receita serve; senão, a razão. */
export function motivoExclusao(r, p, excluidos = alimentosExcluidos(p.naoGosto)) {
  for (const i of r.ingredientes) {
    const a = ALIMENTOS[i.id];
    if (excluidos.has(i.id)) return `tem ${a.nome.toLowerCase()}`;
    const al = a?.alergenios.find((x) => p.alergias.includes(x));
    if (al) return `alergénio: ${al}`;
    if (!a && p.alergias.length) return 'tem ingredientes por identificar';
    if (!a && p.naoGosto.some((x) => contem(palavras(i.texto), palavras(x.termo)))) return 'tem algo de que não gostas';
    if (a?.tipo === 'picante' && !p.picante) return 'é picante';
  }
  if (p.cozinhas[r.cozinha] === 0) return `cozinha ${r.cozinha}`;
  if (p.metodosNao.includes(r.metodo)) return `é ${r.metodo}`;
  const falta = r.energia.find((e) => !p.aparelhos.includes(e.aparelho));
  if (falta) return `precisa de ${APARELHOS[falta.aparelho].toLowerCase()}`;
  return null;
}

// ---------- Plano ----------
export function aleatorio(semente) { let s = semente >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const dataIso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const somarDias = (iso, n) => { const [a, m, d] = iso.split('-').map(Number); return dataIso(new Date(a, m - 1, d + n)); };
const eFds = (iso) => { const [a, m, d] = iso.split('-').map(Number); return [0, 6].includes(new Date(a, m - 1, d).getDay()); };

export function partesDoDia(p) {
  const ativas = REFEICOES.filter((r) => p.refeicoes[r.id]?.ativa);
  const total = ativas.reduce((s, r) => s + r.peso, 0) || 1;
  return ativas.map((r) => ({ ...r, hora: p.refeicoes[r.id].hora, parte: r.peso / total })).sort((x, y) => x.hora.localeCompare(y.hora));
}

/** Quantas doses-base comer para chegar às calorias pretendidas (arredondado a 5%). */
export const fatorPorcao = (receita, kcalAlvo) => { const k = nutricao(receita).kcal; return k ? Math.round(Math.min(1.8, Math.max(0.6, kcalAlvo / k)) * 20) / 20 : 1; };

export function candidatas(receitas, p, cod, dia) {
  const ex = alimentosExcluidos(p.naoGosto); const max = eFds(dia) ? p.minutosFds : p.minutosSemana;
  return receitas.filter((r) => r.refeicoes.includes(cod) && !motivoExclusao(r, p, ex) && r.minutos <= max);
}

function escolher(lista, ctx) {
  let melhor = null; let nota = -Infinity;
  for (const r of lista) {
    const usos = ctx.usos[r.id] ?? 0; let i = ctx.info.get(r); if (!i) ctx.info.set(r, i = { tipo: tipoPrincipal(r), n: nutricao(r), cor: avaliar(r).cor }); const { tipo, n } = i;
    let s = ctx.rnd() * 3 + (ctx.p.cozinhas[r.cozinha] ?? 1) * 1.2 - usos * 5 + (ctx.gostos[r.id] ?? 0) * 3;
    s += { verde: 1.2, amarelo: 0.3, vermelho: -1 }[i.cor];
    if (ctx.alvo) { const f = ctx.alvo / n.kcal; if (f > 1.8 || f < 0.6) s -= 3; }
    if (r.refeicoes.includes('R')) {
      const c = ctx.tipos;
      if (tipo === ctx.anterior) s -= 2;
      if (tipo === 'peixe' && (c.peixe ?? 0) < 3) s += 1.2;
      if (tipo === 'legum' && (c.legum ?? 0) < 3) s += 1.2;
      if (tipo === 'vermelha' && (c.vermelha ?? 0) >= 2) s -= 3;
    }
    if (s > nota) { nota = s; melhor = r; }
  }
  return melhor;
}

const contexto = (p, semente, gostos) => ({ p, rnd: aleatorio(semente), gostos: gostos ?? {}, usos: {}, tipos: {}, anterior: '', info: new Map() });
const registar = (ctx, r, principal) => { ctx.usos[r.id] = (ctx.usos[r.id] ?? 0) + 1; if (principal) { const t = tipoPrincipal(r); ctx.tipos[t] = (ctx.tipos[t] ?? 0) + 1; ctx.anterior = t; } };

const TENTATIVAS = 8;
/** Plano: { [data]: [{ refeicao, itens: [{ receita, fator, sobra? }] }] }. Para cada dia compara várias hipóteses e fica com a mais equilibrada. */
export function gerarPlano(receitas, p, inicio, dias = 7, { semente = 1, gostos } = {}) {
  const alvo = necessidades(p); const partes = partesDoDia(p); let ctx = contexto(p, semente, gostos); const plano = {}; const mapa = new Map(receitas.map((r) => [r.id, r]));
  let jantarAnterior = null;
  for (let d = 0; d < dias; d++) {
    const dia = somarDias(inicio, d); const porCod = {}; const lista = (cod) => (porCod[cod] ??= candidatas(receitas, p, cod, dia)); let melhor = null;
    for (let k = 0; k < TENTATIVAS && melhor?.falhas !== 0; k++) {
      const c = { ...ctx, usos: { ...ctx.usos }, tipos: { ...ctx.tipos } }; let jantar = null;
      const refs = partes.map((ref) => {
        const itens = []; let resto = alvo.kcal * ref.parte;
        if (ref.cod === 'R' && (p.sopa === ref.id || p.sopa === 'ambas')) {
          const s = escolher(lista('S'), { ...c, alvo: 0 });
          if (s) { registar(c, s, false); itens.push({ receita: s.id, fator: 1 }); resto -= nutricao(s).kcal; }
        }
        const sobra = p.sobras && ref.id === 'almoco' && jantarAnterior;
        const r = sobra ? jantarAnterior : escolher(lista(ref.cod), { ...c, alvo: resto });
        if (r) {
          if (!sobra) registar(c, r, ref.cod === 'R');
          itens.push({ receita: r.id, fator: fatorPorcao(r, resto), ...(sobra ? { sobra: true } : {}) });
          if (ref.id === 'jantar') jantar = r;
        }
        return { refeicao: ref.id, itens };
      });
      const { falhas } = balanco(p, refs, mapa);
      if (!melhor || falhas < melhor.falhas) melhor = { refs, falhas, c, jantar };
    }
    plano[dia] = melhor.refs; ctx = melhor.c; jantarAnterior = melhor.jantar ?? jantarAnterior;
  }
  return plano;
}

/** Até n alternativas para um prato já planeado, das melhores para as piores. */
export function alternativas(receitas, p, cod, dia, atual, kcalAlvo, { semente = 1, gostos, n = 6 } = {}) {
  let lista = candidatas(receitas, p, cod, dia).filter((r) => r.id !== atual); const ctx = { ...contexto(p, semente, gostos), alvo: cod === 'S' ? 0 : kcalAlvo }; const saida = [];
  while (saida.length < n && lista.length) { const r = escolher(lista, ctx); saida.push(r); ctx.usos[r.id] = 1; lista = lista.filter((x) => x !== r); }
  return saida;
}

export function totaisDoDia(refeicoes, mapa) {
  const t = { kcal: 0, proteina: 0, hidratos: 0, gordura: 0, fibra: 0, acucar: 0, sal: 0, legumes: 0 };
  for (const r of refeicoes ?? []) for (const i of r.itens) { const rec = mapa.get(i.receita); if (!rec) continue; const n = nutricao(rec); for (const k of Object.keys(t)) t[k] += n[k] * i.fator; }
  return t;
}

// ---------- Carrinho ----------
/** Gramas de cada alimento para uma refeição: a minha porção + uma dose por cada outra pessoa. */
export function gramasDoItem(receita, fator, pessoas = 1) {
  const doses = fator + Math.max(0, pessoas - 1); const g = {};
  receita.ingredientes.forEach((i) => { const k = i.id ?? `?${i.texto}`; g[k] = (g[k] ?? 0) + (i.g * doses) / receita.doses; });
  return g;
}

/** Junta os ingredientes dos dias escolhidos e desconta o que há em casa. despensa: { id: gramas | 'sempre' } */
export function carrinho(plano, dias, mapa, { pessoas = 1, despensa = {}, precos = {}, eurKwh = 0.2 } = {}) {
  const linhas = {}; let energia = 0;
  for (const d of dias) for (const ref of plano[d] ?? []) {
    if (ref.feita) continue; // já cozinhada: os ingredientes já foram gastos
    for (const it of ref.itens) {
      const r = mapa.get(it.receita); if (!r) continue;
      if (!it.sobra) energia += kwh(r) * eurKwh;
      for (const [id, g] of Object.entries(gramasDoItem(r, it.fator, pessoas))) {
        if (id === 'agua') continue;
        const l = (linhas[id] ??= { id, nome: ALIMENTOS[id]?.nome ?? id.slice(1), seccao: ALIMENTOS[id]?.seccao ?? 'mercearia', precisa: 0, receitas: new Set() });
        l.precisa += g; l.receitas.add(r.nome);
      }
    }
  }
  const lista = Object.values(linhas).map((l) => {
    const tem = despensa[l.id]; const casa = tem === 'sempre' ? l.precisa : Math.min(l.precisa, tem ?? 0);
    const comprar = Math.max(0, l.precisa - casa);
    return { ...l, receitas: [...l.receitas], casa, comprar, sempre: tem === 'sempre', custo: (comprar * precoDe(l.id, precos)) / 1000, custoUsado: (l.precisa * precoDe(l.id, precos)) / 1000 };
  }).sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
  return { comprar: lista.filter((l) => l.comprar >= 0.5), casa: lista.filter((l) => l.casa > 0), custo: lista.reduce((s, l) => s + l.custo, 0), custoUsado: lista.reduce((s, l) => s + l.custoUsado, 0), energia };
}

export function quantidade(id, g) {
  const a = ALIMENTOS[id]; const peso = g >= 1000 ? `${(g / 1000).toLocaleString('pt-PT', { maximumFractionDigits: 2 })} kg` : g < 5 ? 'um pouco' : `${Math.round(g < 50 ? g : g / 5) * (g < 50 ? 1 : 5)} g`;
  if (a?.unidade >= 40 && a.seccao !== 'talho' && a.seccao !== 'peixaria') { const n = Math.ceil((g / a.unidade) * 2 - 0.1) / 2; return `${n.toLocaleString('pt-PT')} un. (${peso})`; }
  return peso;
}

// ---------- Sugestões e balanço do dia ----------
/** Água a beber por dia (litros e copos de 250 ml). Parte da referência europeia (EFSA): 2 l para mulheres e 2,5 l para homens, em que a comida já dá cerca de 20%. */
export function agua(p) {
  const litros = Math.round(({ f: 1.6, m: 2 }[p.sexo] ?? 1.8) * 10 + (p.atividade >= 1.6 ? 5 : 0)) / 10;
  const copos = Math.round(litros / 0.25); const refeicoes = partesDoDia(p).length;
  return { litros, copos, refeicoes: Math.min(copos, refeicoes), entre: Math.max(0, copos - refeicoes) };
}

const n0 = (v) => Math.round(v).toLocaleString('pt-PT');
/** Porque é que o dia é (ou não é) equilibrado: { nivel: 'bom' | 'quase' | 'melhorar', porque, melhorar }. Só conta o que está no plano. */
export function balanco(p, refeicoes, mapa) {
  const alvo = necessidades(p); const t = totaisDoDia(refeicoes, mapa); const porque = []; const melhorar = [];
  if (!t.kcal) return { nivel: 'melhorar', falhas: 5, porque, melhorar: ['Este dia ainda não tem receitas.'] };
  const rs = refeicoes.flatMap((r) => r.itens).map((i) => mapa.get(i.receita)).filter(Boolean); const ids = new Set(rs.flatMap((r) => r.ingredientes.map((i) => i.id)));
  const tipos = new Set(rs.map(tipoPrincipal)); let falhas = 0;
  const ver = (ok, sim, nao) => { if (ok) porque.push(sim); else { falhas++; melhorar.push(nao); } };
  ver(t.legumes >= 400, `tem ${n0(t.legumes)} g de fruta, legumes e leguminosas, acima dos 400 g recomendados`, `Tens ${n0(t.legumes)} g de fruta, legumes e leguminosas. Para chegar aos 400 g, junta uma salada, uma sopa ou uma peça de fruta.`);
  ver(t.fibra >= alvo.fibra, `tem ${n0(t.fibra)} g de fibra, que ajuda o intestino e dá saciedade`, `A fibra fica em ${n0(t.fibra)} g, abaixo dos ${alvo.fibra} g. Come fruta com casca ou troca para pão, massa ou arroz integral.`);
  ver(t.proteina >= alvo.proteina * 0.9, `tem ${n0(t.proteina)} g de proteína, o suficiente para manter os músculos`, `A proteína fica em ${n0(t.proteina)} g, abaixo dos ${alvo.proteina} g do teu objetivo. Um skyr, um ovo ou leguminosas ajudam.`);
  ver(t.sal <= alvo.sal, `o sal fica em ${t.sal.toLocaleString('pt-PT', { maximumFractionDigits: 1 })} g, dentro do máximo de ${alvo.sal} g`, `O sal chega a ${t.sal.toLocaleString('pt-PT', { maximumFractionDigits: 1 })} g e o máximo é ${alvo.sal} g. Tempera com limão, alho e ervas.`);
  const desvio = t.kcal / alvo.kcal - 1;
  ver(Math.abs(desvio) <= 0.12, `as calorias (${n0(t.kcal)}) ficam perto da tua estimativa (${n0(alvo.kcal)})`, desvio > 0 ? `São ${n0(t.kcal)} kcal, acima da tua estimativa de ${n0(alvo.kcal)}. Troca um dos pratos por um mais leve.` : `São ${n0(t.kcal)} kcal, abaixo da tua estimativa de ${n0(alvo.kcal)}. Junta um lanche ou aumenta uma porção.`);
  if (tipos.has('peixe')) porque.push('inclui peixe'); if (tipos.has('legum')) porque.push('inclui um prato com proteína vegetal');
  const verdes = [...ids].filter((id) => ['veg', 'fruta', 'legum'].includes(ALIMENTOS[id]?.tipo)).length; if (verdes >= 7) porque.push(`junta ${verdes} vegetais e frutas diferentes, com vitaminas variadas`);
  if (tipos.has('vermelha') && rs.filter((r) => tipoPrincipal(r) === 'vermelha').length > 1) melhorar.push('Há carne vermelha em duas refeições. Troca uma por peixe, aves ou leguminosas.');
  const desconhecidos = rs.some((r) => nutricao(r).desconhecidos); if (desconhecidos) melhorar.push('Há receitas com ingredientes por identificar, por isso estas contas estão incompletas.');
  return { nivel: falhas === 0 && !desconhecidos ? 'bom' : falhas <= 2 ? 'quase' : 'melhorar', falhas, porque, melhorar };
}

/** Duas sugestões gerais, diferentes de dia para dia. */
export function dicas(dia) {
  const gerais = ['Se comeres pão, prefere integral ou de mistura.', 'Enche metade do prato com legumes, um quarto com proteína e um quarto com hidratos.', 'Come devagar: a sensação de saciedade demora cerca de 20 minutos a chegar.', 'Deixa a fruta à vista e as bolachas fora dela.', 'Uma caminhada curta depois de comer ajuda a digestão e a glicemia.', 'Cozinha a dobrar uma vez por semana e congela.', 'Prefere água a sumos e refrigerantes.', 'Levanta-te uns minutos por cada hora sentado.', 'Prova antes de juntar sal: o limão e as ervas também dão sabor.', 'Tenta jantar pelo menos duas horas antes de te deitares.'];
  const k = Math.round(Date.parse(`${dia}T00:00:00Z`) / 864e5); return [gerais[k % 10], gerais[(k + 5) % 10]];
}

// ---------- Importação ----------
const minutosIso = (t) => { const m = String(t ?? '').match(/PT(?:(\d+)H)?(?:(\d+)M)?/); return m ? (+m[1] || 0) * 60 + (+m[2] || 0) : 0; };
const urlSegura = (u) => (/^https:\/\//i.test(u ?? '') ? u : '');
const lista = (x) => (Array.isArray(x) ? x : String(x ?? '').split(/\n|;/)).map((s) => String(s).trim()).filter(Boolean);

/** Aceita o que o botão "Guardar na app" copia, uma receita em JSON (schema.org) ou no formato da app. */
export function prepararReceita(x) {
  const nome = String(x.nome ?? x.name ?? '').trim(); const textos = lista(x.ingredientes ?? x.recipeIngredient);
  if (!nome || !textos.length) throw new Error('A receita precisa de um nome e de ingredientes.');
  const texto = normalizar(`${nome} ${x.pistas ?? ''}`); const minutos = +x.minutos || minutosIso(x.totalTime) || 30;
  const categoria = normalizar(x.categoria ?? x.recipeCategory ?? '');
  const refeicoes = x.refeicoes ? lista(x.refeicoes).map((r) => r.toUpperCase()).filter((r) => 'PLRS'.includes(r)) : /sopa|creme/.test(categoria) || /^(sopa|creme|caldo|canja)/.test(texto) ? ['S'] : /pequeno|lanche|sobremesa|bolo|doce|entrada|snack/.test(categoria) ? ['L'] : ['R'];
  const conf = Math.max(5, minutosIso(x.cookTime) || Math.round(minutos * 0.6));
  const aparelho = /air ?fryer/.test(texto) ? 'airfryer' : /\bforno\b|assad/.test(texto) ? 'forno' : /micro ?ondas/.test(texto) ? 'microondas' : /sem cozer|salada|batido/.test(texto) ? null : 'fogao';
  const metodo = METODOS.includes(x.metodo) ? x.metodo : { airfryer: 'air fryer', forno: 'assado', microondas: 'micro-ondas', fogao: /grelh/.test(texto) ? 'grelhado' : /salte/.test(texto) ? 'salteado' : /estuf/.test(texto) ? 'estufado' : 'cozido' }[aparelho] ?? 'cru';
  return {
    id: `minha-${normalizar(nome).replace(/[^a-z0-9]+/g, '-')}`, nome, minha: true, url: urlSegura(x.url),
    cozinha: COZINHAS.find((c) => normalizar(c) === normalizar(x.cozinha ?? x.recipeCuisine)) ?? 'internacional',
    refeicoes: refeicoes.length ? refeicoes : ['R'], minutos, doses: Math.max(1, parseInt(x.doses ?? x.recipeYield, 10) || 4), metodo,
    energia: aparelho ? [{ aparelho, min: conf }] : [], passos: lista(x.passos), ingredientes: textos.map(lerIngrediente),
  };
}

/** CSV com ; (guardar no Excel como CSV). Colunas: nome;cozinha;refeicoes;minutos;doses;metodo;ingredientes;passos;url. Separar ingredientes e passos com | */
export function lerCsv(texto) {
  const linhas = []; let campo = ''; let linha = []; let aspas = false; const t = texto.replace(/^\uFEFF/, '');
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (aspas) { if (c === '"' && t[i + 1] === '"') { campo += '"'; i++; } else if (c === '"') aspas = false; else campo += c; } else if (c === '"') aspas = true; else if (c === ';') { linha.push(campo); campo = ''; } else if (c === '\n') { linha.push(campo.replace(/\r$/, '')); linhas.push(linha); linha = []; campo = ''; } else campo += c;
  }
  if (campo || linha.length) { linha.push(campo.replace(/\r$/, '')); linhas.push(linha); }
  const [cab, ...resto] = linhas; const chaves = (cab ?? []).map((c) => normalizar(c));
  return resto.filter((l) => l.some((c) => c.trim())).map((l) => {
    const o = Object.fromEntries(chaves.map((k, i) => [k, (l[i] ?? '').trim()]));
    return { ...o, refeicoes: o.refeicoes ? o.refeicoes.split(/[|, ]+/) : undefined, ingredientes: (o.ingredientes ?? '').split('|'), passos: (o.passos ?? '').split('|') };
  });
}
