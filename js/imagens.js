// Desenha uma imagem de cada prato a partir dos seus ingredientes. Sem fotografias nem internet: serve também para receitas importadas.
import { ALIMENTOS } from './alimentos.js';
import { aleatorio } from './motor.js';

const n = (v) => Math.round(v * 10) / 10;
const elipse = (x, y, rx, ry, cor, op) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${cor}"${op ? ` opacity="${op}"` : ''}/>`;
const bola = (x, y, r, cor, op) => elipse(x, y, r, r, cor, op);
const ret = (x, y, w, h, r, cor, op) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${cor}"${op ? ` opacity="${op}"` : ''}/>`;
const via = (d, cor, op) => `<path d="${d}" fill="${cor}"${op ? ` opacity="${op}"` : ''}/>`;
const risco = (d, cor, w, op) => `<path d="${d}" fill="none" stroke="${cor}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${op ? ` opacity="${op}"` : ''}/>`;

// ---------- Peças (centradas em 0,0; cerca de 20 de largura) ----------
const cubo = (c, topo) => () => ret(-7, -6, 14, 13, 2.5, c) + ret(-7, -6, 14, 9, 2.5, topo);
const rodela = (fora, dentro, miolo = '') => () => bola(0, 0, 9, fora) + bola(0, 0, 7.4, dentro) + miolo;
const grao = (r, c, luz = '#fff') => () => bola(0, 0, r, c) + bola(-r * 0.3, -r * 0.35, r * 0.3, luz, 0.5);
const folha = (c, veia) => () => via('M-12 2C-9-9 5-11 13-3 8 8-4 11-12 2Z', c) + risco('M-10 1.5Q0-3 10-2.5M-3-1l3-4M2-2l2 5', veia, 1);
const erva = (c) => () => via('M0 0C-6-1-7-7-3-8 1-9 2-4 0 0ZM0 0C1-6 7-8 8-4 9 0 4 1 0 0ZM0 0C5 2 4 8 0 7-4 6-3 2 0 0Z', c);
const tira = (c, luz, marca) => () => ret(-13, -5, 26, 10, 4.5, c) + ret(-11, -4, 22, 3.5, 1.7, luz, 0.6) + (marca ? risco('M-7-4l3 8M0-4l3 8M7-4l3 8', marca, 1.6, 0.6) : '');
const filete = (c, luz, linha) => () => via('M-26 4C-25-11-8-14 8-12 22-10 28-3 26 5 22 13-22 15-26 4Z', c) + via('M-22 1C-20-8-6-10 8-9 18-8 22-4 21-1 8-4-10-4-22 1Z', luz, 0.55) + risco('M-14-8q3 9-1 18M-3-11q4 11 0 23M9-11q4 11 0 22M19-7q2 7-1 14', linha, 1.4, 0.75);
const peixe = (c, ventre) => () => via('M-28 0C-16-13 10-13 20-2L32-10Q29 0 32 10L20 2C10 13-16 13-28 0Z', c) + via('M-25 2C-14 11 8 11 18 3 4 6-12 6-25 2Z', ventre, 0.8) + bola(-19, -2, 1.7, '#222') + risco('M-12-7q4 7 0 14M-4-6l6 11M4-6l6 10', '#4c5a60', 1.1, 0.5);
const camarao = () => risco('M8-7C-3-11-11-4-9 3-7 9 1 10 6 7', '#f08a68', 7) + risco('M8-7C-3-11-11-4-9 3-7 9 1 10 6 7', '#ffc2a6', 2.4, 0.8) + risco('M-1-12l1 5M-9-6l4 3M-11 3l4-1M-4 11l1-4', '#cf5f41', 1.2) + via('M6 7l8-1-4 7Z', '#dd6a4a');
const floreto = (c, claro, pe) => () => ret(-2.5, 1, 5, 10, 2, pe) + bola(-6, -1, 5.5, c) + bola(6, -1, 5.5, c) + bola(0, -5, 7, c) + bola(-4, -5, 2.4, claro, 0.7) + bola(3, -7, 2.4, claro, 0.7) + bola(6, -2, 1.8, claro, 0.7) + bola(-1, -1, 2, claro, 0.5);
const curva = (c, luz) => () => risco('M-11 4Q0-9 11 3', c, 5.5) + risco('M-10 2.5Q0-9 9 1', luz, 1.3, 0.7);
const vara = (c, ponta) => () => risco('M-19 0H13', c, 4.6) + via('M11-3.6Q20-3 22 0 20 3 11 3.6Z', ponta) + risco('M-8-1l3 1.6M1-1l3 1.6', ponta, 1.2);
const cogumelo = () => via('M-10 0C-10-12 10-12 10 0 10 3 5 2 3 1V8Q0 10-3 8V1C-5 2-10 3-10 0Z', '#c49a6c') + via('M-7-1C-7-8 7-8 7-1 4 0 2-1 1.6 0V6H-1.6V0C-2-1-4 0-7-1Z', '#f3e4cd');
const chourico = () => bola(0, 0, 8, '#8e2a1d') + bola(0, 0, 6.6, '#bf4630') + bola(-2, -2, 1.3, '#f0c3ae') + bola(3, 1, 1.5, '#f0c3ae') + bola(-1, 3, 1, '#f0c3ae');
const lula = () => `<circle r="7.5" fill="none" stroke="#f3e6da" stroke-width="5"/>` + risco('M-6-5A8 8 0 0 1 3-7.6', '#fff', 1.6) + risco('M7 4A8 8 0 0 1-2 8', '#d9bfae', 1.4);
const ameijoa = () => via('M-11 5C-11-9 11-9 11 5 4 9-4 9-11 5Z', '#9b8772') + via('M-8 4C-8-5 8-5 8 4 3 6-3 6-8 4Z', '#e9ddca') + elipse(0, 3, 4.5, 2.4, '#eda85a');
const picada = () => bola(-5, 1, 4, '#7a4630') + bola(1, -3, 4.4, '#8f563b') + bola(5, 3, 3.6, '#74412c') + bola(-1, 4, 3.4, '#9b6246') + bola(0, -4, 1.4, '#c08a69', 0.7);
const coxa = () => ret(12, -2.5, 18, 5, 2.5, '#f3e8d6') + bola(30, -3, 3.4, '#f3e8d6') + bola(30, 3, 3.4, '#f3e8d6') + via('M-20 0C-20-15 2-17 15-4 17 0 15 4 15 4 2 17-20 15-20 0Z', '#b3642b') + via('M-15-3C-13-11 0-12 9-5 0-7-8-6-15-3Z', '#e39a55', 0.8);
const bife = () => via('M-24 2C-26-12-8-15 6-13 22-12 28-2 22 7 14 16-22 15-24 2Z', '#6f3825') + via('M-19 0C-19-9-6-11 6-10 17-9 21-3 18 0 6-4-8-4-19 0Z', '#94543a', 0.7) + risco('M-14-9l8 21M-3-12l8 24M8-12l7 20', '#3f1d12', 2, 0.55);
const peito = () => via('M-23 3C-24-10-8-14 8-12 22-10 27 0 20 7 10 14-21 14-23 3Z', '#d99b56') + via('M-18 0C-17-8-4-10 8-8 17-7 20-2 17 0 4-4-8-4-18 0Z', '#f3cd92', 0.8) + risco('M-13-8l7 19M-2-11l7 22M9-10l6 17', '#8a4f22', 2, 0.6);
const lasca = () => via('M-12 2C-10-7 2-9 11-5 13 2 5 8-4 7Z', '#f7f1e6') + risco('M-7-2q5 3 5 8M0-6q5 4 5 11', '#d8cdb8', 1.3);
const ovoCozido = () => elipse(0, 0, 9, 10.5, '#fffdf7') + bola(0, 1, 5.4, '#f3a623') + bola(-1.6, -0.6, 1.6, '#ffd77a', 0.8);
const ovoEstrelado = () => via('M-19 3C-23-9-9-16 0-14 12-17 23-7 19 4 17 15 3 14-3 15-12 16-18 11-19 3Z', '#fffdf6') + risco('M-17 5C-14 13-6 14 0 13', '#e8dcc0', 1.6) + bola(1, -1, 7.4, '#f5a81c') + bola(-1.5, -3.6, 2.2, '#ffe093', 0.9);
const noz = () => via('M-7 0C-8-6-2-8 0-5 2-8 8-6 7 0 8 6 2 8 0 5-2 8-8 6-7 0Z', '#b07a45') + risco('M0-5V5M-4-3q2 3 0 6M4-3q-2 3 0 6', '#7f5226', 1.1);
const amendoa = () => via('M-9 0C-5-7 5-6 9 0 5 6-5 7-9 0Z', '#b06c34') + risco('M-6 0Q0-3 6 0M-5 2Q0 1 5 2', '#8a4f22', 0.9);
const gomo = (c, luz) => () => via('M-11-3Q0-9 11-3 8 9 0 9-8 9-11-3Z', c) + via('M-7-2Q0-6 7-2 5 5 0 5-5 5-7-2Z', luz, 0.7);
const triangulo = (c, luz) => () => via('M-14 9L0-13 14 9Q0 14-14 9Z', c) + via('M-9 6L0-8 9 6Q0 9-9 6Z', luz, 0.6);

const SEMENTES_TOM = bola(-3, -2.5, 1.8, '#f6b27d') + bola(3, -2.5, 1.8, '#f6b27d') + bola(0, 3.4, 1.8, '#f6b27d');
const RAIOS = risco('M0-6V6M-6 0H6M-4-4l8 8M4-4l-8 8', '#fff', 0.9, 0.8);
// id: [desenho, gramas por peça, tamanho]
const PECAS = {
  frango: [tira('#d99b56', '#f6d6a4', '#9a5c2b'), 22, 1], peru: [tira('#dba868', '#f7deb5', '#9a5c2b'), 22, 1], porco: [tira('#c98a5e', '#eec4a0', '#8a4f30'), 22, 1], vaca: [tira('#7d4029', '#a9684a', '#48200f'), 22, 1], borrego: [tira('#84472f', '#b07355', '#4c2414'), 22, 1],
  picada: [picada, 16, 0.95], coxafrango: [coxa, 160, 1], chourico: [chourico, 4, 0.75], fiambre: [cubo('#e08f8b', '#f4b7b1'), 14, 0.7], bacon: [tira('#b5473a', '#f1c4b0'), 15, 0.8], presunto: [tira('#a83b38', '#efb3a4'), 15, 0.9],
  salmao: [filete('#f08a5d', '#ffb78e', '#fff0e2'), 140, 1.15], salmaofumado: [filete('#f2805a', '#ffb08c', '#ffe4d3'), 25, 0.85], pescada: [filete('#eee4d3', '#fffaf0', '#cfc2ab'), 140, 1.1], bacalhau: [lasca, 25, 1], dourada: [peixe('#9aa7ab', '#e7ecec'), 220, 1.4], sardinha: [peixe('#6f8794', '#dfe6e8'), 60, 1.05], atum: [() => via('M-10 3C-9-7 3-8 10-4 11 4 3 8-5 7Z', '#cfa58a') + risco('M-6 0q4 2 5 6M0-4q5 3 5 9', '#a87b61', 1.2), 14, 0.9],
  camarao: [camarao, 20, 0.95], polvo: [() => risco('M-10 5Q-6-9 3-5 11-1 5 5', '#a4485b', 6) + bola(-7, 0, 1.2, '#f3cfd2') + bola(-1, -5, 1.2, '#f3cfd2') + bola(6, -1, 1.2, '#f3cfd2'), 20, 1], lulas: [lula, 18, 0.95], ameijoa: [ameijoa, 20, 0.9], ovo: [ovoCozido, 28, 1],
  tofu: [cubo('#dcb777', '#f8e9c4'), 18, 1], halloumi: [tira('#e3bd6c', '#fbeec4', '#a86d2b'), 22, 1], feta: [cubo('#dfddd2', '#fffefa'), 9, 0.68], mozarela: [() => bola(0, 0, 8, '#ece7da') + bola(-1, -1, 6.6, '#fffdf6'), 18, 0.9], fresco: [cubo('#e4e0d4', '#fffefb'), 12, 0.8], queijo: [cubo('#e0a436', '#f9d06f'), 8, 0.7], parmesao: [() => ret(-5, -1.5, 10, 3, 1, '#f5dc9a'), 3, 0.8],
  batata: [cubo('#d9a94a', '#f6d98a'), 32, 1], batatadoce: [cubo('#c9601f', '#f08f42'), 32, 1], abobora: [cubo('#d9731a', '#f7a23e'), 30, 0.95], grao: [grao(4.6, '#ddb574'), 13, 0.9], feijao: [() => via('M-7 0C-7-6 6-6 7 0 7 5 3 5 1 3-2 5-7 5-7 0Z', '#7f3029') + elipse(-2, -2, 2.4, 1, '#c98078', 0.7), 13, 0.85], lentilhas: [grao(3.2, '#a5793f'), 6, 0.85], ervilhas: [grao(4.4, '#6fae3c'), 8, 0.85], edamame: [() => elipse(0, 0, 6.4, 4.4, '#86bf4d') + elipse(-1.5, -1.5, 2.6, 1.1, '#cdeaa0', 0.8), 8, 0.9], milho: [() => ret(-3.6, -3.6, 7.2, 7.2, 2.4, '#f4c531') + ret(-2.4, -2.6, 3, 2.4, 1, '#ffe88f'), 7, 0.85],
  hummus: [() => via('M-15 2C-16-10 14-12 15 1 14 11-13 12-15 2Z', '#dfbf86') + risco('M-8 1C-7-6 7-7 7 0 6 5-3 5-3 1', '#c49b58', 1.7) + bola(2, 0, 1.8, '#c8862a'), 50, 1.1],
  cebola: [() => risco('M-9 4Q0-9 9 4', '#d9a7c4', 2.6) + risco('M-6 6Q0-3 6 6', '#f2dbe8', 2), 22, 0.85], tomate: [rodela('#cf3325', '#ea5b41', SEMENTES_TOM), 28, 0.95], cenoura: [rodela('#e0701b', '#f79439', bola(0, 0, 2.6, '#fbb565')), 14, 0.72], courgette: [rodela('#4f8b3a', '#dfe9b4', RAIOS), 25, 0.9], beringela: [rodela('#4b2a57', '#dcc79d', bola(-2, 2, 1, '#a88a58') + bola(3, -1, 1, '#a88a58') + bola(-1, -3, 1, '#a88a58')), 30, 1.1], pimento: [curva('#d43a2a', '#ff9d86'), 16, 0.95], pepino: [rodela('#4d9443', '#dcefc4', bola(0, 0, 3.4, '#c5e2a6')), 14, 0.85], alface: [folha('#7dba4b', '#c4e39a'), 9, 1.15], espinafres: [folha('#3f8439', '#8dc07c'), 14, 0.95], brocolos: [floreto('#3f8a3c', '#83c26c', '#a9cd84'), 22, 1], couveflor: [floreto('#efe6cf', '#fffdf4', '#d9e3b4'), 24, 1], couve: [folha('#4e8f43', '#a9d191'), 16, 1], feijaoverde: [curva('#549640', '#a7d38a'), 9, 0.95], cogumelos: [cogumelo, 16, 0.95], espargos: [vara('#79a94c', '#4d7c35'), 20, 1], alhofrances: [rodela('#a9cf7d', '#e6f2ca', `<circle r="4" fill="none" stroke="#b9d793" stroke-width="1.2"/>`), 20, 0.75], aipo: [curva('#a9cf7d', '#e2f1c8'), 15, 0.7],
  abacate: [() => via('M-13 0C-12-9 6-11 12-3 14 3 9 8 2 8-6 9-13 6-13 0Z', '#5d8a33') + via('M-10 0C-9-6 5-8 9-2 11 2 7 5 1 5-5 6-10 4-10 0Z', '#dbe38f'), 24, 1], banana: [rodela('#e8c65a', '#fdf0b8', bola(0, 0, 1.2, '#b99335') + bola(2.6, 1.6, 0.9, '#b99335') + bola(-2.6, 1.6, 0.9, '#b99335')), 13, 0.85], maca: [gomo('#c9342e', '#fdf3cf'), 20, 0.95], pera: [gomo('#a9b63c', '#fdf8dc'), 20, 0.95], laranja: [gomo('#ee8a1d', '#ffc062'), 20, 0.95], morangos: [() => via('M0 11C-10 5-11-6-5-8Q0-10 5-8C11-6 10 5 0 11Z', '#dc2f33') + via('M-6-8Q0-13 6-8 0-5-6-8Z', '#5da03d') + bola(-3, -2, 0.9, '#fbd58a') + bola(3, -2, 0.9, '#fbd58a') + bola(0, 3, 0.9, '#fbd58a'), 18, 0.9], frutosverm: [() => bola(0, 0, 5.6, '#4a4f93') + bola(-1.6, -2, 1.5, '#a5aade', 0.8) + bola(0.6, 0.6, 1.4, '#2c2f63'), 11, 0.95], manga: [cubo('#e8921c', '#ffc249'), 16, 0.8], kiwi: [rodela('#7d6331', '#9cc53d', bola(0, 0, 2.6, '#f3f7d2') + [0, 1, 2, 3, 4, 5, 6, 7].map((k) => bola(Math.cos(k * 0.785) * 4.6, Math.sin(k * 0.785) * 4.6, 0.8, '#2b2b18')).join('')), 16, 1], uvas: [grao(6.4, '#7a3f7d'), 12, 0.95], tamaras: [() => elipse(0, 0, 10, 6, '#6d3a1f') + elipse(-2, -2, 5, 1.6, '#a8693f', 0.8), 8, 1.1], limao: [rodela('#e6c21f', '#fbf0a3', RAIOS), 18, 0.85],
  azeitonas: [() => elipse(0, 0, 5.4, 4.4, '#3d3a2c') + bola(1.4, 0, 1.3, '#8c8463'), 6, 0.85], nozes: [noz, 4, 0.8], amendoas: [amendoa, 2.6, 0.75], caju: [curva('#e6cc98', '#fbeccb'), 3, 0.6], granola: [() => bola(-3, 0, 3, '#c98f45') + bola(2, -2, 2.6, '#a86c2c') + bola(2, 3, 2.4, '#dcb06a'), 3.4, 0.9],
  pao: [triangulo('#b87832', '#f0d29b'), 35, 1.05], paoint: [triangulo('#8d5a2b', '#cfa066'), 35, 1.05], pita: [triangulo('#d3a25a', '#f5deaf'), 32, 1.15], broa: [cubo('#c78c2c', '#ecc25a'), 25, 0.9],
  salsa: [erva('#4c9a3a'), 1.6, 0.6], coentros: [erva('#59a544'), 1.6, 0.6], manjericao: [erva('#3f8f3a'), 1.4, 0.85], sesamo: [() => elipse(0, 0, 2.2, 1.3, '#f6e6bd'), 0.6, 1], sementes: [() => elipse(0, 0, 1.4, 1, '#4b4a48'), 1.6, 1],
};
const GRANDES = new Set(['salmao', 'pescada', 'dourada', 'sardinha', 'coxafrango']);
const FINAIS = new Set(['salsa', 'coentros', 'manjericao', 'sesamo', 'feta', 'parmesao', 'azeitonas', 'nozes', 'amendoas', 'sementes', 'granola']);
const HIDRATO = { arroz: ['#f1ead9', '#fffdf6', 'bago'], arborio: ['#efdfb2', '#fdf4d8', 'bago'], arrozint: ['#c9a673', '#e5cb9e', 'bago'], cuscuz: ['#e3bd66', '#f8dc97', 'ponto'], quinoa: ['#dcc596', '#f7ebcb', 'ponto'], bulgur: ['#c79a58', '#e6c78e', 'ponto'], farinhamilho: ['#eebd42', '#ffdc7c', 'liso'], massa: ['#e9c46d', '#fbe3a1', 'fio'], massaint: ['#b98a4e', '#dcb57c', 'fio'], noodles: ['#eadcb8', '#fbf4df', 'fio'] };
const AROMAS = new Set(['cebola', 'aipo', 'alhofrances', 'limao']);

// ---------- Ajudas de composição ----------
const semente = (t) => [...t].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
const peca = (id, x, y, rot, esc = 1) => { const p = PECAS[id]; if (!p) return ''; return `<g transform="translate(${n(x)} ${n(y)}) rotate(${Math.round(rot)}) scale(${n(p[2] * esc * 10) / 10})">${elipse(1, 3, 9, 7, '#000', 0.13)}${p[0]()}</g>`; };

function contexto(r) {
  const rnd = aleatorio(semente(r.id)); const g = (id) => r.ingredientes.filter((i) => i.id === id).reduce((s, i) => s + i.g, 0) / r.doses;
  return { r, rnd, g, tem: (...ids) => ids.some((id) => g(id) > 0), entre: (a, b) => a + (b - a) * rnd() };
}
const quantas = (c, id, max = 9) => Math.max(1, Math.min(max, Math.round((c.g(id) / PECAS[id][1]) * (GRANDES.has(id) ? 1 : 1.4))));
const visiveis = (c, fora = []) => c.r.ingredientes.filter((i) => PECAS[i.id] && !fora.includes(i.id)).map((i) => i.id);

/** Espalha peças numa elipse, misturadas, sem ficarem amontoadas. */
function espalhar(c, ids, cx, cy, rx, ry, { max = 7, esc = 1, total = 40 } = {}) {
  const fila = ids.flatMap((id) => Array.from({ length: quantas(c, id, max) }, (_, k) => ({ id, o: FINAIS.has(id) ? 2 + c.rnd() : GRANDES.has(id) ? 1.5 : (k + c.rnd()) / quantas(c, id, max) }))).sort((a, b) => a.o - b.o).slice(0, total);
  const normais = fila.length; const volta = c.rnd() * 6.28;
  return fila.map((f, k) => { const raio = Math.sqrt(((k * 0.7548777 + 0.3) % 1) * 0.95 + 0.01); const ang = volta + k * 0.5698403 * 6.28319; const p = GRANDES.has(f.id) ? 0.25 : raio; return peca(f.id, cx + Math.cos(ang) * rx * p, cy + Math.sin(ang) * ry * p, GRANDES.has(f.id) ? c.entre(-25, 5) : c.rnd() * 360, normais > 30 ? esc * 0.9 : esc); }).join('');
}

function textura(c, [base, luz, tipo], cx, cy, rx, ry) {
  let s = elipse(cx, cy + 2, rx, ry, '#000', 0.12) + elipse(cx, cy, rx, ry, base);
  if (tipo === 'liso') return s + elipse(cx - rx * 0.2, cy - ry * 0.25, rx * 0.6, ry * 0.5, luz, 0.6);
  if (tipo === 'fio') { for (let k = 0; k < 17; k++) { const a = c.rnd() * 6.28; const q = Math.sqrt(c.rnd()) * 0.62; const x = cx + Math.cos(a) * rx * q; const y = cy + Math.sin(a) * ry * q; const w = rx * c.entre(0.22, 0.36); const h = ry * c.entre(0.2, 0.34) * (c.rnd() < 0.5 ? -1 : 1); s += risco(`M${n(x - w)} ${n(y)}C${n(x - w / 2)} ${n(y - h * 1.5)} ${n(x + w / 2)} ${n(y + h * 1.5)} ${n(x + w)} ${n(y)}`, k % 3 ? luz : '#c99a40', 2.6, k % 3 ? 0.95 : 0.55); } return s; }
  for (let k = 0; k < 70; k++) { const q = Math.sqrt((k + 0.5) / 70) * 0.95; const a = k * 2.39996; const x = cx + Math.cos(a) * rx * q; const y = cy + Math.sin(a) * ry * q; s += tipo === 'bago' ? `<ellipse cx="${n(x)}" cy="${n(y)}" rx="3.1" ry="1.3" fill="${k % 4 ? luz : '#d9cfb8'}" transform="rotate(${Math.round(c.rnd() * 180)} ${n(x)} ${n(y)})"/>` : bola(x, y, 1.5, k % 4 ? luz : '#a97f3e'); }
  return s;
}

const FUNDOS = [['#e7d9c3', '#dccbb0'], ['#d5e0d3', '#c5d4c3'], ['#dbe1e8', '#cbd4de'], ['#eddccf', '#e2cbb9'], ['#e6e1d2', '#d8d1bd']];
const fundo = (c) => { const [a, b] = FUNDOS[Math.floor(c.rnd() * FUNDOS.length)]; return `<rect width="200" height="150" fill="${a}"/>${risco('M-10 34L210 12M-10 84L210 62M-10 134L210 112', b, 1.6)}`; };
const prato = () => elipse(100, 83, 80, 61, '#000', 0.16) + elipse(100, 77, 80, 61, '#fbfaf6') + `<ellipse cx="100" cy="77" rx="79" ry="60" fill="none" stroke="#dcd8cc" stroke-width="1.4"/>` + elipse(100, 77, 62, 46, '#efece3') + elipse(100, 78, 61, 45, '#f8f6f0');
const TACAS = ['#3f6f73', '#c96f4a', '#5b6f9c', '#7d8b57', '#f4f0e6'];
const taca = (c, recheio) => { const cor = TACAS[Math.floor(c.rnd() * TACAS.length)]; return elipse(100, 86, 72, 57, '#000', 0.18) + elipse(100, 78, 72, 57, cor) + elipse(100, 77, 66, 51.5, '#fff', 0.28) + elipse(100, 78, 63, 49, '#000', 0.18) + elipse(100, 79, 61, 47, recheio); };
const brilho = elipse(74, 56, 20, 6, '#fff', 0.25);

function molho(c) {
  const verm = c.tem('tomatepelado'); const coco = c.tem('leitecoco'); const caril = c.tem('caril');
  if (coco && verm) return '#d9843c'; if (coco) return caril ? '#e6b54f' : '#eee0c2'; if (caril) return '#cf8127';
  if (verm) return c.tem('picada', 'cominhos', 'feijao', 'paprica') ? '#a93a22' : '#c8432a';
  if (c.tem('manteigaamendoim')) return '#bd803c'; if (c.tem('soja')) return '#8b4f25'; return null;
}

// ---------- Tipos de prato ----------
const fatiaPao = (cor, miolo, x, y, e = 1) => `<g transform="translate(${x} ${y}) scale(${e})">${via('M-34 22V-12C-46-34-14-40 0-34 14-40 46-34 34-12V22Q34 28 28 28H-28Q-34 28-34 22Z', '#000', 0.14).replace('<path', '<path transform="translate(2 4)"')}${via('M-34 22V-12C-46-34-14-40 0-34 14-40 46-34 34-12V22Q34 28 28 28H-28Q-34 28-34 22Z', cor)}${via('M-29 20V-12C-38-29-12-34 0-29 12-34 38-29 29-12V20Q29 23 25 23H-25Q-29 23-29 20Z', miolo)}</g>`;

const DESENHOS = {
  copo(c) {
    const camadas = /batido/i.test(c.r.nome); const fr = visiveis(c, ['sementes', 'nozes']).filter((id) => ALIMENTOS[id].tipo === 'fruta'); const corFruta = { banana: '#f3e2a6', morangos: '#ee9aa0', manga: '#f8c668', frutosverm: '#a792c9', kiwi: '#b9d482', pera: '#e8e6b4' }[fr[0]] ?? '#f0dfc0';
    let s = elipse(100, 134, 44, 7, '#000', 0.18) + via('M66 26H134L127 126Q126 133 118 133H82Q74 133 73 126Z', '#fff', 0.75);
    s += via('M69.500 42H130.500L125 124Q124 129 118 129H82Q76 129 75 124Z', camadas ? corFruta : '#f4ecdc');
    if (camadas) { s += elipse(100, 42, 30.500, 6, '#fff', 0.55); for (let k = 0; k < 9; k++) s += bola(c.entre(80, 120), c.entre(55, 120), c.entre(0.8, 1.8), '#fff', 0.5); s += `<rect x="108" y="4" width="6" height="42" rx="3" fill="#cf5b45" transform="rotate(14 111 25)"/>` + fr.slice(0, 1).map((id) => peca(id, 75, 30, -15, 1.4)).join(''); } else {
      for (let k = 0; k < 46; k++) s += elipse(c.entre(78, 122), c.entre(64, 122), 1.5, 1.1, k % 3 ? '#57524b' : '#c9ab78', 0.75);
      s += espalhar(c, fr, 100, 44, 26, 10, { max: 8, esc: 1 });
    }
    return s + via('M72 30H79L84 124H79Z', '#fff', 0.45);
  },
  sopa(c) {
    const cor = c.tem('abobora') ? '#ec9a35' : c.tem('espinafres') ? '#6f9f45' : c.tem('lentilhas') ? '#c9702c' : c.tem('tomatepelado') ? '#cf5a30' : c.tem('chourico') ? '#cfd08c' : c.tem('feijao') ? '#c79a66' : '#e6c46a';
    const inteiros = c.tem('chourico') ? ['couve', 'chourico'] : c.tem('massa') ? ['feijao', 'cenoura', 'courgette'] : c.tem('feijao') ? ['feijao', 'couve'] : c.tem('lentilhas') ? ['lentilhas', 'cenoura'] : [];
    let s = taca(c, cor) + brilho + espalhar(c, inteiros, 102, 82, 46, 32, { max: 7, esc: 0.85 });
    if (!inteiros.length) { s += risco('M66 84C78 60 122 62 124 82 124 98 88 98 90 84 92 76 108 76 108 84', '#fff6e0', 3.4, 0.7) + Object.keys({ a: 1, b: 1, c: 1 }).map((_, k) => `<g transform="translate(${98 + k * 7} ${80 - (k % 2) * 5}) rotate(${k * 70}) scale(.8)">${erva('#4c9a3a')()}</g>`).join(''); }
    return s;
  },
  doce(c) { // iogurtes e papas
    const papas = c.tem('aveia'); const frutas = visiveis(c, ['sementes']); let s = taca(c, papas ? '#e6d3ae' : '#fffdf8');
    if (papas) for (let k = 0; k < 40; k++) s += elipse(c.entre(56, 144), c.entre(48, 110), 3.4, 2.2, k % 2 ? '#f3e6c9' : '#cdb487', 0.7); else s += risco('M62 84C74 58 128 60 130 82 130 102 86 102 88 86 90 78 108 78 108 86', '#e9e4d8', 3.4);
    s += espalhar(c, frutas, 100, 78, 44, 31, { max: 10, esc: 1.1 });
    if (c.tem('canela')) for (let k = 0; k < 30; k++) s += bola(100 + c.entre(-32, 32), 78 + c.entre(-22, 22), 0.9, '#8a4b20', 0.75);
    return s;
  },
  fruta(c) { return prato() + espalhar(c, visiveis(c), 100, 77, 46, 32, { max: 10, esc: 1.35 }) + (c.tem('manteigaamendoim') ? [0, 1, 2, 3].map((k) => bola(80 + k * 14, 74 + (k % 2) * 10, 4, '#b9742f')).join('') : ''); },
  tosta(c) {
    const integral = c.tem('paoint'); const [a, b] = integral ? ['#8d5a2b', '#d6aa70'] : ['#b87832', '#f3d9a6']; let s = prato();
    for (const [x, y, k] of [[72, 74, 0], [130, 82, 1]]) {
      s += fatiaPao(a, b, x, y, 0.86);
      if (c.tem('abacate')) s += via(`M${x - 24} ${y + 14}C${x - 30} ${y - 26} ${x + 26} ${y - 28} ${x + 24} ${y + 12}Q${x} ${y + 22} ${x - 24} ${y + 14}Z`, '#a9c257') + risco(`M${x - 14} ${y + 2}q12-10 26-2M${x - 12} ${y + 10}q12-8 22-2`, '#d9e48f', 3);
      if (/mexido/i.test(c.r.nome)) { for (let j = 0; j < 15; j++) s += bola(x + c.entre(-19, 19), y + c.entre(-18, 14), c.entre(4, 7), j % 2 ? '#f8cf55' : '#fde28e'); continue; }
      if (c.tem('fiambre')) { s += k ? via(`M${x - 24} ${y + 12}L${x - 22} ${y - 20}H${x + 24}L${x + 22} ${y + 12}Z`, '#f9d06f') : via(`M${x - 25} ${y + 10}C${x - 28} ${y - 26} ${x + 26} ${y - 26} ${x + 25} ${y + 10}Q${x} ${y + 20} ${x - 25} ${y + 10}Z`, '#eda39d') + risco(`M${x - 16} ${y - 4}q16-12 32 0`, '#f8cdc7', 3); s += peca('alface', x + 14, y + 14, 20, 1.1); continue; }
      const ids = visiveis(c, ['pao', 'paoint', 'abacate', 'limao']); s += [...ids, ...ids, ids[0]].slice(0, 5).map((id, j) => peca(id, x + [-11, 11, 10, -11, 0][j], y + [-13, -10, 11, 10, 0][j], c.entre(-30, 30), 1.05)).join('');
    }
    return s;
  },
  sandes(c) { // hambúrguer, de lado
    const carne = c.tem('feijao') ? ['#7a3b2a', '#a05a43'] : c.tem('peru') ? ['#a86a3a', '#cf955f'] : ['#5f2f1e', '#875038'];
    return elipse(100, 130, 84, 13, '#000', 0.16) + elipse(100, 126, 84, 13, '#fbfaf6') + ret(44, 104, 76, 19, 8, '#cf8f42') + ret(46, 104, 72, 5, 2, '#f0d29b')
      + via('M38 98q8 9 15 2 8 9 15 1 8 9 15 1 8 8 15 0 8 9 15 1 7 5 12-4l-4-8H42Z', '#7dba4b') + ret(42, 82, 80, 16, 8, carne[0]) + ret(46, 83, 72, 5, 2.5, carne[1]) + ret(48, 75, 33, 7, 3, '#dd4631') + ret(84, 75, 33, 7, 3, '#dd4631')
      + via('M42 76C40 36 124 36 122 76Q82 82 42 76Z', '#d9964a') + via('M52 62C56 46 82 42 98 46 82 48 64 54 58 66Z', '#f3c98a', 0.7) + [[70, 54], [84, 50], [98, 55], [78, 62], [92, 64], [108, 64]].map(([x, y]) => elipse(x, y, 2.6, 1.5, '#fbecc6')).join('')
      + [[140, 117, 10], [156, 112, -25], [150, 122, 35], [170, 119, 5]].map(([x, y, q]) => peca('batatadoce', x, y, q, 1)).join('');
  },
  tacos(c) {
    const ids = visiveis(c, ['iogurte']); let s = prato();
    for (const [x, y, q] of [[72, 92, -12], [100, 78, -6], [130, 64, 0]]) s += `<g transform="translate(${x} ${y}) rotate(${q})">${via('M-36 14A36 34 0 0 1 36 14Z', '#c98f42')}${ids.slice(0, 5).map((id, j) => peca(id, -24 + j * 12, -14 - (j % 2 ? 7 : 1) - (j === 2 ? 5 : 0), c.rnd() * 90, 0.85)).join('')}${via('M-36 16A36 31 0 0 1 36 16Q0 27-36 16Z', '#efc77d')}${[[-16, 4], [2, -6], [14, 6], [-4, 10], [22, 13]].map(([a, b]) => elipse(a, b, 3, 1.9, '#c98f42', 0.6)).join('')}</g>`;
    return s;
  },
  enrolado(c) { // wrap e pita
    const ids = visiveis(c, ['tortilha', 'pita', 'hummus', 'pao']); const cor = c.tem('pita') ? ['#d9ab66', '#f6e0b3'] : ['#dcb274', '#f6e3bd']; let s = prato();
    for (const [x, y] of [[70, 72], [128, 82]]) s += `<g transform="translate(${x} ${y}) rotate(-16)">${elipse(2, 26, 25, 12, '#000', 0.13)}${ids.slice(0, 6).map((id, j) => peca(id, -17 + (j % 3) * 17, -16 - Math.floor(j / 3) * 9, c.rnd() * 80 - 40, 0.9)).join('')}${via('M-26-13Q0 0 26-13L21 24Q0 34-21 24Z', cor[0])}${via('M-24-10Q0 2 24-10L20 22Q0 30-19 22Z', cor[1])}${risco('M-14 2q6 4 10 2M2 12q6 2 10-1M-8 18q4 2 8 1', '#c08e48', 2.2, 0.6)}</g>`;
    return s;
  },
  quesadilha(c) { return prato() + [[70, 84, -20], [104, 66, 14], [132, 90, 40]].map(([x, y, q]) => `<g transform="translate(${x} ${y}) rotate(${q})">${via('M-28 18L0-26 28 18Q0 28-28 18Z', '#000', 0.12)}${via('M-28 14L0-30 28 14Q0 26-28 14Z', '#f7b944')}${via('M-27 9L0-32 27 9Q0 20-27 9Z', '#edc583')}${risco('M-13 6L-2-14M-2 10L6-10M10 8L13-1', '#a86d2b', 3, 0.6)}</g>`).join('') + espalhar(c, ['tomate'], 100, 112, 34, 4, { max: 3, esc: 0.8 }); },
  piza(c) { return elipse(100, 84, 70, 58, '#000', 0.16) + elipse(100, 78, 70, 58, '#c98f42') + elipse(100, 77, 66, 54, '#eebf73') + elipse(100, 77, 58, 47, '#cc4327') + espalhar(c, ['mozarela', 'mozarela'], 100, 77, 46, 36, { max: 7, esc: 1.6 }) + espalhar(c, visiveis(c, ['mozarela', 'tomatepelado']), 100, 77, 46, 36, { max: 7, esc: 1.05 }) + [0, 1, 2].map((k) => peca('manjericao', 76 + k * 24, 66 + (k % 2) * 22, k * 50, 1.2)).join(''); },
  omelete(c) { return prato() + via('M44 88C40 46 156 40 158 80 156 112 52 118 44 88Z', '#000', 0.12) + via('M44 84C40 42 156 36 158 76 156 108 52 114 44 84Z', '#efb935') + via('M52 78C54 50 142 44 148 72 120 60 80 62 52 78Z', '#fbd970', 0.9) + espalhar(c, visiveis(c, ['ovo', 'salsa']), 102, 96, 42, 7, { max: 5, esc: 0.95 }) + espalhar(c, ['salsa'], 100, 72, 34, 12, { max: 4, esc: 1 }) + risco('M74 68q10-5 20-4M108 62q10-1 18 4', '#c98a1e', 3, 0.45); },
  panquecas(c) { let s = prato(); for (let k = 0; k < 4; k++) s += elipse(100, 98 - k * 10, 44, 24, '#b9742f') + elipse(100, 95 - k * 10, 44, 24, '#eab765') + elipse(100, 94 - k * 10, 37, 18, '#d3913f'); return s + [[88, 62, 0], [104, 58, 40], [113, 68, 90]].map(([x, y, q]) => peca('banana', x, y, q, 1.3)).join(''); },
  tabuleiro(c) { // empadão, lasanha, moussaka, parmegiana, broa
    const nome = c.r.nome.toLowerCase(); const cor = TACAS[Math.floor(c.rnd() * 4)];
    let s = ret(18, 26, 164, 108, 20, '#000', 0.16) + ret(18, 20, 164, 108, 20, cor) + ret(6, 58, 16, 30, 8, cor) + ret(178, 58, 16, 30, 8, cor) + ret(26, 28, 148, 92, 14, '#000', 0.2);
    const puxa = (base, luz) => { let q = ret(28, 30, 144, 88, 12, base); for (let k = 0; k < 26; k++) q += elipse(c.entre(42, 158), c.entre(42, 106), c.entre(5, 12), c.entre(3, 7), k % 3 ? luz : '#b5682a', k % 3 ? 0.6 : 0.4); return q; };
    if (/empad/.test(nome)) { s += puxa('#e9bc58', '#fbe09a'); for (let k = 0; k < 9; k++) s += risco(`M${34 + k * 16} 38q8 18 0 36t0 36`, '#c98a34', 2, 0.65); return s; }
    if (/broa/.test(nome)) { s += ret(28, 30, 144, 88, 12, '#d8c78d') + espalhar(c, ['batata', 'couve'], 100, 74, 62, 34, { max: 6, esc: 1.1 }); for (const [x, y] of [[66, 60], [126, 64], [94, 94]]) { s += via(`M${x - 26} ${y + 6}C${x - 26} ${y - 16} ${x + 26} ${y - 16} ${x + 26} ${y + 6} ${x + 18} ${y + 16} ${x - 18} ${y + 16} ${x - 26} ${y + 6}Z`, '#f7f1e6'); for (let k = 0; k < 24; k++) s += bola(x + c.entre(-20, 20), y + c.entre(-9, 6), c.entre(1.6, 3.2), k % 2 ? '#e0a63a' : '#b9761f'); } return s; }
    s += puxa(/moussaka/.test(nome) ? '#efd08a' : '#d9552f', '#fbe6ac');
    if (!/moussaka/.test(nome)) s += espalhar(c, ['mozarela'], 100, 74, 58, 32, { max: 7, esc: 1.7 });
    return s + espalhar(c, [/moussaka|parmegiana/.test(nome) ? 'beringela' : 'courgette'], 100, 74, 56, 30, { max: 5, esc: 1 }) + [[60, 50], [138, 58], [98, 92]].map(([x, y], k) => peca('manjericao', x, y, k * 60, 1.2)).join('');
  },
  misturado(c, ids, base) { return taca(c, base) + espalhar(c, ids, 100, 78, 49, 36, { max: 9, esc: 1.2 }); },
};

function pratoGeral(c) {
  const nome = c.r.nome.toLowerCase(); const h = Object.keys(HIDRATO).find((id) => c.tem(id) && !(id === 'farinhamilho' && c.g(id) < 20)); const m = molho(c);
  const cozinhado = (id) => !(AROMAS.has(id) && (m || c.r.metodo !== 'cru')) && id !== 'iogurte'; const ids = visiveis(c).filter(cozinhado);
  const estufado = c.r.metodo === 'estufado' || /caril|chili|dahl|shakshuka|jardineira|feijoada/.test(nome); const ovos = /shakshuka|escalfad|bitoque|com ovo/.test(nome);
  const semOvo = ids.filter((id) => !(ovos && id === 'ovo')); const ovo = (x, y, e = 1) => `<g transform="translate(${x} ${y}) scale(${e})">${ovoEstrelado()}</g>`;
  // Tudo ligado ao arroz ou à massa: arroz de…, risoto, massas, arroz frito, saladas de grão
  if (h && (/^arroz|risoto|massa |esparguete|noodles|frito|tabule|cuscuz|quinoa|lavrador/.test(nome))) {
    const cor = m && /^arroz de|lavrador|robot/.test(nome) && c.tem('tomatepelado') ? ['#dd7f43', '#f3b27c', HIDRATO[h][2]] : HIDRATO[h]; let s = prato() + textura(c, cor, 100, 77, 58, 42);
    if (/bolonhesa|tomate, moz/.test(nome)) s += via('M66 78C64 54 132 50 136 76 134 100 72 104 66 78Z', '#b8391f', 0.95) + brilho;
    return s + espalhar(c, semOvo.filter((id) => !/bolonhesa/.test(nome) || !['cenoura'].includes(id)), 100, 77, /bolonhesa/.test(nome) ? 27 : 46, /bolonhesa/.test(nome) ? 17 : 32, { max: 6, esc: 0.95 }) + (/bolonhesa/.test(nome) ? peca('manjericao', 100, 72, 0, 1.5) : '');
  }
  // Taças com o arroz por baixo
  if (h && /^taça/.test(nome)) { let s = taca(c, HIDRATO[h][0]) + textura(c, HIDRATO[h], 100, 79, 58, 44); const seg = semOvo.filter((id) => !FINAIS.has(id)); seg.forEach((id, k) => { const a = (k / seg.length) * 6.283 - 1.6; const q = GRANDES.has(id) ? 0.3 : 0.62; const x = 100 + Math.cos(a) * 52 * q; const y = 79 + Math.sin(a) * 38 * q; s += GRANDES.has(id) ? '' : espalhar(c, [id], x, y, 15, 11, { max: 6, esc: 0.9 }); }); return s + seg.filter((id) => GRANDES.has(id)).map((id) => peca(id, 100, 76, -18, 1.05)).join('') + espalhar(c, semOvo.filter((id) => FINAIS.has(id)), 100, 78, 34, 24, { max: 9 }); }
  // Estufados e caris
  if (estufado && !/bitoque/.test(nome)) {
    if (!h) return taca(c, m ?? '#b9702f') + brilho + espalhar(c, semOvo.filter((id) => !['pao', 'paoint'].includes(id)), 100, 79, 47, 34, { max: 6, esc: 0.98 }) + (ovos ? ovo(80, 72, 0.95) + ovo(120, 86, 0.95) : '');
    return prato() + textura(c, HIDRATO[h], 72, 74, 34, 36) + via('M92 44C122 30 164 52 160 82 156 110 112 120 92 106 82 92 100 66 92 44Z', m ?? '#c98a45') + espalhar(c, semOvo, 126, 78, 27, 28, { max: 6, esc: 0.95, total: 26 });
  }
  if (/salada|meia desfeita|brás/.test(nome)) { const verde = c.tem('alface'); return DESENHOS.misturado(c, semOvo.concat(/brás/.test(nome) ? ['batata'] : []), verde ? '#a9cf74' : /brás/.test(nome) ? '#f3cf6a' : '#e7dcb4'); }
  // Prato composto: acompanhamento atrás, legumes de um lado, proteína à frente
  const prot = semOvo.filter((id) => ['ave', 'vermelha', 'peixe'].includes(ALIMENTOS[id].tipo) || ['tofu', 'halloumi'].includes(id)); const resto = semOvo.filter((id) => !prot.includes(id) && !FINAIS.has(id)); const amido = resto.filter((id) => ALIMENTOS[id].tipo === 'hidrato'); const veg = resto.filter((id) => !amido.includes(id));
  const cheio = veg.length || h ? 1 : 1.35; let s = prato(); if (m && !c.tem('soja')) s += via('M60 84C70 58 142 62 144 88 128 114 72 112 60 84Z', m, 0.55);
  if (h) s += textura(c, HIDRATO[h], 70, 66, 30, 25); else if (amido.length) s += espalhar(c, amido, prot.length ? 68 : 100, 64, prot.length ? 26 : 44, 20, { max: 6, esc: 1.05 * cheio });
  s += espalhar(c, veg, prot.length ? 130 : 100, prot.length ? 66 : 82, prot.length ? 25 : 45, prot.length ? 23 : 28, { max: 5, esc: 0.95, total: 16 });
  for (const id of prot.slice(0, 2)) {
    if (GRANDES.has(id)) { const q = Math.min(id === 'dourada' ? 1 : 3, Math.max(1, quantas(c, id))); for (let k = 0; k < q; k++) s += peca(id, 100 + (k - (q - 1) / 2) * 24, 97 + (k % 2) * 5, -10 + k * 5, 1.1 * cheio); } else if (/bitoque/.test(nome) || (c.r.metodo === 'grelhado' && ['frango', 'peru', 'vaca'].includes(id))) s += `<g transform="translate(98 98) rotate(-6) scale(1.15)">${elipse(2, 5, 25, 13, '#000', 0.13)}${id === 'vaca' ? bife() : peito()}</g>`; else s += espalhar(c, [id], 98, 96, 32, 13, { max: 8, esc: 1.05 });
  }
  if (ovos) s += /bitoque/.test(nome) ? ovo(104, 92, 0.85) : ovo(82, 82) + ovo(122, 92);
  return s + espalhar(c, semOvo.filter((id) => FINAIS.has(id)), 100, 82, 40, 26, { max: 5 }) + (c.tem('limao') && prot.some((id) => ALIMENTOS[id].tipo === 'peixe') ? peca('limao', 146, 98, 10, 1) : '');
}

function escolherTipo(c) {
  const t = c.r.nome.toLowerCase(); const doce = !c.r.refeicoes.includes('R');
  if (/batido|pudim de chia|aveia de véspera|smoothie/.test(t)) return 'copo'; if (c.r.refeicoes[0] === 'S' || /^(sopa|creme|caldo|canja)/.test(t)) return 'sopa';
  if (/panqueca/.test(t)) return 'panquecas'; if (/omelete|tortilha de batata/.test(t)) return 'omelete'; if (/\bpizz?a/.test(t)) return 'piza'; if (/hamb[uú]rguer/.test(t)) return 'sandes'; if (/taco/.test(t)) return 'tacos'; if (/quesadil/.test(t)) return 'quesadilha';
  if (/wrap|^pita|falafel|burrito/.test(t)) return 'enrolado'; if (/^(tosta|torrada|pão com|sandes)/.test(t)) return 'tosta'; if (/lasanha|empad|moussaka|parmegiana|com broa|gratinad/.test(t)) return 'tabuleiro';
  if (doce && c.tem('iogurte', 'skyr', 'grego', 'aveia')) return 'doce'; if (doce && !c.tem('ovo') && visiveis(c).length) return 'fruta';
  return null;
}

const feitas = new Map();
/** SVG do prato. É decorativo: o nome da receita está sempre ao lado. */
export function imagem(r) {
  const chave = `${r.id}|${r.ingredientes.map((i) => `${i.id}${i.g}`).join()}`; if (feitas.has(chave)) return feitas.get(chave);
  const c = contexto(r); const f = fundo(c); const tipo = escolherTipo(c);
  const svg = `<svg class="foto" viewBox="0 0 200 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${f}${tipo ? DESENHOS[tipo](c) : pratoGeral(c)}</svg>`;
  if (feitas.size > 400) feitas.clear(); feitas.set(chave, svg); return svg;
}
