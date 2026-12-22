import { ALIMENTOS, ALERGENIOS, SECCOES } from './alimentos.js';
import { RECEITAS } from './receitas.js';
import * as M from './motor.js';
import { escreverPasso } from './passos.js';
import { imagem } from './imagens.js';

// ---------- Estado (fica só neste aparelho) ----------
const CHAVE = 'refeicoes.v1';
const vazio = () => ({ versao: 1, perfil: null, plano: {}, gostos: {}, despensa: { sal: 'sempre', pimenta: 'sempre', azeite: 'sempre' }, precos: {}, minhas: [], manuais: [], comprado: {} });
let E;
try { E = { ...vazio(), ...JSON.parse(localStorage.getItem(CHAVE) ?? '{}') }; } catch { E = vazio(); }
let ecra = E.perfil ? 'hoje' : 'perfil';
let filtros = { texto: '', cozinha: '', tipo: '', max: '', so: 'servem' };
let mostrar = 40;
let diasCarrinho = null;
let abaCarrinho = 'comprar';
let rascunho = null;

const $ = (s) => document.querySelector(s);
const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const eur = (v) => v.toLocaleString('pt-PT', { style: 'currency', currency: 'EUR' });
const num = (v, d = 0) => v.toLocaleString('pt-PT', { maximumFractionDigits: d });
const maius = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const hoje = () => M.dataIso(new Date());
const semana = () => Array.from({ length: 7 }, (_, i) => M.somarDias(hoje(), i));
const nomeDia = (iso, longo) => { const [a, m, d] = iso.split('-').map(Number); return maius(new Date(a, m - 1, d).toLocaleDateString('pt-PT', { weekday: longo ? 'long' : 'short', day: 'numeric', month: longo ? 'long' : 'short' })); };
const perfil = () => E.perfil ?? M.PERFIL_BASE;
const todas = () => [...RECEITAS, ...E.minhas];
const mapa = () => new Map(todas().map((r) => [r.id, r]));
const refDe = (id) => M.REFEICOES.find((r) => r.id === id);
const opcoes = (pares, atual) => pares.map(([v, t]) => `<option value="${esc(v)}"${String(v) === String(atual) ? ' selected' : ''}>${esc(t)}</option>`).join('');

function guardar() { try { localStorage.setItem(CHAVE, JSON.stringify(E)); } catch { avisar('Não consegui guardar: o espaço do browser está cheio.'); } }
let relogio;
function avisar(t) { const a = $('#aviso'); a.textContent = t; a.classList.add('ver'); clearTimeout(relogio); relogio = setTimeout(() => a.classList.remove('ver'), 3500); }
function abrir(html) { const j = $('#janela'); j.innerHTML = html; if (!j.open) j.showModal(); j.scrollTop = 0; }
const fechar = () => $('#janela').close();
const topoJanela = (t) => `<div class="fila entre"><h1 class="cresce">${esc(t)}</h1><button data-a="fechar">Fechar</button></div>`;
const copiar = async (t, ok) => { try { await navigator.clipboard.writeText(t); avisar(ok); } catch { abrir(`${topoJanela('Copia este texto')}<textarea rows="12" readonly>${esc(t)}</textarea>`); } };
const semente = () => Math.floor(Math.random() * 1e9);

function planear(dias) {
  const novo = {};
  if (dias.length === 7) Object.assign(novo, M.gerarPlano(todas(), perfil(), dias[0], 7, { semente: semente(), gostos: E.gostos }));
  else for (const d of dias) Object.assign(novo, M.gerarPlano(todas(), perfil(), d, 1, { semente: semente(), gostos: E.gostos }));
  for (const d of dias) {
    const feitas = (E.plano[d] ?? []).filter((r) => r.feita);
    E.plano[d] = novo[d].map((r) => feitas.find((f) => f.refeicao === r.refeicao) ?? r);
  }
  const limite = M.somarDias(hoje(), -30); for (const d of Object.keys(E.plano)) if (d < limite) delete E.plano[d];
  E.comprado = {}; guardar();
}

// ---------- Peças ----------
const selo = (r) => { const a = M.avaliar(r); return `<span class="selo ${a.cor}">${{ verde: 'Equilibrada', amarelo: 'Razoável', vermelho: 'De vez em quando' }[a.cor]}</span>`; };
const custoDose = (r) => M.custo(r, E.precos, perfil().eurKwh).porDose;
const vazioPlano = (t) => `<div class="cartao"><p>${t}</p><button class="forte" data-a="planear">Criar plano da semana</button></div>`;

function pratoHtml(dia, ri, ii, it) {
  const r = mapa().get(it.receita);
  if (!r) return `<p class="suave">Receita apagada. <button class="link" data-a="trocar" data-d="${dia}" data-r="${ri}" data-i="${ii}">Escolher outra</button></p>`;
  return `<button class="mini" data-a="receita" data-id="${esc(r.id)}" data-f="${it.fator}" tabindex="-1" aria-hidden="true">${imagem(r)}</button><button class="prato" data-a="receita" data-id="${esc(r.id)}" data-f="${it.fator}">${esc(r.nome)}</button>
    <span class="suave peq">${num(M.nutricao(r).kcal * it.fator)} kcal · ${it.sobra ? 'sobras do jantar anterior' : `${r.minutos} min · ${eur(custoDose(r) * it.fator)}`}</span>`;
}

function refeicaoHtml(dia, ref, ri, comBotoes) {
  const hora = perfil().refeicoes[ref.refeicao]?.hora ?? ''; const m = mapa();
  const tempo = Math.max(0, ...ref.itens.filter((i) => !i.sobra).map((i) => m.get(i.receita)?.minutos ?? 0));
  let comeco = '';
  if (comBotoes && tempo >= 15 && hora && !ref.feita) { const [h, mi] = hora.split(':').map(Number); const t = (h * 60 + mi - tempo + 1440) % 1440; comeco = `<span class="peq">Começa a cozinhar às ${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}</span>`; }
  return `<div class="momento${ref.feita ? ' feita' : ''}"><time>${hora}</time><div><span class="suave peq">${refDe(ref.refeicao).nome}</span>
    ${ref.itens.length ? ref.itens.map((it, ii) => `<div class="item">${pratoHtml(dia, ri, ii, it)}${ref.feita ? '' : ` <button class="link peq" data-a="trocar" data-d="${dia}" data-r="${ri}" data-i="${ii}" aria-label="Trocar ${esc(m.get(it.receita)?.nome)}">Trocar</button>`}</div>`).join('') : '<p class="peq">Nenhuma receita cumpre todas as tuas preferências. Alarga o tempo, os aparelhos ou as cozinhas no Perfil.</p>'}
    ${comeco}${comBotoes && ref.itens.length ? `<div><button class="peq" data-a="feita" data-d="${dia}" data-r="${ri}">${ref.feita ? 'Anular' : 'Já comi'}</button></div>` : ''}</div></div>`;
}

// ---------- Ecrãs ----------
const NIVEL = { bom: ['Equilibrado', ''], quase: ['Quase equilibrado', 'amarelo'], melhorar: ['A melhorar', 'vermelho'] };
const seloDia = (b) => `<span class="selo ${NIVEL[b.nivel][1]}">${NIVEL[b.nivel][0]}</span>`;

function ladoHtml(p, plano, m, d) {
  const b = M.balanco(p, plano, m); const a = M.agua(p); const lista = (xs) => `<ul>${xs.map((x) => `<li>${esc(maius(x))}${/[.!?]$/.test(x) ? '' : '.'}</li>`).join('')}</ul>`;
  return `<aside class="lado" aria-label="Sugestões para hoje">
    <section class="cartao balanco ${b.nivel}">${b.nivel === 'bom' ? `<h2>Com este dia vais ter uma alimentação saudável porque…</h2>${lista(b.porque)}${b.melhorar.length ? `<h3>Ainda melhor</h3>${lista(b.melhorar)}` : ''}` : `<h2>${b.nivel === 'quase' ? 'Este dia está quase equilibrado' : 'Este dia pode melhorar'}</h2>${b.melhorar.length ? `<h3>O que falta</h3>${lista(b.melhorar)}` : ''}${b.porque.length ? `<h3>O que já está bem</h3>${lista(b.porque)}` : ''}`}<p class="suave peq">Conta só o que está no plano, com valores aproximados.</p></section>
    <section class="cartao"><h2>Água</h2><p>Bebe cerca de <b>${num(a.litros, 1)} litros</b> ao longo do dia, ou seja, ${a.copos} copos de 250 ml: ${a.refeicoes === 1 ? 'um à refeição' : `um em cada uma das ${a.refeicoes} refeições`}${a.entre ? ` e ${a.entre} fora delas` : ''}.</p><p class="suave peq">Com calor ou exercício, bebe mais. Se um médico te limitou os líquidos, segue essa indicação.</p></section>
    <section class="cartao"><h2>Sugestões</h2>${lista(M.dicas(d))}</section></aside>`;
}

const ECRAS = {
  hoje() {
    const d = hoje(); const p = perfil(); const plano = E.plano[d]; const alvo = M.necessidades(p); const m = mapa();
    if (!plano) return `<h1>${nomeDia(d, true)}</h1>${vazioPlano('Ainda não há plano para hoje.')}`;
    const t = M.totaisDoDia(plano, m);
    const barra = (rot, v, max, un, teto) => `<div><span class="suave peq">${rot}</span><b>${num(v, un === 'g' && max < 10 ? 1 : 0)}${un === 'g' ? ' g' : ''}</b><span class="suave peq">${teto ? 'máximo' : 'objetivo'} ${num(max)}${un === 'g' ? ' g' : ' kcal'}</span><progress max="${max}" value="${Math.min(v, max)}" aria-label="${rot}"></progress></div>`;
    return `<h1>${p.nome ? `Olá, ${esc(p.nome)}` : nomeDia(d, true)}</h1>${p.nome ? `<p class="suave">${nomeDia(d, true)}</p>` : ''}
      <div class="duas"><div><div class="cartao numeros">${barra('Calorias', t.kcal, alvo.kcal, 'kcal')}${barra('Proteína', t.proteina, alvo.proteina, 'g')}${barra('Fibra', t.fibra, alvo.fibra, 'g')}${barra('Sal', t.sal, alvo.sal, 'g', true)}</div>
      <div class="cartao">${plano.map((r, i) => refeicaoHtml(d, r, i, true)).join('')}</div></div>${ladoHtml(p, plano, m, d)}</div>`;
  },

  semana() {
    const dias = semana(); const m = mapa(); const ha = dias.some((d) => E.plano[d]);
    if (!ha) return `<h1>Semana</h1>${vazioPlano('Crio um plano de 7 dias com base no teu perfil.')}`;
    const falta = dias.filter((d) => !E.plano[d]); const alvo = M.necessidades(perfil()).kcal; const c = {};
    for (const d of dias) for (const r of E.plano[d] ?? []) if (refDe(r.refeicao).cod === 'R') { const x = m.get(r.itens.at(-1)?.receita); if (x) { const t = M.tipoPrincipal(x); c[t] = (c[t] ?? 0) + 1; } }
    return `<div class="fila entre"><h1>Semana</h1><button data-a="planear">Refazer semana</button></div>
      <p class="suave">Pratos principais: ${[['peixe', 'peixe'], ['ave', 'aves'], ['legum', 'leguminosas'], ['ovo', 'ovos'], ['vermelha', 'carne vermelha']].filter(([k]) => c[k]).map(([k, n]) => `${n} ${c[k]}`).join(' · ')}</p>
      ${falta.length ? `<div class="aviso fila entre">Faltam ${falta.length} dias por planear. <button data-a="planear-falta">Planear</button></div>` : ''}
      ${dias.filter((d) => E.plano[d]).map((d) => `<section class="cartao"><div class="fila entre"><h3>${nomeDia(d, true)} ${seloDia(M.balanco(perfil(), E.plano[d], m))}</h3><span class="fila"><span class="suave peq">${num(M.totaisDoDia(E.plano[d], m).kcal)} de ${num(alvo)} kcal</span><button class="link peq" data-a="refazer-dia" data-d="${d}">Refazer dia</button></span></div>${E.plano[d].map((r, i) => refeicaoHtml(d, r, i, false)).join('')}</section>`).join('')}`;
  },

  receitas() {
    return `<div class="fila entre"><h1>Receitas</h1><button class="forte" data-a="adicionar">Adicionar receita</button></div>
      <div class="cartao grelha"><label><span>Procurar</span><input data-f="texto" value="${esc(filtros.texto)}" placeholder="nome ou ingrediente"></label>
      <label><span>Cozinha</span><select data-f="cozinha">${opcoes([['', 'Todas'], ...M.COZINHAS.map((c) => [c, maius(c)])], filtros.cozinha)}</select></label>
      <label><span>Refeição</span><select data-f="tipo">${opcoes([['', 'Todas'], ['P', 'Pequeno-almoço'], ['L', 'Lanche'], ['R', 'Almoço e jantar'], ['S', 'Sopa']], filtros.tipo)}</select></label>
      <label><span>Tempo</span><select data-f="max">${opcoes([['', 'Qualquer'], [15, 'Até 15 min'], [30, 'Até 30 min'], [45, 'Até 45 min']], filtros.max)}</select></label>
      <label><span>Mostrar</span><select data-f="so">${opcoes([['servem', 'As que servem para mim'], ['todas', 'Todas'], ['minhas', 'As que adicionei'], ['casa', 'Com o que tenho em casa']], filtros.so)}</select></label></div>
      <div id="lista">${listaReceitas()}</div>`;
  },

  carrinho() {
    const dias = semana().filter((d) => E.plano[d]);
    diasCarrinho = (diasCarrinho ?? dias).filter((d) => dias.includes(d));
    const p = perfil(); const c = M.carrinho(E.plano, diasCarrinho, mapa(), { pessoas: p.pessoas, despensa: E.despensa, precos: E.precos, eurKwh: p.eurKwh });
    const abas = `<div class="fila" role="group" aria-label="Secção">${[['comprar', `Comprar (${c.comprar.length})`], ['casa', `Já tenho (${c.casa.length})`], ['despensa', 'Despensa']].map(([k, t]) => `<button data-a="aba" data-k="${k}"${abaCarrinho === k ? ' class="forte" aria-pressed="true"' : ''}>${t}</button>`).join('')}</div>`;
    const escolha = `<div class="cartao"><div class="fila entre"><h3>Que dias entram no carrinho?</h3><button class="link" data-a="dias-todos">${diasCarrinho.length === dias.length ? 'Nenhum' : 'Semana toda'}</button></div><div class="chips">${dias.map((d) => `<label class="chip"><input type="checkbox" data-dia="${d}"${diasCarrinho.includes(d) ? ' checked' : ''}>${nomeDia(d)}</label>`).join('')}</div></div>`;
    if (!dias.length && abaCarrinho !== 'despensa') return `<h1>Carrinho</h1>${abas}<br>${vazioPlano('O carrinho é feito a partir do plano.')}`;
    let corpo;
    if (abaCarrinho === 'despensa') corpo = despensaHtml();
    else if (abaCarrinho === 'casa') corpo = `${escolha}<div class="cartao">${c.casa.length ? c.casa.map((l) => `<div class="linha"><div class="cresce"><b>${esc(l.nome)}</b><br><span class="suave peq">${esc(l.receitas.join(', '))}</span></div><span class="num peq">${l.sempre ? 'tens sempre' : `usa ${M.quantidade(l.id, l.casa)}`}${l.comprar >= 0.5 ? `<br>falta ${M.quantidade(l.id, l.comprar)}` : ''}</span></div>`).join('') : '<p>Nada do plano está na tua despensa. Junta o que tens no separador Despensa.</p>'}</div>`;
    else {
      const marcados = c.comprar.filter((l) => E.comprado[l.id]).length;
      corpo = `${escolha}<div class="cartao numeros"><div><span class="suave peq">A comprar</span><b>${eur(c.custo + E.manuais.reduce((s, x) => s + (x.preco || 0), 0))}</b><span class="suave peq">valor aproximado</span></div><div><span class="suave peq">Já tens em casa</span><b>${eur(c.custoUsado - c.custo)}</b></div><div><span class="suave peq">Eletricidade a cozinhar</span><b>${eur(c.energia)}</b></div></div>
        <p class="suave peq">O valor conta só a quantidade usada. Na loja pagas embalagens inteiras, por isso a conta pode ser mais alta. Toca num preço para o corrigir.</p>
        ${Object.entries(SECCOES).map(([k, t]) => { const ls = c.comprar.filter((l) => l.seccao === k); return ls.length ? `<h2>${t}</h2><div class="cartao">${ls.map((l) => `<div class="linha"><input type="checkbox" data-comprado="${esc(l.id)}" id="c-${esc(l.id)}"${E.comprado[l.id] ? ' checked' : ''}><label class="cresce" for="c-${esc(l.id)}"><b class="${E.comprado[l.id] ? 'riscado' : ''}">${esc(l.nome)}</b> ${M.quantidade(l.id, l.comprar)}<br><small class="suave">${esc(l.receitas.slice(0, 3).join(', '))}${l.receitas.length > 3 ? ` e mais ${l.receitas.length - 3}` : ''}</small></label>${ALIMENTOS[l.id] ? `<button class="link peq num" data-a="preco" data-id="${l.id}" aria-label="Alterar preço de ${esc(l.nome)}">${eur(l.custo)}</button>` : '<span class="suave peq">sem preço</span>'}</div>`).join('')}</div>` : ''; }).join('')}
        <h2>Outras coisas</h2><div class="cartao">${E.manuais.map((x, i) => `<div class="linha"><span class="cresce">${esc(x.nome)}</span><button class="link peq" data-a="tirar-manual" data-i="${i}">Retirar</button></div>`).join('')}<form class="fila" data-s="manual"><input class="cresce" name="nome" required maxlength="80" aria-label="Outra coisa para comprar" placeholder="Ex.: papel de cozinha"><button>Juntar</button></form></div>
        <div class="fila"><button class="forte" data-a="arrumar"${marcados ? '' : ' disabled'}>Passar ${marcados || ''} comprados para a despensa</button><button data-a="copiar-lista">Copiar lista</button></div>`;
    }
    return `<h1>Carrinho</h1>${abas}<br>${corpo}`;
  },

  perfil() {
    const p = perfil(); const n = M.necessidades(p);
    const marca = (nome, pares, ativos) => `<div class="chips">${pares.map(([v, t]) => `<label class="chip"><input type="checkbox" data-lista="${nome}" value="${esc(v)}"${ativos.includes(v) ? ' checked' : ''}>${esc(t)}</label>`).join('')}</div>`;
    const campo = (rot, k, tipo, extra = '') => `<label><span>${rot}</span><input type="${tipo}" data-p="${k}" value="${esc(p[k])}" ${extra}></label>`;
    return `<h1>Perfil</h1><p class="suave">${E.perfil ? 'As alterações ficam guardadas logo. Refaz a semana para as aplicar ao plano.' : 'Diz-me o essencial e eu trato do plano. Fica tudo só neste aparelho.'}</p>
      <div class="cartao"><div class="grelha">${campo('Nome (opcional)', 'nome', 'text', 'maxlength="40"')}<label><span>Sexo (para as contas)</span><select data-p="sexo">${opcoes([['', 'Prefiro não dizer'], ['f', 'Feminino'], ['m', 'Masculino']], p.sexo)}</select></label>${campo('Idade', 'idade', 'number', 'min="12" max="100"')}${campo('Peso (kg)', 'peso', 'number', 'min="35" max="250" step="0.1"')}${campo('Altura (cm)', 'altura', 'number', 'min="130" max="220"')}
      <label><span>Atividade</span><select data-p="atividade">${opcoes([[1.25, 'Sentado quase todo o dia'], [1.4, 'Ligeira'], [1.6, 'Treino 3 a 5 vezes por semana'], [1.75, 'Trabalho físico ou treino diário']], p.atividade)}</select></label><label><span>Objetivo</span><select data-p="objetivo">${opcoes([['manter', 'Manter o peso'], ['perder', 'Perder peso devagar'], ['ganhar', 'Ganhar massa']], p.objetivo)}</select></label>${campo('Pessoas a comer', 'pessoas', 'number', 'min="1" max="12"')}</div>
      <p id="alvo"><b>Estimativa: ${num(n.kcal)} kcal e ${n.proteina} g de proteína por dia.</b> <span class="suave peq">É uma orientação para adultos. Com gravidez, doença ou alergia grave, confirma com um profissional de saúde.</span></p>${n.avisos.map((a) => `<div class="aviso">${esc(a)}</div>`).join('')}</div>
      <h2>Refeições e horas</h2><div class="cartao">${M.REFEICOES.map((r) => `<div class="linha"><label class="fila cresce"><input type="checkbox" data-ref="${r.id}"${p.refeicoes[r.id].ativa ? ' checked' : ''}>${r.nome}</label><input class="curto" type="time" data-hora="${r.id}" value="${p.refeicoes[r.id].hora}" aria-label="Hora: ${r.nome}"></div>`).join('')}
        <div class="grelha"><label><span>Juntar sopa</span><select data-p="sopa">${opcoes([['nao', 'Não'], ['almoco', 'Ao almoço'], ['jantar', 'Ao jantar'], ['ambas', 'Almoço e jantar']], p.sopa)}</select></label></div><label class="fila"><input type="checkbox" data-pb="sobras"${p.sobras ? ' checked' : ''}>Almoçar as sobras do jantar anterior</label></div>
      <h2>Não gosto</h2><div class="cartao"><p class="suave peq">Nunca aparecem no plano. "Derivados" inclui, por exemplo, cebola em pó ou molho de tomate.</p>${p.naoGosto.map((x, i) => { const ids = [...M.alimentosExcluidos([x])]; return `<div class="linha"><span class="cresce"><b>${esc(x.termo)}</b><br><span class="suave peq">${ids.length ? `Exclui: ${esc(ids.map((k) => ALIMENTOS[k].nome).join(', '))}` : 'Não conheço este alimento. Só o comparo com o texto das receitas que adicionares.'}</span></span><label class="fila peq"><input type="checkbox" data-deriv="${i}"${x.derivados ? ' checked' : ''}>Derivados</label><button class="link peq" data-a="tirar-gosto" data-i="${i}" aria-label="Retirar ${esc(x.termo)}">Retirar</button></div>`; }).join('')}
        <form class="fila" data-s="gosto"><input class="cresce" name="termo" required maxlength="40" aria-label="Ingrediente de que não gosto" placeholder="Ex.: cogumelos"><button>Juntar</button></form></div>
      <h2>Alergias e intolerâncias</h2><div class="cartao">${marca('alergias', Object.entries(ALERGENIOS), p.alergias)}<p class="suave peq">Confirma sempre os rótulos: a app não conhece vestígios nem os ingredientes exatos de cada marca.</p></div>
      <h2>Cozinhas</h2><div class="cartao grelha">${M.COZINHAS.map((c) => `<label><span>${maius(c)}</span><select data-cozinha="${c}">${opcoes([[3, 'Gosto muito'], [1, 'Às vezes'], [0, 'Nunca']], p.cozinhas[c] ?? 1)}</select></label>`).join('')}</div>
      <h2>Na cozinha</h2><div class="cartao"><h3>Tenho</h3>${marca('aparelhos', Object.entries(M.APARELHOS), p.aparelhos)}<br><h3>Não quero pratos</h3>${marca('metodosNao', M.METODOS.map((x) => [x, x]), p.metodosNao)}<br>
        <div class="grelha">${campo('Tempo máximo em dias úteis (min)', 'minutosSemana', 'number', 'min="5" max="180"')}${campo('Tempo máximo ao fim de semana (min)', 'minutosFds', 'number', 'min="5" max="240"')}${campo('Eletricidade (€ por kWh)', 'eurKwh', 'number', 'min="0" max="2" step="0.01"')}</div><br><label class="fila"><input type="checkbox" data-pb="picante"${p.picante ? ' checked' : ''}>Pode ser picante</label></div>
      <p><button class="forte" data-a="planear">${E.perfil ? 'Refazer a semana com este perfil' : 'Criar o meu plano'}</button></p>
      <h2>Cópia de segurança</h2><div class="cartao"><p class="suave peq">Os dados estão só neste browser. Guarda um ficheiro para os recuperar ou passar para outro aparelho.</p><div class="fila"><button data-a="exportar">Guardar cópia</button><label class="botao">Repor cópia<input type="file" id="repor" accept=".json" hidden></label></div></div>`;
  },
};

function filtradas() {
  const p = perfil(); const ex = M.alimentosExcluidos(p.naoGosto); const t = M.normalizar(filtros.texto);
  return todas().filter((r) => {
    if (filtros.cozinha && r.cozinha !== filtros.cozinha) return false;
    if (filtros.tipo && !r.refeicoes.includes(filtros.tipo)) return false;
    if (filtros.max && r.minutos > +filtros.max) return false;
    if (filtros.so === 'minhas' && !r.minha) return false;
    if (['servem', 'casa'].includes(filtros.so) && M.motivoExclusao(r, p, ex)) return false;
    if (filtros.so === 'casa' && emFalta(r).length > 2) return false;
    return !t || M.normalizar(`${r.nome} ${r.ingredientes.map((i) => ALIMENTOS[i.id]?.nome ?? i.texto).join(' ')}`).includes(t);
  });
}
const emFalta = (r) => r.ingredientes.filter((i) => { const h = E.despensa[i.id]; return i.id !== 'agua' && h !== 'sempre' && (h ?? 0) < i.g / r.doses; });

function listaReceitas() {
  const ls = filtradas(); const p = perfil();
  return `<p class="suave">${ls.length} receitas</p>${ls.slice(0, mostrar).map((r) => { const mot = M.motivoExclusao(r, p); return `<div class="cartao comfoto">${imagem(r)}<div><div class="fila entre"><button class="prato cresce" data-a="receita" data-id="${esc(r.id)}">${esc(r.nome)}</button>${selo(r)}</div><span class="suave peq">${maius(r.cozinha)} · ${r.minutos} min · ${num(M.nutricao(r).kcal)} kcal · ${eur(custoDose(r))} por dose${r.url ? ' · com ligação' : ''}${mot ? ` · fora do plano: ${esc(mot)}` : ''}</span></div></div>`; }).join('')}${ls.length > mostrar ? '<button data-a="mais">Mostrar mais</button>' : ''}`;
}

function despensaHtml() {
  const ids = Object.keys(E.despensa).sort((a, b) => (ALIMENTOS[a]?.nome ?? a).localeCompare(ALIMENTOS[b]?.nome ?? b, 'pt'));
  return `<div class="cartao"><p>O que tens em casa é descontado do carrinho e gasto quando marcas "Já comi".</p><form class="fila" data-s="despensa"><input class="cresce" name="texto" required maxlength="80" aria-label="Juntar à despensa" placeholder="Ex.: 500 g arroz, 6 ovos"><button class="forte">Juntar</button></form></div>
    <div class="cartao">${ids.map((id) => `<div class="linha"><b class="cresce">${esc(ALIMENTOS[id]?.nome ?? id.replace(/^\?/, ''))}</b><label class="fila peq"><input type="checkbox" data-sempre="${esc(id)}"${E.despensa[id] === 'sempre' ? ' checked' : ''}>Tenho sempre</label>${E.despensa[id] === 'sempre' ? '' : `<label class="fila peq"><input class="curto" type="number" min="0" data-gramas="${esc(id)}" value="${Math.round(E.despensa[id])}" aria-label="Gramas">g</label>`}<button class="link peq" data-a="tirar-despensa" data-id="${esc(id)}">Retirar</button></div>`).join('') || '<p>A despensa está vazia.</p>'}</div>`;
}

function verReceita(id, fator = 1) {
  const r = mapa().get(id); if (!r) return;
  const p = perfil(); const n = M.nutricao(r); const c = M.custo(r, E.precos, p.eurKwh); const a = M.avaliar(r); const doses = fator + p.pessoas - 1; const g = E.gostos[r.id] ?? 0;
  const falta = new Set(emFalta(r)); const temperos = r.ingredientes.filter((i) => ALIMENTOS[i.id]?.seccao === 'temperos'); const resto = r.ingredientes.filter((i) => !temperos.includes(i));
  const linha = (i) => `<tr><td>${esc(ALIMENTOS[i.id]?.nome ?? i.texto)}${ALIMENTOS[i.id] ? '' : ' <span class="selo amarelo">por identificar</span>'}</td><td>${i.id === 'agua' ? '' : falta.has(i) ? '<span class="suave">a comprar</span>' : 'tens em casa'}</td><td>${M.quantidade(i.id, (i.g * doses) / r.doses)}</td></tr>`;
  abrir(`${topoJanela(r.nome)}<figure>${imagem(r)}<figcaption class="suave peq">Ilustração feita a partir dos ingredientes. O prato real pode ficar diferente.</figcaption></figure><p>${selo(r)} <span class="suave">${maius(r.cozinha)} · ${r.minutos} min · ${r.metodo}${r.energia.length ? ` · ${r.energia.map((e) => `${M.APARELHOS[e.aparelho]} ${e.min} min`).join(', ')}` : ''}</span></p>
    ${a.bom.length || a.mau.length ? `<p class="peq">${esc(maius([...a.bom, ...a.mau].join(', ')))}.</p>` : ''}
    <div class="cartao numeros"><div><span class="suave peq">A tua porção</span><b>${num(n.kcal * fator)} kcal</b></div><div><span class="suave peq">Proteína</span><b>${num(n.proteina * fator)} g</b></div><div><span class="suave peq">Custo da porção</span><b>${eur(c.porDose * fator)}</b></div></div>
    <p class="suave peq">Hidratos ${num(n.hidratos * fator)} g · gordura ${num(n.gordura * fator)} g · fibra ${num(n.fibra * fator)} g · açúcar ${num(n.acucar * fator)} g · sal ${num(n.sal * fator, 1)} g. Receita inteira (${r.doses} doses): ${eur(c.ingredientes)} de ingredientes e ${eur(c.energia)} de eletricidade.${n.desconhecidos ? ' Há ingredientes por identificar, que não entram nas contas.' : ''}</p>
    <h2>Ingredientes para ${p.pessoas > 1 ? `${p.pessoas} pessoas` : 'a tua porção'}</h2><table>${resto.map(linha).join('')}</table>${temperos.length ? `<h2>Temperos</h2><table>${temperos.map(linha).join('')}</table>` : ''}
    <h2>Preparação</h2>${r.passos.length ? `<ol class="passos">${r.passos.map((x) => `<li>${esc(r.minha ? x : escreverPasso(x, r, doses))}</li>`).join('')}</ol>` : `<p>${r.url ? 'Os passos estão na página original.' : 'Sem passos.'}</p>`}
    <div class="fila">${r.url ? `<a class="botao forte" target="_blank" rel="noopener noreferrer" href="${esc(r.url)}">Abrir ${/pingodoce\.pt/.test(r.url) ? 'no Pingo Doce' : 'página original'}</a>` : `<a class="botao" target="_blank" rel="noopener noreferrer" href="https://www.pingodoce.pt/receitas/">Ver receitas do Pingo Doce</a>`}
      <button data-a="gostar" data-id="${esc(r.id)}" data-v="1" aria-pressed="${g === 1}"${g === 1 ? ' class="forte"' : ''}>Gosto</button><button data-a="gostar" data-id="${esc(r.id)}" data-v="-1" aria-pressed="${g === -1}"${g === -1 ? ' class="forte"' : ''}>Não gosto</button>${r.minha ? `<button data-a="apagar-receita" data-id="${esc(r.id)}">Apagar receita</button>` : ''}</div>`);
}

function verTroca(d, ri, ii) {
  const ref = E.plano[d][ri]; const it = ref.itens[ii]; const m = mapa(); const atual = m.get(it.receita);
  const cod = atual?.refeicoes[0] === 'S' && ref.itens.length > 1 ? 'S' : refDe(ref.refeicao).cod;
  const kcal = atual ? M.nutricao(atual).kcal * it.fator : M.necessidades(perfil()).kcal * (M.partesDoDia(perfil()).find((x) => x.id === ref.refeicao)?.parte ?? 0.3);
  const alt = M.alternativas(todas(), perfil(), cod, d, it.receita, kcal, { semente: semente(), gostos: E.gostos, n: 8 });
  const por = (r) => `<div class="linha">${imagem(r)}<div class="cresce"><b>${esc(r.nome)}</b><br><span class="suave peq">${maius(r.cozinha)} · ${r.minutos} min · ${eur(custoDose(r))} por dose</span></div><button data-a="usar" data-d="${d}" data-r="${ri}" data-i="${ii}" data-id="${esc(r.id)}" data-k="${kcal}">Usar</button></div>`;
  const outras = M.candidatas(todas(), perfil(), cod, d).filter((r) => !alt.includes(r) && r.id !== it.receita).sort((a, b) => a.nome.localeCompare(b.nome, 'pt'));
  abrir(`${topoJanela('Trocar prato')}<p class="suave">Em vez de ${esc(atual?.nome ?? 'receita apagada')}</p>${alt.map(por).join('') || '<p>Não há mais receitas que cumpram as tuas preferências.</p>'}${outras.length ? `<details><summary>Ver mais ${outras.length}</summary>${outras.map(por).join('')}</details>` : ''}`);
}

// ---------- Adicionar receitas ----------
// Corre na página da receita, quando a pessoa carrega no favorito. Copia factos, não os textos nem as fotografias.
const FAVORITO = `javascript:(()=>{const a=[];document.querySelectorAll('script[type="application/ld+json"]').forEach(s=>{try{const j=JSON.parse(s.textContent);[].concat(j,j['@graph']||[]).forEach(x=>a.push(x))}catch(e){}});const r=a.find(x=>x&&[].concat(x['@type']).includes('Recipe'));if(!r){alert('Esta página não tem dados de receita.');return}const p=JSON.stringify(r.recipeInstructions||'').toLowerCase().match(/air ?fryer|forno|micro-?ondas|grelh|salte|estuf/g)||[];const o=JSON.stringify({nome:r.name,totalTime:r.totalTime,cookTime:r.cookTime,doses:[].concat(r.recipeYield)[0],categoria:String(r.recipeCategory||''),cozinha:String(r.recipeCuisine||''),ingredientes:r.recipeIngredient,pistas:[...new Set(p)].join(' '),url:location.href.split(/[?#]/)[0]});navigator.clipboard.writeText(o).then(()=>alert('Receita copiada. Volta à app e cola-a em Adicionar receita.'),()=>prompt('Copia este texto:',o))})()`;

function verAdicionar() {
  abrir(`${topoJanela('Adicionar receita')}
    <h2>De um site</h2><ol class="peq"><li>Arrasta este botão para a barra de favoritos (só uma vez): <a class="botao" href="${esc(FAVORITO)}" data-a="nada">Guardar na app</a> <button class="link" data-a="copiar-favorito">Copiar código</button></li><li>Abre uma <a href="https://www.pingodoce.pt/receitas/" target="_blank" rel="noopener noreferrer">receita do Pingo Doce</a> e carrega no favorito.</li><li>Cola aqui em baixo.</li></ol>
    <form data-s="colar"><label><span>Cola a receita copiada, ou escreve: nome na 1.ª linha e um ingrediente por linha</span><textarea name="texto" rows="7" required placeholder="Arroz de tomate&#10;160 g arroz&#10;2 tomates&#10;1 c. de sopa azeite"></textarea></label><p><button class="forte">Continuar</button></p></form>
    <h2>De um ficheiro</h2><p class="peq suave">CSV do Excel (separado por ;) ou JSON, com muitas receitas de uma vez.</p><div class="fila"><label class="botao">Escolher ficheiro<input type="file" id="ficheiro" accept=".csv,.json" hidden></label><button data-a="modelo">Descarregar modelo CSV</button></div>`);
}

function verRascunho() {
  const r = rascunho; const foods = Object.values(ALIMENTOS).sort((a, b) => a.nome.localeCompare(b.nome, 'pt')).map((a) => [a.id, a.nome]);
  const n = M.nutricao(r); const c = M.custo(r, E.precos, perfil().eurKwh); const e = r.energia[0];
  abrir(`${topoJanela('Confirmar receita')}<form data-s="rascunho"><div class="grelha"><label><span>Nome</span><input name="nome" required maxlength="100" value="${esc(r.nome)}"></label><label><span>Refeição</span><select name="ref">${opcoes([['R', 'Almoço e jantar'], ['P', 'Pequeno-almoço'], ['L', 'Lanche'], ['S', 'Sopa']], r.refeicoes[0])}</select></label><label><span>Cozinha</span><select name="cozinha">${opcoes(M.COZINHAS.map((x) => [x, maius(x)]), r.cozinha)}</select></label><label><span>Doses</span><input name="doses" type="number" min="1" max="30" required value="${r.doses}"></label><label><span>Tempo total (min)</span><input name="minutos" type="number" min="1" max="600" required value="${r.minutos}"></label><label><span>Forma de fazer</span><select name="metodo">${opcoes(M.METODOS.map((x) => [x, maius(x)]), r.metodo)}</select></label><label><span>Aparelho</span><select name="aparelho">${opcoes([['', 'Nenhum'], ...Object.entries(M.APARELHOS)], e?.aparelho ?? '')}</select></label><label><span>Minutos no aparelho</span><input name="min" type="number" min="0" max="600" value="${e?.min ?? 0}"></label></div>
    <h2>Ingredientes</h2><p class="suave peq">Confirma o alimento e o peso total em gramas. Os assinalados foram estimados.</p>${r.ingredientes.map((i, k) => `<div class="linha"><div class="cresce"><span class="peq">${esc(i.texto)} ${!i.id ? '<span class="selo vermelho">por identificar</span>' : i.estimado ? '<span class="selo amarelo">estimado</span>' : ''}</span><select data-ing="${k}" aria-label="Alimento de ${esc(i.texto)}">${opcoes([['', 'Não está na lista'], ...foods], i.id ?? '')}</select></div><input class="curto" type="number" min="0" step="0.1" data-peso="${k}" value="${i.g}" aria-label="Gramas de ${esc(i.texto)}"></div>`).join('')}
    <p id="contas"><b>${num(n.kcal)} kcal e ${eur(c.porDose)} por dose</b></p><div class="fila"><button class="forte">Guardar receita</button></div></form>`);
}
const atualizarContas = () => { const n = M.nutricao(rascunho); const c = M.custo(rascunho, E.precos, perfil().eurKwh); $('#contas').innerHTML = `<b>${num(n.kcal)} kcal e ${eur(c.porDose)} por dose</b>`; };
function juntarReceita(r) { let id = r.id; const outras = E.minhas.filter((x) => !(r.url && x.url === r.url)); for (let k = 2; outras.some((x) => x.id === id); k++) id = `${r.id}-${k}`; E.minhas = [...outras, { ...r, id }]; return id; }

function descarregar(nome, texto, tipo) { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([texto], { type: tipo })); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }

// ---------- Ações ----------
const ACOES = {
  ir: (b) => { ecra = b.dataset.e; desenhar(true); },
  fechar, nada: () => avisar('Arrasta este botão para a barra de favoritos.'),
  planear: () => { E.perfil ??= structuredClone(M.PERFIL_BASE); planear(semana()); ecra = 'semana'; diasCarrinho = null; desenhar(true); avisar('Plano criado.'); },
  'planear-falta': () => { planear(semana().filter((d) => !E.plano[d])); diasCarrinho = null; desenhar(); },
  'refazer-dia': (b) => { planear([b.dataset.d]); desenhar(); },
  receita: (b) => verReceita(b.dataset.id, +b.dataset.f || 1),
  trocar: (b) => verTroca(b.dataset.d, +b.dataset.r, +b.dataset.i),
  usar: (b) => {
    const { d, r, i, id, k } = b.dataset; const ref = E.plano[d][r]; const nova = mapa().get(id); const antiga = ref.itens[i].receita; const fator = id && nova.refeicoes[0] === 'S' ? 1 : M.fatorPorcao(nova, +k);
    ref.itens[i] = { receita: id, fator };
    if (ref.refeicao === 'jantar') { const am = E.plano[M.somarDias(d, 1)]?.find((x) => x.refeicao === 'almoco' && !x.feita); const s = am?.itens.find((x) => x.sobra && x.receita === antiga); if (s) { s.receita = id; s.fator = fator; } }
    E.comprado = {}; guardar(); fechar(); desenhar();
  },
  feita: (b) => {
    const ref = E.plano[b.dataset.d][b.dataset.r]; const m = mapa();
    if (ref.feita) { for (const [id, g] of Object.entries(ref.gasto ?? {})) if (E.despensa[id] !== 'sempre') E.despensa[id] = (E.despensa[id] ?? 0) + g; delete ref.feita; delete ref.gasto; } else {
      ref.gasto = {};
      for (const it of ref.itens) { const r = m.get(it.receita); if (!r) continue; for (const [id, g] of Object.entries(M.gramasDoItem(r, it.fator, perfil().pessoas))) { const h = E.despensa[id]; if (typeof h !== 'number') continue; const u = Math.min(h, g); ref.gasto[id] = (ref.gasto[id] ?? 0) + u; if (h - u < 1) delete E.despensa[id]; else E.despensa[id] = h - u; } }
      ref.feita = true;
    }
    guardar(); desenhar();
  },
  mais: () => { mostrar += 40; $('#lista').innerHTML = listaReceitas(); },
  gostar: (b) => { const v = +b.dataset.v; E.gostos[b.dataset.id] = E.gostos[b.dataset.id] === v ? 0 : v; guardar(); const marcado = E.gostos[b.dataset.id] === v; for (const x of $('#janela').querySelectorAll('[data-a=gostar]')) { const on = marcado && x === b; x.classList.toggle('forte', on); x.setAttribute('aria-pressed', on); } },
  'apagar-receita': (b) => { if (!confirm('Apagar esta receita da app?')) return; E.minhas = E.minhas.filter((r) => r.id !== b.dataset.id); guardar(); fechar(); desenhar(); },
  adicionar: verAdicionar,
  'copiar-favorito': () => copiar(FAVORITO, 'Código copiado. Cria um favorito e cola-o no endereço.'),
  modelo: () => descarregar('modelo-receitas.csv', '\uFEFFnome;cozinha;refeicoes;minutos;doses;metodo;ingredientes;passos;url\r\nArroz de tomate;portuguesa;R;25;2;cozido;160 g arroz|2 tomates|1 cebola|1 c. de sopa azeite;Refoga a cebola|Junta o tomate e o arroz;\r\n', 'text/csv'),
  aba: (b) => { abaCarrinho = b.dataset.k; desenhar(); },
  'dias-todos': () => { const d = semana().filter((x) => E.plano[x]); diasCarrinho = diasCarrinho.length === d.length ? [] : d; desenhar(); },
  preco: (b) => { const a = ALIMENTOS[b.dataset.id]; abrir(`${topoJanela(a.nome)}<form data-s="preco" data-id="${a.id}"><label><span>Preço por kg ou litro (€)</span><input name="v" type="number" min="0" max="500" step="0.01" required value="${M.precoDe(a.id, E.precos)}"></label><p class="suave peq">Valor inicial aproximado: ${eur(a.preco)}</p><button class="forte">Guardar preço</button></form>`); },
  'tirar-manual': (b) => { E.manuais.splice(+b.dataset.i, 1); guardar(); desenhar(); },
  arrumar: () => {
    const p = perfil(); const c = M.carrinho(E.plano, diasCarrinho, mapa(), { pessoas: p.pessoas, despensa: E.despensa }); let n = 0;
    for (const l of c.comprar) if (E.comprado[l.id]) { E.despensa[l.id] = (E.despensa[l.id] ?? 0) + l.comprar; n++; }
    E.comprado = {}; guardar(); desenhar(); avisar(`${n} ingredientes passaram para a despensa.`);
  },
  'copiar-lista': () => { const p = perfil(); const c = M.carrinho(E.plano, diasCarrinho, mapa(), { pessoas: p.pessoas, despensa: E.despensa }); const t = Object.entries(SECCOES).map(([k, s]) => { const l = c.comprar.filter((x) => x.seccao === k); return l.length ? `${s}\n${l.map((x) => `- ${x.nome}: ${M.quantidade(x.id, x.comprar)}`).join('\n')}` : ''; }).filter(Boolean); if (E.manuais.length) t.push(`Outras coisas\n${E.manuais.map((x) => `- ${x.nome}`).join('\n')}`); copiar(t.join('\n\n'), 'Lista copiada.'); },
  'tirar-despensa': (b) => { delete E.despensa[b.dataset.id]; guardar(); desenhar(); },
  'tirar-gosto': (b) => { E.perfil.naoGosto.splice(+b.dataset.i, 1); guardar(); desenhar(); },
  exportar: () => descarregar(`refeicoes-${hoje()}.json`, JSON.stringify(E, null, 1), 'application/json'),
};

const FORMULARIOS = {
  gosto: (f) => { E.perfil ??= structuredClone(M.PERFIL_BASE); const termo = f.get('termo').trim(); if (termo && !E.perfil.naoGosto.some((x) => M.normalizar(x.termo) === M.normalizar(termo))) E.perfil.naoGosto.push({ termo, derivados: true }); guardar(); desenhar(); },
  manual: (f) => { E.manuais.push({ nome: f.get('nome').trim() }); guardar(); desenhar(); },
  despensa: (f) => {
    const nao = []; for (const t of f.get('texto').split(/,(?!\d)/)) { if (!t.trim()) continue; const i = M.lerIngrediente(t); if (!i.id) { nao.push(t.trim()); continue; } if (E.despensa[i.id] !== 'sempre') E.despensa[i.id] = (E.despensa[i.id] ?? 0) + i.g; }
    guardar(); desenhar(); if (nao.length) avisar(`Não reconheci: ${nao.join(', ')}`);
  },
  preco: (f, el) => { E.precos[el.dataset.id] = +f.get('v'); guardar(); fechar(); desenhar(); },
  colar: (f) => {
    const t = f.get('texto').trim(); let x;
    try { x = t.startsWith('{') ? JSON.parse(t) : { nome: t.split('\n')[0], ingredientes: t.split('\n').slice(1) }; rascunho = M.prepararReceita(x); verRascunho(); } catch (e) { avisar(e instanceof SyntaxError ? 'O texto copiado está incompleto.' : e.message); }
  },
  rascunho: (f) => {
    const r = rascunho; r.nome = f.get('nome').trim(); r.refeicoes = [f.get('ref')]; r.cozinha = f.get('cozinha'); r.doses = +f.get('doses'); r.minutos = +f.get('minutos'); r.metodo = f.get('metodo'); r.energia = f.get('aparelho') ? [{ aparelho: f.get('aparelho'), min: +f.get('min') || 0 }] : [];
    const id = juntarReceita(r); rascunho = null; guardar(); desenhar(); verReceita(id); avisar('Receita guardada.');
  },
};

const lerJson = async (f) => JSON.parse(await f.text());
async function ficheiroReceitas(f) {
  try {
    const xs = /\.csv$/i.test(f.name) ? M.lerCsv(await f.text()) : [].concat(await lerJson(f)); const erros = []; const porVer = []; let n = 0;
    xs.forEach((x, i) => { try { const r = M.prepararReceita(x); juntarReceita(r); n++; if (r.ingredientes.some((k) => !k.id)) porVer.push(r.nome); } catch { erros.push(i + 1); } });
    guardar(); filtros = { ...filtros, so: 'minhas', texto: '' }; desenhar();
    abrir(`${topoJanela('Importação')}<p>${n} receitas guardadas.</p>${erros.length ? `<div class="aviso erro">Sem nome ou ingredientes: receitas ${erros.join(', ')} do ficheiro.</div>` : ''}${porVer.length ? `<div class="aviso">Têm ingredientes por identificar, que não entram nas contas: ${esc(porVer.join(', '))}</div>` : ''}`);
  } catch { avisar('Não consegui ler o ficheiro.'); }
}
async function reporCopia(f) {
  try {
    const x = await lerJson(f); if (x.versao !== 1 || typeof x.plano !== 'object' || !Array.isArray(x.minhas)) throw new Error('formato');
    if (!confirm('Isto substitui o perfil, o plano, a despensa e as receitas deste aparelho. Continuar?')) return;
    E = { ...vazio(), ...x }; guardar(); diasCarrinho = null; desenhar(true); avisar('Cópia reposta.');
  } catch { avisar('Este ficheiro não é uma cópia da app.'); }
}

const NUMERICOS = ['idade', 'peso', 'altura', 'atividade', 'pessoas', 'minutosSemana', 'minutosFds', 'eurKwh'];
document.addEventListener('click', (ev) => { const b = ev.target.closest('[data-a]'); if (!b) return; if (b.tagName === 'A') ev.preventDefault(); ACOES[b.dataset.a]?.(b); });
document.addEventListener('submit', (ev) => { const f = ev.target; if (!f.dataset.s) return; ev.preventDefault(); FORMULARIOS[f.dataset.s](new FormData(f), f); });
document.addEventListener('input', (ev) => { const el = ev.target; if (el.dataset.f) { filtros[el.dataset.f] = el.value; mostrar = 40; $('#lista').innerHTML = listaReceitas(); } });
document.addEventListener('change', (ev) => {
  const el = ev.target; const s = el.dataset;
  if (el.id === 'ficheiro' && el.files[0]) return void ficheiroReceitas(el.files[0]);
  if (el.id === 'repor' && el.files[0]) return void reporCopia(el.files[0]);
  if (s.ing !== undefined) { rascunho.ingredientes[s.ing].id = el.value || null; return atualizarContas(); }
  if (s.peso !== undefined) { rascunho.ingredientes[s.peso].g = Math.max(0, +el.value || 0); return atualizarContas(); }
  if (s.dia) { diasCarrinho = el.checked ? [...diasCarrinho, s.dia].sort() : diasCarrinho.filter((d) => d !== s.dia); return desenhar(); }
  if (s.comprado) { if (el.checked) E.comprado[s.comprado] = true; else delete E.comprado[s.comprado]; guardar(); return desenhar(); }
  if (s.sempre) { E.despensa[s.sempre] = el.checked ? 'sempre' : 100; guardar(); return desenhar(); }
  if (s.gramas) { E.despensa[s.gramas] = Math.max(0, +el.value || 0); return guardar(); }
  if (!(s.p || s.pb || s.ref || s.hora || s.lista || s.cozinha || s.deriv)) return;
  const p = (E.perfil ??= structuredClone(M.PERFIL_BASE));
  if (s.p) { if (NUMERICOS.includes(s.p)) { if (!el.checkValidity() || el.value === '') { avisar('Valor fora do intervalo.'); el.value = p[s.p]; return; } p[s.p] = +el.value; } else p[s.p] = el.value; }
  if (s.pb) p[s.pb] = el.checked;
  if (s.ref) { p.refeicoes[s.ref].ativa = el.checked; if (!Object.values(p.refeicoes).some((r) => r.ativa)) { p.refeicoes[s.ref].ativa = true; avisar('Deixa pelo menos uma refeição ligada.'); } }
  if (s.hora && el.value) p.refeicoes[s.hora].hora = el.value;
  if (s.lista) p[s.lista] = el.checked ? [...p[s.lista], el.value] : p[s.lista].filter((x) => x !== el.value);
  if (s.cozinha) p.cozinhas[s.cozinha] = +el.value;
  if (s.deriv) p.naoGosto[s.deriv].derivados = el.checked;
  guardar(); desenhar();
});

function desenhar(topo) {
  // Guarda o foco: cada alteração redesenha o ecrã.
  const a = document.activeElement; const chave = a && $('#ecra').contains(a) ? Object.entries(a.dataset).map(([k, v]) => `[data-${k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}="${CSS.escape(v)}"]`).join('') + (a.type === 'checkbox' && a.value !== 'on' ? `[value="${CSS.escape(a.value)}"]` : '') : '';
  $('#menu').innerHTML = [['hoje', 'Hoje'], ['semana', 'Semana'], ['receitas', 'Receitas'], ['carrinho', 'Carrinho'], ['perfil', 'Perfil']].map(([k, t]) => `<button data-a="ir" data-e="${k}"${ecra === k ? ' aria-current="page"' : ''}>${t}</button>`).join('');
  $('#ecra').classList.toggle('largo', ecra === 'hoje'); $('#ecra').innerHTML = ECRAS[ecra]();
  if (topo) { scrollTo(0, 0); $('#ecra').focus({ preventScroll: true }); } else if (chave) $(`#ecra ${chave}`)?.focus({ preventScroll: true });
}

desenhar();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
