{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const A = AMBIENTES, M = MATERIAIS, RAD = Math.PI / 180, corpo = document.body;
const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
const estreito = () => innerWidth <= 760;
const cv = $('#vista'), marcas = $('#marcas'), motor = Motor(cv);
const volta180 = a => ((a + 180) % 360 + 360) % 360 - 180;
const limita = (v, a, b) => Math.max(a, Math.min(b, v));
const suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const cria = (tag, cls, t) => { const e = document.createElement(tag); if (cls) e.className = cls; if (t != null) e.textContent = t; return e; };
const icone = n => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), u = document.createElementNS(s.namespaceURI, 'use'); u.setAttribute('href', '#i-' + n); s.append(u); return s; };
const img = (src, alt = '') => { const i = cria('img'); i.src = src; i.alt = alt; return i; };
const base = id => id.replace(/-2$/, ''), rotulo = id => A[id].nome + (/-2$/.test(id) ? ', outra vista' : '');
const naTela = t => corpo.dataset.tela === t;
const guarda = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };
const onde = $('#onde');
let relogio; const avisa = (t, ms) => { const a = $('#aviso'); a.textContent = t; a.hidden = !t; clearTimeout(relogio); if (ms) relogio = setTimeout(() => avisa(''), ms); };

let atual = null, cam = { g: 0, p: 0, zoom: 1 }, vel = { g: 0, p: 0 }, sai = null, anim = null;
let sujo = true, guiado = null, ficha = null, ultimo = 0, pedido = 0;
const tex = {}, itens = [];

/* ---------- panorâmicas: primeiro a leve, depois a nítida ---------- */
async function baixa(url) { const r = await fetch(url); if (!r.ok) throw Error(url); return createImageBitmap(await r.blob()); }
function leve(id) {
  if (!tex[id]) { const o = tex[id] = { t: null, hd: false }; o.p = baixa(`pano/lo/${id}.jpg`).then(b => { if (!o.t) o.t = motor.textura(b); b.close?.(); }, e => { if (tex[id] === o) delete tex[id]; throw e; }); o.p.catch(() => {}); }
  return tex[id];
}
const qual = matchMedia('(min-width:900px)').matches && motor?.maximo >= 6144 ? 'hd' : 'md';
let alvo = null;
async function nitida(id) {
  const o = leve(id); await o.p; if (o.hd || motor.maximo < 4096) return;
  const b = await baixa(`pano/${qual}/${id}.webp`), serve = () => (id === atual || id === alvo) && tex[id] === o && !o.hd;
  while (sai && serve()) await new Promise(r => setTimeout(r, 60));
  if (!serve()) return b.close?.();
  const velha = o.t; o.t = motor.textura(b); o.hd = true; b.close?.(); motor.apaga(velha); sujo = true;
  // só a cena atual (e a próxima da abertura) ficam em alta, para poupar memória
  for (const k in tex) if (k !== atual && k !== alvo && k !== sai?.id && tex[k].hd) { motor.apaga(tex[k].t); delete tex[k]; leve(k); }
}

/* ---------- câmera ---------- */
const tangente = zoom => (innerWidth > innerHeight ? Math.tan(47 * RAD) * innerHeight / innerWidth : Math.tan(40 * RAD)) * zoom;
function gira(g, p, ms = 900, zoom) {
  anim?.ok(); const de = { ...cam }, dg = volta180(g - cam.g), t0 = performance.now(); vel.g = vel.p = 0; if (calmo) ms = 0;
  return new Promise(ok => { anim = { ok, passo(t) { const k = ms ? limita((t - t0) / ms, 0, 1) : 1, e = suave(k); cam.g = de.g + dg * e; cam.p = de.p + (p - de.p) * e; if (zoom) cam.zoom = de.zoom + (zoom - de.zoom) * e; return k < 1; } }; });
}
const solta = () => { const a = anim; anim = null; a?.ok(); };
function prende() { const l = A[atual]?.limite; cam.p = limita(cam.p, -78, 78); if (l) cam.g = limita(volta180(cam.g), -l, l); }

/* ---------- ir de um ambiente a outro ---------- */
async function vai(id, { porta, ponto } = {}) {
  if (!A[id] || !motor) return;
  const n = ++pedido, c = A[id];
  if (id === atual) { marcas.classList.remove('some'); if (ponto) mostra(ponto); return; }
  fechaFicha(false); marcas.classList.add('some');
  const carga = leve(id).p, linha = $('#carga'), demora = setTimeout(() => { if (n === pedido) linha.hidden = false; }, 300);
  if (porta && atual) await gira(porta[1], limita(porta[2], -14, 10), 620, .86);
  try { await carga; } catch { if (n === pedido) { linha.hidden = true; marcas.classList.remove('some'); avisa('Não consegui carregar este ambiente. Confira a internet e tente de novo.', 4500); } return; } finally { clearTimeout(demora); }
  if (n !== pedido) return; linha.hidden = true;
  let [g, p] = c.olhar;
  if (porta && c.aberto && A[atual].aberto) { g = volta180(porta[1] + A[atual].norte - c.norte); p = -4; }
  if (ponto) [g, p] = ponto;
  else if (estreito()) { // na tela estreita, chega sempre com uma porta ou um ponto à vista
    const perto = [...c.portas.map(q => [q[1], q[2]]), ...c.pontos].filter(q => Math.abs(q[1] - p) < 24).map(q => volta180(q[0] - g)).sort((a, b) => Math.abs(a) - Math.abs(b))[0];
    if (perto !== undefined && Math.abs(perto) > 15) g += perto - Math.sign(perto) * 8; }
  if (atual && tex[atual]?.t) sai = { id: atual, g: cam.g, p: cam.p, zoom: cam.zoom, t0: performance.now(), ms: naTela('inicio') ? 1800 : 950 };
  solta(); atual = id; vel.g = vel.p = 0; cam = { g, p, zoom: 1 }; prende(); sujo = true;
  monta(); escreve(); nitida(id).catch(() => {});
  if (naTela('tour')) { if (location.hash.slice(1) !== id) history.replaceState(null, '', '#' + id); c.portas.forEach(q => A[q[0]] && leve(q[0])); }
  if (ponto) setTimeout(() => n === pedido && naTela('tour') && mostra(ponto), calmo ? 0 : 900);
}

/* ---------- portas e pontos ---------- */
function monta() {
  marcas.replaceChildren(); itens.length = 0;
  const poe = (q, cls, txt, faz, extra) => { const b = cria('button', cls), i = cria('i'); if (cls === 'porta') i.append(icone('seta')); b.append(i, cria('span', '', txt)); b.onclick = faz; b.onfocus = () => { if (b.matches(':focus-visible') && !anim) gira(q[cls === 'porta' ? 1 : 0], q[cls === 'porta' ? 2 : 1], 500); }; marcas.append(b); itens.push({ b, m: b.lastChild.offsetWidth / 2 + 8, ...extra }); return b; };
  for (const q of A[atual].portas) { const foto = q[0].startsWith('foto:'), txt = q[3] || A[q[0]].nome;
    poe(q, 'porta', txt, () => { paraGuiado(); foto ? abreFoto(q[0].slice(5)) : vai(q[0], { porta: q }); }, { g: q[1], p: q[2] }).setAttribute('aria-label', 'Ir para ' + txt); }
  for (const q of A[atual].pontos) poe(q, 'info', q[2], () => { paraGuiado(); ficha === q ? fechaFicha() : mostra(q); }, { g: q[0], p: q[1], q }).setAttribute('aria-label', 'Acabamento: ' + q[2]);
}
function posiciona() {
  const t = tangente(cam.zoom), asp = innerWidth / innerHeight, s = Math.sin(cam.p * RAD), k = Math.cos(cam.p * RAD);
  const mi = $('#mini'), mx = mi.offsetParent && !corpo.classList.contains('com-gaveta') ? mi.offsetLeft - 14 : 1e5, my = mi.offsetTop - 14;
  for (const o of itens) {
    const d = (o.g - cam.g) * RAD, h = o.p * RAD, X = Math.cos(h) * Math.sin(d), Y = Math.sin(h), Z = Math.cos(h) * Math.cos(d);
    const y = Y * k - Z * s, z = Y * s + Z * k, sx = X / z / (t * asp), sy = y / z / t, ve = z > .05 && Math.abs(sx) < 1.1 && Math.abs(sy) < 1.1;
    const x = (sx + 1) / 2 * innerWidth, w = (1 - sy) / 2 * innerHeight;
    // some quando está fora da tela ou por baixo dos controles
    const v = ve && w > 64 && w < innerHeight - (estreito() ? 108 : 66) - (o.q ? 0 : 34) && !(x + (o.q ? 0 : o.m) > mx && w + (o.q ? 0 : 34) > my) && !(w > innerHeight - (estreito() ? 200 : 190) && x < onde.offsetWidth + 80) && x > (o.q ? 14 : o.m) && x < innerWidth - (o.q ? 14 : o.m); if (v !== o.v) { o.v = v; o.b.style.visibility = v ? '' : 'hidden'; o.b.tabIndex = 0; }
    if (v) o.b.style.transform = `translate(${x.toFixed(1)}px,${w.toFixed(1)}px)`;
    if (o.q && o.q === ficha && !estreito()) { const f = $('#ficha'), L = f.offsetWidth, H = f.offsetHeight, fim = innerWidth - ($('#lateral').hidden ? 0 : $('#lateral').offsetWidth);
      const lx = x + 28 + L < fim - 16 ? x + 28 : x - 28 - L; f.style.transform = `translate(${limita(lx, 16, fim - L - 16).toFixed(1)}px,${limita(w - H / 2, 80, innerHeight - H - 74).toFixed(1)}px)`; f.style.visibility = z > .05 ? '' : 'hidden'; }
  }
}
function mostra(q) {
  ficha = q; const f = $('#ficha'), m = M[q[4]], i = $('img', f); i.hidden = !m; if (m) i.src = `amostra/${q[4]}.webp`; $('h3', f).textContent = q[2]; $('p', f).textContent = q[3];
  const b = $('.lk', f); b.hidden = !m; if (m) b.textContent = m[0]; if (m) b.setAttribute('aria-label', `${m[0]}: ver onde mais aparece`); b.onclick = () => { mem = { modo: 'mat', k: q[4] }; location.hash = 'memorial'; };
  f.hidden = true; void f.offsetWidth; f.hidden = false; itens.forEach(o => o.b.classList.toggle('ativo', o.q === q)); if (marcas.classList.contains('sem-pontos')) pontos(true);
  const desvio = estreito() ? 0 : $('#lateral').hidden ? 6 : 14; gira(q[0] + desvio, limita(q[1] - (estreito() ? 10 : 0), -66, 66), 800, .9); sujo = true;
}
function fechaFicha(volta = true) { if (!ficha) return; ficha = null; $('#ficha').hidden = true; itens.forEach(o => o.b.classList.remove('ativo')); if (volta) gira(cam.g, cam.p, 500, 1); }
$('#ficha .fechar').onclick = () => fechaFicha();

/* ---------- textos do tour ---------- */
function escreve() {
  const c = A[atual]; $('#onde h2').textContent = c.nome; $('#onde p').textContent = c.area; $('#conta').textContent = `${ROTEIRO.indexOf(atual) + 1} de ${ROTEIRO.length}`; $('#cena').textContent = c.nome;
  const m = $('#mini img'), s = `planta/${c.piso}.webp`; if (m.getAttribute('src') !== s) m.src = s;
  const r = $('#radar'), H = c.piso === 'terreo' ? 1009 : 956, w = 1 - 16 / 230; r.style.left = `calc(8px + (100% - 16px) * ${c.xy[0] / 1700})`; r.style.top = `calc(8px + (100% - 16px) * ${c.xy[1] / H})`;
  if (!$('#lateral').hidden) enche(); if (!$('#gaveta').hidden) gaveta(c.piso);
  $('#topo [data-nav=tour]').href = '#' + atual;
  if (naTela('tour')) document.title = `${c.nome} · Renan & Ingrid`;
}
const vizinho = d => ROTEIRO[(ROTEIRO.indexOf(atual) + d + ROTEIRO.length) % ROTEIRO.length];
$('#antes').onclick = () => { paraGuiado(); vai(vizinho(-1)); }; $('#depois').onclick = () => { paraGuiado(); vai(vizinho(1)); };
function pontos(v) { marcas.classList.toggle('sem-pontos', !v); $('#b-pontos').setAttribute('aria-pressed', v); if (!v) fechaFicha(); }
$('#b-pontos').onclick = () => pontos(marcas.classList.contains('sem-pontos'));
function mini(v) { corpo.classList.toggle('sem-mini', !v); $('#b-planta').setAttribute('aria-pressed', v); }
$('#b-planta').onclick = () => mini(corpo.classList.contains('sem-mini')); if (estreito()) mini(false);
$('#mini').onclick = () => { planta = A[atual].piso; };
$('#b-fotos').onclick = () => abreFoto(A[atual].fotos[0]);

/* ---------- gaveta de ambientes ---------- */
function gaveta(p) {
  const g = $('#gaveta'), t = $('.trilho', g); $('.abas', g).replaceChildren(...[['terreo', 'Térreo'], ['superior', 'Superior']].map(([k, n]) => { const b = cria('button', '', n); b.setAttribute('aria-selected', k === p); b.onclick = () => gaveta(k); return b; }));
  t.replaceChildren(...ROTEIRO.filter(id => A[id].piso === p).map(id => { const b = cria('button', id === atual ? 'aqui' : ''); b.append(img(`thumb/${id}.webp`), rotulo(id)); b.onclick = () => { paraGuiado(); abreGaveta(false); vai(id); }; return b; }));
  const a = $('.aqui', t); t.scrollLeft = a ? a.offsetLeft - t.clientWidth / 2 + 84 : 0;
}
function abreGaveta(v) { if ($('#gaveta').hidden === !v) return; $('#gaveta').hidden = !v; corpo.classList.toggle('com-gaveta', v); $('#b-amb').setAttribute('aria-expanded', v); if (v) { fechaFicha(); abreLateral(false); gaveta(A[atual].piso); } }
$('#b-amb').onclick = () => { paraGuiado(); abreGaveta($('#gaveta').hidden); };

/* ---------- memorial ---------- */
let mem = { modo: 'amb', k: null }; const NOTA = 'Imagens ilustrativas. Quando houver diferença, vale o memorial.';
function grupos(id, irPara) {
  const pai = document.createDocumentFragment(), dados = MEMORIAL[base(id)];
  for (const g in dados) { const d = cria('div', 'grupo'); d.append(cria('h3', '', g));
    for (const [item, txt, nome] of dados[g]) { const alvo = nome && (A[id].pontos.find(p => p[2] === nome) ? id : base(id)), q = nome && A[alvo].pontos.find(p => p[2] === nome), l = cria(q ? 'button' : 'div', 'lin');
      l.append(cria('b', '', item), cria('span', '', txt)); if (q) { l.append(icone('prox')); l.onclick = () => irPara(alvo, q); } d.append(l); }
    pai.append(d); }
  return pai;
}
function enche() { const l = $('#lateral'), c = $('.corpo', l); $('h2', l).textContent = A[atual].nome; c.scrollTop = 0; c.replaceChildren(grupos(atual, (id, q) => { paraGuiado(); if (estreito()) abreLateral(false); vai(id, { ponto: q }); }));
  const b = cria('button', 'lk', 'Ver o memorial da casa toda'); b.onclick = () => { mem = { modo: 'amb', k: base(atual) }; location.hash = 'memorial'; }; c.append(b, cria('p', 'nota', NOTA)); }
function abreLateral(v) { const l = $('#lateral'); if (l.hidden === !v) return; l.hidden = !v; $('#b-mem').setAttribute('aria-expanded', v); corpo.classList.toggle('com-lateral', v); if (v) { abreGaveta(false); if (estreito()) fechaFicha(); enche(); $('.fechar', l).focus({ preventScroll: true }); } sujo = true; }
$('#b-mem').onclick = () => { paraGuiado(); abreLateral($('#lateral').hidden); }; $('#lateral .fechar').onclick = () => { abreLateral(false); $('#b-mem').focus({ preventScroll: true }); };

const aoPonto = (id, q) => { destino = q; if (location.hash === '#' + id) rota(); else location.hash = id; };
function telaMemorial() {
  const menu = $('#memorial .menu'), q = $('#memorial .quadro'), lista = ROTEIRO.filter(id => !/-2$/.test(id)); if (mem.modo === 'amb' && !mem.k) mem.k = base(atual || 'hall');
  const bt = (t, on, faz) => { const b = cria('button', '', t); b.setAttribute('aria-selected', on); b.onclick = () => { faz(); telaMemorial(); }; return b; };
  const pos = [menu.scrollTop, menu.scrollLeft];
  menu.replaceChildren(bt('Materiais da casa', mem.modo === 'mat', () => mem = { modo: 'mat', k: null }), cria('h3', '', 'Térreo'), ...lista.filter(i => A[i].piso === 'terreo').map(i => bt(A[i].nome, mem.modo === 'amb' && mem.k === i, () => mem = { modo: 'amb', k: i })), cria('h3', '', 'Superior'), ...lista.filter(i => A[i].piso === 'superior').map(i => bt(A[i].nome, mem.modo === 'amb' && mem.k === i, () => mem = { modo: 'amb', k: i })));
  [menu.scrollTop, menu.scrollLeft] = pos; const on = $('[aria-selected=true]', menu); if (on) { const a = on.offsetLeft - menu.clientWidth / 2 + on.offsetWidth / 2, b = on.offsetTop - menu.offsetTop; if (menu.scrollWidth > menu.clientWidth + 4) menu.scrollLeft = a; else if (b < menu.scrollTop || b > menu.scrollTop + menu.clientHeight - 40) menu.scrollTop = b - menu.clientHeight / 2; }
  q.scrollTop = 0; const par = cria('div', 'par'), fig = cria('div', 'fig'), txt = cria('div');
  if (mem.modo === 'amb') { const c = A[mem.k], v = cria('a', 'bt'); v.href = '#' + mem.k; v.append(icone('360'), 'Ver em 360°'); fig.append(img(`foto/${c.fotos[0]}.webp`, c.nome), v); txt.append(cria('h2', '', c.nome), cria('p', '', c.area), grupos(mem.k, aoPonto), cria('p', 'nota', NOTA)); par.append(fig, txt); q.replaceChildren(par); }
  else if (!mem.k) { const g = cria('div', 'mats'); for (const k in M) { const b = cria('button'); b.append(img(`amostra/${k}.webp`), cria('b', '', M[k][0]), M[k][1]); b.onclick = () => { mem = { modo: 'mat', k }; telaMemorial(); }; g.append(b); } q.replaceChildren(cria('h2', '', 'Materiais da casa'), g); }
  else { const i = img(`amostra/${mem.k}.webp`, M[mem.k][0]); i.className = 'amostra'; const todos = cria('button', 'lk', 'Todos os materiais'); todos.onclick = () => { mem.k = null; telaMemorial(); }; fig.append(i, todos); const d = cria('div', 'grupo'); d.append(cria('h3', '', 'Onde aparece'));
    for (const id of ROTEIRO) for (const p of A[id].pontos) if (p[4] === mem.k) { const l = cria('button', 'lin'); l.append(cria('b', '', A[id].nome), cria('span', '', p[2]), icone('prox')); l.onclick = () => aoPonto(id, p); d.append(l); }
    txt.append(cria('h2', '', M[mem.k][0]), cria('p', '', M[mem.k][1]), d); par.append(fig, txt); q.replaceChildren(par); }
}

/* ---------- plantas ---------- */
let planta = 'terreo', tocado = null;
function telaPlantas() {
  const menu = $('#plantas .menu'); menu.replaceChildren(...PLANTAS.flatMap(([k, n], i) => { const b = cria('button', '', n); b.setAttribute('aria-selected', k === planta); b.onclick = () => { planta = k; telaPlantas(); }; return i === 3 ? [cria('i'), b] : [b]; }));
  const on = $('[aria-selected=true]', menu); menu.scrollLeft = on.offsetLeft - menu.clientWidth / 2 + on.offsetWidth / 2;
  const [k, nome, ir] = PLANTAS.find(p => p[0] === planta), i = $('.folha>img'), l = $('.lugares'); previa(null); l.replaceChildren(); i.src = `planta/${k}.webp`; i.alt = 'Planta humanizada: ' + nome; i.onload = cabe; if (i.complete) cabe();
  const ins = $('.instr'); ins.replaceChildren();
  if (ir) { const a = cria('a', '', 'Ver este ambiente em 360°'); a.href = '#' + ir; ins.append(a); return; }
  if (k === 'implantacao') { ins.textContent = 'A casa no lote, com jardim, garagem e piscina'; return; }
  ins.textContent = 'Toque em um ponto para entrar no ambiente'; const H = k === 'terreo' ? 1009 : 956;
  const poe = (xy, n, titulo, area, foto, href, faz) => { const b = cria('button', n === '' ? 'peq' : ''); b.append(cria('i', '', n)); b.style.left = xy[0] / 17 + '%'; b.style.top = xy[1] / H * 100 + '%'; b.setAttribute('aria-label', titulo);
    const ver = () => previa(b, titulo, area, foto, href, faz); b.onpointerenter = e => e.pointerType === 'mouse' && ver(); b.onpointerleave = e => e.pointerType === 'mouse' && previa(null); b.onfocus = () => b.matches(':focus-visible') && ver();
    b.onclick = () => { if (estreito() && tocado !== b) return ver(); faz ? faz() : location.hash = href; }; l.append(b); };
  for (const id of ROTEIRO) if (A[id].piso === k) poe(A[id].rot || A[id].xy, /-2$/.test(id) || id === 'adega' ? '' : A[id].n ?? '', rotulo(id), A[id].area, `thumb/${id}.webp`, id);
  if (k === 'terreo') poe([1553, 262], 12, 'WC Deck', 'Imagem do projeto', 'foto/wc-deck.webp', null, () => abreFoto('wc-deck'));
}
function cabe() {
  const f = $('.folha'), i = $('.folha>img'), p = $('.palco'); if (!i.naturalWidth || !naTela('plantas')) return; const r = i.naturalWidth / i.naturalHeight, W = p.clientWidth, H = p.clientHeight, vira = r > 1.3 && H > W * 1.15;
  const w = vira ? Math.min(H, W * r) : Math.min(W, H * r); f.style.width = w + 'px'; f.style.height = w / r + 'px'; f.style.transform = vira ? 'rotate(90deg)' : ''; f.style.setProperty('--r', vira ? '-90deg' : '0deg');
}
function previa(b, titulo, area, foto, href, faz) {
  const v = $('#previa'); $$('.lugares .on').forEach(e => e.classList.remove('on')); tocado = b; $('.instr').style.visibility = b && estreito() ? 'hidden' : ''; if (!b) { v.hidden = true; return; } b.classList.add('on');
  $('img', v).src = foto; const s = $('span', v); s.textContent = titulo; s.append(cria('small', '', area)); v.removeAttribute('href'); v.onclick = faz || null; if (href) v.href = '#' + href; v.hidden = false;
  const r = b.getBoundingClientRect(), L = 216, H = v.offsetHeight; v.style.left = limita(r.left + 18 - L / 2, 12, innerWidth - L - 12) + 'px'; v.style.top = (r.top - H - 8 > 70 ? r.top - H - 8 : r.bottom + 8) + 'px';
}

/* ---------- imagens ---------- */
const FOTOS = []; for (const id of ROTEIRO) for (const f of A[id].fotos) if (!FOTOS.some(x => x[0] === f)) FOTOS.push([f, id]);
// cada imagem pertence ao ambiente em que é a principal ou a primeira citação
for (const x of FOTOS) { const d = ROTEIRO.find(id => A[id].fotos[0] === x[0]); if (d) x[1] = d; } FOTOS.sort((a, b) => ROTEIRO.indexOf(base(a[1])) - ROTEIRO.indexOf(base(b[1])));
let foto = 0; const trilho = $('#imagens .trilho');
function telaImagens() { if (!trilho.children.length) trilho.append(...FOTOS.map(([f, id]) => { const d = cria('div'), i = cria('img'); i.loading = 'lazy'; i.src = `foto/${f}.webp`; i.alt = A[id].nome; d.append(i); return d; })); trilho.scrollLeft = foto * trilho.clientWidth; legenda(); }
function legenda() { const id = FOTOS[foto][1], d = FOTOS[foto][0] === 'wc-deck'; $('.leg h2').textContent = d ? 'WC Deck' : A[id].nome; $('.leg p').textContent = `${foto + 1} de ${FOTOS.length}`; $('.ver').href = '#' + id; }
trilho.onscroll = () => { if (!naTela('imagens')) return; const n = limita(Math.round(trilho.scrollLeft / trilho.clientWidth), 0, FOTOS.length - 1); if (n !== foto) { foto = n; legenda(); } };
let rumo = null, fimRumo; // cliques rápidos somam, em vez de se perder
const passa = d => { rumo = limita((rumo ?? foto) + d, 0, FOTOS.length - 1); clearTimeout(fimRumo); fimRumo = setTimeout(() => { rumo = null; }, 900); trilho.scrollTo({ left: rumo * trilho.clientWidth, behavior: calmo ? 'auto' : 'smooth' }); };
trilho.onpointerdown = () => { rumo = null; };
$('#imagens .ant').onclick = () => passa(-1); $('#imagens .prox').onclick = () => passa(1);
function abreFoto(f) { paraGuiado(); foto = Math.max(0, FOTOS.findIndex(x => x[0] === f)); location.hash = 'imagens'; }

/* ---------- passeio guiado ---------- */
const espera = ms => new Promise(r => setTimeout(r, ms));
function marcaGuiado(v) { const b = $('#b-guiado'); b.setAttribute('aria-pressed', v); b.dataset.dica = v ? 'Pausar' : 'Passeio guiado'; b.setAttribute('aria-label', b.dataset.dica); $('use', b).setAttribute('href', v ? '#i-pausa' : '#i-play'); }
async function comecaGuiado() {
  const eu = guiado = {}, vivo = () => guiado === eu && naTela('tour'); marcaGuiado(true); abreGaveta(false); abreLateral(false); fechaFicha();
  while (vivo()) {
    await espera(1300); if (!vivo()) return; const c = A[atual]; await gira(cam.g + (c.limite ? 25 : 46), cam.p, 6500); if (!vivo()) return;
    const d = q => Math.abs(volta180(q[0] - cam.g)) + Math.abs(q[1]) * .6; mostra(c.pontos.reduce((a, b) => d(b) < d(a) ? b : a)); await espera(4200); if (!vivo()) return; await vai(vizinho(1));
  }
}
function paraGuiado() { if (!guiado) return; guiado = null; solta(); marcaGuiado(false); }
$('#b-guiado').onclick = () => guiado ? paraGuiado() : comecaGuiado();

/* ---------- mãos, roda e teclado ---------- */
const dedos = new Map(); let pinca = 0;
const zoom = f => { cam.zoom = limita(cam.zoom * f, .42, 1.22); sujo = true; };
cv.onpointerdown = e => { if (!naTela('tour')) return; paraGuiado(); solta(); dedos.set(e.pointerId, [e.clientX, e.clientY]); cv.setPointerCapture(e.pointerId); cv.classList.add('pega'); vel.g = vel.p = 0; abreGaveta(false); if (estreito()) abreLateral(false); };
cv.onpointermove = e => { const a = dedos.get(e.pointerId); if (!a) return; const x = e.clientX, y = e.clientY;
  if (dedos.size === 1) { const k = 2 * Math.atan(tangente(cam.zoom)) / RAD / innerHeight, dg = -(x - a[0]) * k, dp = (y - a[1]) * k; cam.g += dg; cam.p += dp; vel = { g: vel.g * .6 + dg * .4, p: vel.p * .6 + dp * .4, t: e.timeStamp }; prende(); sujo = true; }
  dedos.set(e.pointerId, [x, y]); if (dedos.size === 2) { const [p, q] = [...dedos.values()], d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (pinca) zoom(pinca / d); pinca = d; } };
cv.onpointerup = cv.onpointercancel = e => { dedos.delete(e.pointerId); pinca = 0; if (e.timeStamp - vel.t > 90 || calmo) vel.g = vel.p = 0; if (!dedos.size) cv.classList.remove('pega'); };
cv.addEventListener('wheel', e => { e.preventDefault(); if (!naTela('tour')) return; paraGuiado(); solta(); zoom(Math.exp(limita(e.deltaY, -80, 80) * .0016)); }, { passive: false });
addEventListener('keydown', e => {
  if (!$('#guia').hidden) { if (e.key === 'Escape') fechaGuia(); return; }
  if (naTela('imagens')) { if (e.key === 'ArrowRight') { e.preventDefault(); passa(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); passa(-1); } }
  if (e.key === 'Escape') { if (guiado) { paraGuiado(); fechaFicha(); return; } if (!naTela('tour')) { if (!naTela('inicio') && visitou) location.hash = atual; } else if (ficha) fechaFicha(); else if (!$('#lateral').hidden) { abreLateral(false); $('#b-mem').focus({ preventScroll: true }); } else if (!$('#gaveta').hidden) { abreGaveta(false); $('#b-amb').focus({ preventScroll: true }); } return; }
  if (!naTela('tour')) return; const v = { ArrowLeft: [-1.6, 0], ArrowRight: [1.6, 0], ArrowUp: [0, 1.2], ArrowDown: [0, -1.2] }[e.key], f = document.activeElement;
  if (v && !f?.closest('#lateral, #gaveta, #topo')) { e.preventDefault(); paraGuiado(); solta(); vel = { g: vel.g + v[0], p: vel.p + v[1] }; }
  if (e.key === '+' || e.key === '=') zoom(.9); if (e.key === '-') zoom(1.1);
});
addEventListener('resize', () => { sujo = true; if (naTela('plantas')) { cabe(); previa(null); } if (naTela('imagens')) trilho.scrollLeft = foto * trilho.clientWidth; });

/* ---------- instruções e tela cheia ---------- */
const fundo = v => ['#topo', '#tour', '#marcas', '#vista'].forEach(s => { $(s).inert = v; });
function abreGuia() { paraGuiado(); $('#guia').hidden = false; fundo(true); $('#guia .bt').focus({ preventScroll: true }); }
function fechaGuia() { $('#guia').hidden = true; fundo(false); guarda('tour-guia', '1'); cv.focus({ preventScroll: true }); }
$('#ajuda').onclick = abreGuia; $('#guia').onclick = fechaGuia;
if (document.fullscreenEnabled) $('#tela').onclick = () => { (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {}); }; else $('#tela').hidden = true;
$$('[data-dica]').forEach(b => b.setAttribute('aria-label', b.dataset.dica));

/* ---------- laço de desenho ---------- */
function quadro(t) {
  requestAnimationFrame(quadro); const dt = Math.min(50, t - ultimo); ultimo = t; if (!atual || !tex[atual]?.t || !(naTela('tour') || naTela('inicio'))) return;
  if (anim) { const a = anim; if (!a.passo(t)) { if (anim === a) anim = null; a.ok(); } prende(); sujo = true; }
  else if (!dedos.size && Math.abs(vel.g) + Math.abs(vel.p) > .01) { cam.g += vel.g * dt / 16.7; cam.p += vel.p * dt / 16.7; const f = Math.pow(.93, dt / 16.7); vel.g *= f; vel.p *= f; prende(); sujo = true; }
  else if (naTela('inicio') && !calmo) { cam.g += dt * .0018; sujo = true; }
  if (sai) sujo = true; if (!sujo) return; sujo = false; motor.ajusta();
  const b = { t: tex[atual].t, g: cam.g, p: cam.p, z: tangente(cam.zoom) }; let a = null, m = 1;
  if (sai) { const k = calmo ? 1 : limita((t - sai.t0) / sai.ms, 0, 1), e = suave(k);
    if (k >= 1 || !tex[sai.id]?.t) { sai = null; marcas.classList.remove('some'); }
    else { a = { t: tex[sai.id].t, g: sai.g, p: sai.p, z: tangente(sai.zoom * (1 - .3 * e)) }; b.z *= 1.16 - .16 * e; m = suave(limita(k * 1.25 - .1, 0, 1)); } }
  else if (!anim || ficha) marcas.classList.remove('some');
  motor.desenha(a, b, m); if (naTela('tour')) { posiciona(); const r = $('#radar'); r.style.setProperty('--g', (A[atual].norte + cam.g).toFixed(1) + 'deg'); r.style.setProperty('--a', (2 * Math.atan(b.z * innerWidth / innerHeight) / RAD).toFixed(1) + 'deg'); }
}

/* ---------- abertura: troca de ambiente sozinha ---------- */
const CAPA = ['hall', 'jantar', 'gourmet', 'master', 'escritorio']; let vezCapa = 0;
async function capa() {
  const eu = ++vezCapa, vivo = () => eu === vezCapa && naTela('inicio'); if (!CAPA.includes(atual)) await vai('hall');
  while (vivo()) { await espera(9000); if (!vivo() || calmo) return; const id = CAPA[(CAPA.indexOf(atual) + 1) % CAPA.length]; alvo = id; try { await nitida(id); } catch { continue; } if (!vivo()) return; if (!document.hidden) await vai(id); alvo = null; }
}
$('#cena').onclick = () => { location.hash = atual; };

/* ---------- telas pelo endereço (#plantas, #cozinha...) ---------- */
let destino = null, visitou = false;
function rota() {
  let h = location.hash.slice(1);
  if (!motor && A[h]) { foto = Math.max(0, FOTOS.findIndex(x => x[0] === A[h].fotos[0])); avisa('Este navegador não mostra o 360°. Aqui estão as imagens deste ambiente.', 5000); return location.replace('#imagens'); }
  const q = destino; destino = null; if (!A[h] && !['plantas', 'memorial', 'imagens'].includes(h)) h = 'inicio';
  const t = A[h] ? 'tour' : h, antes = corpo.dataset.tela; if (t !== 'tour') { paraGuiado(); abreGaveta(false); abreLateral(false); fechaFicha(false); if (!$('#guia').hidden) { $('#guia').hidden = true; fundo(false); } }
  if (t !== 'inicio') { vezCapa++; alvo = null; } corpo.dataset.tela = t; sujo = true; $$('#topo nav a').forEach(a => { a.dataset.nav === t ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  if (t !== 'tour') { document.title = { inicio: 'Passeio virtual', plantas: 'Plantas', memorial: 'Memorial', imagens: 'Imagens' }[t] + ' · Renan & Ingrid'; }
  if (t === 'tour') { $('#topo [data-nav=tour]').href = '#' + h; visitou = true; const igual = h === atual; vai(h, { ponto: q }); if (igual) { escreve(); if (antes === 'inicio') gira(...A[h].olhar, 1400); A[h].portas.forEach(p => A[p[0]] && leve(p[0])); nitida(h).catch(() => {}); }
    if (antes !== 'tour' && !q && !guarda('tour-guia')) abreGuia(); }
  if (t === 'inicio' && motor) capa(); if (t === 'plantas') telaPlantas(); if (t === 'memorial') telaMemorial(); if (t === 'imagens') telaImagens();
}
addEventListener('hashchange', rota); addEventListener('click', e => { const a = e.target.closest?.('a[href^="#"]'); if (!a) return; if (a.hash === location.hash) { e.preventDefault(); rota(); } });
if (!motor) corpo.classList.add('sem-3d'); rota(); if (motor) requestAnimationFrame(quadro);
cv.addEventListener('webglcontextlost', () => avisa('O passeio pausou. Recarregue a página para continuar.'));
window.passeio = { vai, estado: () => ({ atual, cam: { ...cam }, hd: tex[atual]?.hd, sai: !!sai, tela: corpo.dataset.tela, guiado: !!guiado, ficha: ficha?.[2], tex: Object.entries(tex).map(([k, v]) => k + (v.hd ? '*' : '')) }) };
}
