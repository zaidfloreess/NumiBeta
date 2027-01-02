// Pantallas de Numi. Los cálculos viven en motor.js y aprende.js; los alimentos, en alimentos.js.
{
const MOV = window.NUMI_MOVIL || null; // funciones del teléfono (nativo.js)
const $ = s => document.querySelector(s), vista = $('#vista'), hoja = $('#hoja');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const N = x => Math.round(x || 0).toLocaleString('es-MX'), din = x => '$' + N(x), num = v => { const n = parseFloat(String(v).replace(',', '.')); return Number.isFinite(n) ? n : 0; };
const lim = (v, a, b) => Math.min(b, Math.max(a, v)), uid6 = () => Math.random().toString(36).slice(2, 10);
const IC = {
  amor: '<path d="M12 20s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 7.500 2.800C19.500 15.400 12 20 12 20z"/>', info: '<path d="M12 11v6.500M12 6.500h.01"/>',
  bascula: '<rect x="3.500" y="4" width="17" height="16" rx="4"/><path d="M8 10.500a5.500 5.500 0 0 1 8 0l-2.500 2.500h-3zM12 12l1.500-3"/>',
  chat: '<path d="M4 5h16v11H11l-5 4v-4H4z"/><path d="M8.500 10.500h.01M12 10.500h.01M15.500 10.500h.01"/>', chispa: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>', percha: '<path d="M12 9V7.500A2.500 2.500 0 1 0 9.500 5M12 9 3 16.500C2 17.500 2.500 19 4 19h16c1.500 0 2-1.500 1-2.500Z"/>', graf: '<path d="M4 20h16M7 20v-6M12 20V6M17 20V11"/>', reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.500 2"/>',
  hoy: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/>', cocina: '<path d="M4 10h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 10h20M9 6c0-2 2-1 2-3M13 6c0-2 2-1 2-3"/>', plan: '<rect x="4" y="5" width="16" height="16" rx="3"/><path d="M4 10h16M8 3v4M16 3v4M8 15l2.5 2.5L16 13"/>',
  gente: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7M16 4.5a4 4 0 0 1 0 7M18 14.500c2.500 1 4 3.500 4 6.500"/>', yo: '<circle cx="12" cy="8" r="4.500"/><path d="M4 21c0-4.500 3.500-7.500 8-7.500s8 3 8 7.500"/>',
  foto: '<path d="M3 8h4l2-3h6l2 3h4v12H3z"/><circle cx="12" cy="13.500" r="4"/>', busca: '<circle cx="11" cy="11" r="7"/><path d="m16.500 16.500 5 5"/>', luna: '<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>', vida: '<circle cx="12" cy="12" r="4.500"/><path d="M12 1.500V4M12 20v2.500M1.500 12H4M20 12h2.500M4.600 4.600l1.800 1.800M17.600 17.600l1.800 1.800M19.400 4.600l-1.800 1.800M6.400 17.600l-1.800 1.800"/>', izq: '<path d="m15 5-7 7 7 7"/>', der: '<path d="m9 5 7 7-7 7"/>', cerrar: '<path d="M6 6l12 12M18 6 6 18"/>', mas: '<path d="M12 5v14M5 12h14"/>', menos: '<path d="M5 12h14"/>', ok: '<path d="m5 12.5 4.500 4.500L19 7.500"/>', guarda: '<path d="M6 4h12v17l-6-4.500L6 21z"/>', comparte: '<path d="M12 15V4M7.500 8 12 3.500 16.500 8M5 13v7h14v-7"/>', meta: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>', ajustes: '<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.500"/><circle cx="8" cy="17" r="2.500"/>', brote: '<path d="M12 22V12M12 14C3 14 2 7 4 4 10 4 13 8 12 14ZM12 11C12 6 16 4 21 5 21 10 18 13 12 11Z"/>', gota: '<path d="M12 3c4 5 6.500 8 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 11 8 8 12 3z"/>', escudo: '<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z"/><path d="m9 9.500 6 5M15 9.500l-6 5"/>', mas3: '<circle cx="12" cy="5" r="1.300"/><circle cx="12" cy="12" r="1.300"/><circle cx="12" cy="19" r="1.300"/>', pesa: '<path d="M8 12h8M5 7v10M8 5v14M16 5v14M19 7v10M2 10v4M22 10v4"/>', cambia: '<path d="M4 9a8 8 0 0 1 14-3l2 2M20 4v4h-4M20 15a8 8 0 0 1-14 3l-2-2M4 20v-4h4"/>'
};
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

/* ---------- Numi de neón: capas de imagen sobre un marco de 160 x 200 ---------- */
const capaN = (n, x = 10, y = 60, w = 140, h = 140) => `<image href="img/${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const caraN = k => { const [o, b, x = ''] = NUMI.CARAS[k], m = capaN('n-b-' + b, 40, 118, 80, 64); return `<g class="ojos">${capaN('n-o-' + o, 40, 118, 80, 64)}</g><g class="boca">${k === 'come' ? `<g class="mastica">${m}</g>` : m}</g>${x}`; };
const ropaDe = r => r && typeof r === 'object' ? r : {}, topeN = r => { const c = NUMI.vale('cabeza', ropaDe(r).cabeza); return c ? c.y : 80; };
function semilla(_, alt, o = {}) {
  const rp = ropaDe(o.ropa), cab = NUMI.vale('cabeza', rp.cabeza), len = NUMI.vale('ojos', rp.ojos), cue = NUMI.vale('cuello', rp.cuello), g0 = NUMI.CARAS[o.gesto] ? o.gesto : 'base', y = topeN(rp) - 2;
  return `<svg viewBox="${o.vb || `6 ${y} 148 ${200 - y}`}" ${o.vivo ? `class="vivo" data-g="${g0}"` : o.mir ? 'class="mir"' : `data-g="${g0}"`} ${alt ? `role="img" aria-label="${esc(alt)}"` : 'aria-hidden="true"'}><ellipse class="piso" cx="80" cy="194" rx="66" ry="9" fill="url(#gpiso)"/><g class="cpo"><g class="bz b1">${capaN('n-brazo1')}</g><g class="bz b2">${capaN('n-brazo2')}</g>${cab && !cab.br ? '' : `<g class="crece-numi">${capaN('n-brote')}</g>`}${capaN('n-cuerpo')}${len && len.bajo ? capaN('r-' + rp.ojos) : ''}<g class="cara">${o.vivo ? Object.keys(NUMI.CARAS).map(k => `<g class="g g-${k}">${caraN(k)}</g>`).join('') : caraN(g0)}</g>${cue ? capaN('r-' + rp.cuello) : ''}${len && !len.bajo ? `<g class="lentes">${capaN('r-' + rp.ojos)}</g>` : ''}${cab ? capaN('r-' + rp.cabeza) : ''}</g></svg>`;
}
const CARITA = '38 108 84 84'; // recorte de la pura cara
const luzR = (e, c = '') => `<img class="luz ${c}" src="img/bo-${ETAPAS[lim(e, 0, ETAPAS.length - 1)][0]}.webp" alt="" width="480" height="480" decoding="async" draggable="false">`;
const LUZC = ['#c9b3bd', '#a5dc6c', '#a5dc6c', '#8fd36a', '#6fd0a0', '#6ed07f', '#5fd39a', '#ff9cc0', '#ff9a52', '#ffcb45', '#a88bff'];

/* ---------- datos y guardado ---------- */
let gC = null, tL = 0;
const LS = 'numi-v1', vacio = () => ({ v: 1, u: 0, perfil: null, pesos: [], adj: 0, adjLog: [], casa: [], precios: {}, propios: [], recetas: [], plan: null, pres: { monto: 900, per: 'semana', personas: 1, repetir: false }, compra: {}, publicadas: 0, social: null, modo: 'formula', apr: null, tour: 0, retosOk: [], salva: '' });
let core = vacio(), days = {}, hoy = iso(new Date()), F = hoy, tab = 'hoy';
let sample = null, assets = null, db = null, user = null, uid = null, listo = false, sucio = false;
/* Lo que llega de un archivo, del teléfono o de la nube no es de confianza: se le quita lo que podría volverse código
   y se descarta lo que no tiene la forma esperada. Todo lo guardado entra por aquí antes de pintarse. */
const esObj = x => !!x && typeof x === 'object' && !Array.isArray(x), esFecha = v => /^\d{4}-\d\d-\d\d$/.test(v);
const limpio = (x, n = 0) => typeof x === 'string' ? x.replace(/[<>"`]/g, c => ({ '<': '‹', '>': '›', '"': '”', '`': '´' })[c]) : !x || typeof x !== 'object' ? x : n > 12 ? null
  : Array.isArray(x) ? x.map(y => limpio(y, n + 1)) : Object.fromEntries(Object.entries(x).filter(([k]) => k !== '__proto__').map(([k, v]) => [limpio(k), limpio(v, n + 1)]));
const aNum = (o, ks) => { if (esObj(o)) for (const k of ks) if (o[k] != null && typeof o[k] !== 'number') o[k] = num(o[k]); };
const sanoCore = c => {
  const b = vacio(), r = { ...b, ...limpio(esObj(c) ? c : {}) };
  for (const k in b) if (Array.isArray(b[k]) ? !Array.isArray(r[k]) : esObj(b[k]) && !esObj(r[k])) r[k] = b[k];
  for (const k of ['perfil', 'plan', 'social', 'apr']) if (!esObj(r[k])) r[k] = null;
  r.propios = r.propios.filter(f => esObj(f) && typeof f.id === 'string' && typeof f.n === 'string');
  aNum(r.perfil, ['edad', 'alt', 'peso', 'pmeta', 'comidas', 'min', 'veces']); aNum(r.pres, ['monto', 'personas']); r.propios.forEach(f => aNum(f, ['k', 'p', 'h', 'f', 'fi', 'pr', 'u'])); r.pesos = r.pesos.filter(esObj); r.pesos.forEach(x => aNum(x, ['k'])); return r;
};
const sanoDias = d => Object.fromEntries(Object.entries(esObj(d) ? d : {}).filter(([k, v]) => esFecha(k) && esObj(v)).map(([k, v]) => [k, limpio(v)]));
try { const s = JSON.parse(localStorage.getItem(LS) || 'null'); if (s) { core = sanoCore(s.core); days = sanoDias(s.days); } } catch { }
const alDia = () => { recalcula(core, days); gC = null; }; // no cambia la fecha de guardado: así nunca tapa lo anotado en otro dispositivo
const escribeL = () => { clearTimeout(tL); tL = 0; try { localStorage.setItem(LS, JSON.stringify({ core, days })); } catch { } };
const local = () => { gC = null; if (!tL) tL = setTimeout(escribeL, 250); };
addEventListener('pagehide', () => tL && escribeL()); document.addEventListener('visibilitychange', () => document.hidden && tL && escribeL());
const cola = new Set(); let corre = false, reloj = 0, avisado = false;
if (core.perfil) { alDia(); local(); }
function guarda(que = 'core') {
  const o = que === 'core' ? core : (days[que] = days[que] || {}); o.u = Date.now(); local();
  cola.add(que); clearTimeout(reloj); reloj = setTimeout(sube, 700); if (core.social) publica();
}
async function sube() {
  if (corre || !db || !uid || !listo) return; corre = true;
  while (cola.size) {
    const q = [...cola][0]; cola.delete(q);
    try { await db.doc(`data/users/${uid}/${q === 'core' ? 'core' : 'd-' + q}`).set(JSON.parse(JSON.stringify(q === 'core' ? core : days[q]))); }
    catch (e) { if (!avisado) { avisado = true; aviso('Por ahora tus datos se guardan solo en este dispositivo.'); } if (e && e.code === 'unavailable') { cola.add(q); setTimeout(sube, 8000); break; } }
  }
  corre = false;
}
function recibe(snap) {
  if (snap.metadata.fromCache) return; let cambio = false; const vistos = new Set();
  for (const s of snap.docs) {
    const k = s.id === 'core' ? 'core' : s.id.slice(2), r = limpio(JSON.parse(JSON.stringify(s.data()))), l = k === 'core' ? core : days[k]; vistos.add(k);
    if ((r.u || 0) > ((l && l.u) || 0)) { if (k === 'core') core = sanoCore(r); else days[k] = r; cambio = true; }
    else if (!listo && l && l.u > (r.u || 0)) cola.add(k);
  }
  if (!listo) { if (core.u && !vistos.has('core')) cola.add('core'); for (const k in days) if (days[k].u && !vistos.has(k)) cola.add(k); listo = true; sube(); }
  if (cambio) { alDia(); local(); ponLook(); if (hoja.open || vista.contains(document.activeElement) && /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) sucio = true; else pinta(); }
}

/* ---------- pintar sin redibujar: compara y toca solo lo que cambió ---------- */
const claveN = n => n.nodeType === 1 ? n.id || n.dataset.k || (n.dataset.a ? n.dataset.a + '|' + (n.dataset.v ?? '') : '') : '';
function morfa(a, b) {
  if (a.nodeType !== 1) { if (a.data !== b.data) a.data = b.data; return; }
  if (a.isEqualNode(b)) return; const anim = a.hasAttribute('data-ba');
  for (const { name } of [...a.attributes]) if (!b.hasAttribute(name) && !(anim && name === 'style')) a.removeAttribute(name);
  for (const { name, value } of [...b.attributes]) if (a.getAttribute(name) !== value && !(anim && name === 'style')) a.setAttribute(name, value);
  if (a.hasAttribute('data-cu') || b.hasAttribute('data-fijo')) return;
  if (a.tagName === 'INPUT') { const v = b.getAttribute('value'); if (v != null && a !== document.activeElement && a.type !== 'file' && a.value !== v) a.value = v; return; }
  if (a.tagName === 'TEXTAREA') return;
  hijos(a, b); if (a.tagName === 'SELECT') { const s = b.querySelector('[selected]'); if (s) a.value = s.value; }
}
function hijos(a, b) {
  const mapa = new Map(); for (const n of a.childNodes) { const k = claveN(n); if (k && !mapa.has(k)) mapa.set(k, n); }
  let at = a.firstChild;
  for (const nb of [...b.childNodes]) {
    const k = claveN(nb); let na;
    if (k) { na = mapa.get(k); mapa.delete(k); if (na && na.nodeName !== nb.nodeName) na = null; } else { na = at; while (na && (claveN(na) || na.nodeName !== nb.nodeName)) na = na.nextSibling; }
    if (na) { if (na === at) at = at.nextSibling; else a.insertBefore(na, at); morfa(na, nb); }
    else { if (nb.nodeType === 1) nb.classList.add('nace'); a.insertBefore(nb, at); }
  }
  while (at) { const s = at.nextSibling; at.remove(); at = s; }
}
const pon = (e, html) => { const t = document.createElement('template'); t.innerHTML = html; hijos(e, t.content); };

/* ---------- avisos y hojas ---------- */
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
let tA; function aviso(t, deshacer, g = 'feliz') {
  const a = $('#aviso'); a.innerHTML = `${semilla(0, '', { gesto: g, vb: CARITA, ropa: { ojos: (core.ropa || {}).ojos } })}<span>${esc(t)}</span>${deshacer ? '<button class="x" id="deshace">Deshacer</button>' : ''}`; a.classList.toggle('con', !!deshacer); a.classList.remove('ve');
  if (deshacer) $('#deshace').onclick = () => { a.classList.remove('ve'); deshacer(); };
  try { a.hidePopover(); a.showPopover(); } catch { } a.offsetWidth; a.classList.add('ve'); clearTimeout(tA); tA = setTimeout(() => { a.classList.remove('ve'); setTimeout(() => { try { if (!a.classList.contains('ve')) a.hidePopover(); } catch { } }, 420); }, deshacer ? 5200 : 2600);
}
let tC = 0, alCerrar = null, tituloH = '';
function abre(t, cuerpo, pie = '', o = {}) {
  clearTimeout(tC); hoja.classList.remove('sale'); hoja.style.transform = '';
  const cont = `${o.img ? `<div class="portada" data-k="po">${o.img}</div><h2 id="titulo" style="font-size:27px">${esc(t)}</h2>` : ''}${cuerpo}`, cx = c => `<button class="x r ${c}" data-a="cierra" aria-label="Cerrar">${ic('cerrar')}</button>`;
  if (hoja.open && tituloH === t && !$('.portada') === !o.img) { pon($('.cuerpo'), cont); let p = $('.pie'); if (!pie) p && p.remove(); else { if (!p) { p = document.createElement('div'); p.className = 'pie'; hoja.append(p); } pon(p, pie); } if (hoja.querySelector('[data-ba]')) mueve(hoja); return; }
  tituloH = t; hoja.innerHTML = `<div class="asa"></div>${o.img ? cx('cerrar') : `<div class="cab"><h2 id="titulo">${esc(t)}</h2>${cx('')}</div>`}<div class="cuerpo pila g">${cont}</div>${pie ? `<div class="pie">${pie}</div>` : ''}`;
  if (!hoja.open) { hoja.classList.toggle('vuelo', !!o.desde && !quieto); hoja.showModal(); if (o.desde) vuela(o.desde); }
  if (hoja.querySelector('[data-ba]')) mueve(hoja);
}
function cierra(cb) { if (!hoja.open) { if (typeof cb === 'function') cb(); return; } alCerrar = typeof cb === 'function' ? cb : null; hoja.classList.add('sale'); clearTimeout(tC); tC = setTimeout(() => hoja.close(), quieto ? 0 : 190); }
hoja.addEventListener('cancel', e => { if (e.target !== hoja) return; e.preventDefault(); cierra(); });
hoja.addEventListener('close', () => { if (ctrl) ctrl.abort(); clearInterval(tT); hoja.innerHTML = ''; hoja.classList.remove('sale'); hoja.style.transform = ''; sucio = false; const f = alCerrar; alCerrar = null; if (f) f(); else pinta(); if (caen) { suelta(caen); comenta(caen); caen = null; } });
hoja.addEventListener('click', e => { if (e.target === hoja) cierra(); });
{ let y0 = null, d = 0; // arrastrar hacia abajo para cerrar
  hoja.addEventListener('pointerdown', e => { if (e.target.closest('.asa,.cab') && !e.target.closest('button') && innerWidth < 900) { y0 = e.clientY; d = 0; } });
  addEventListener('pointermove', e => { if (y0 == null) return; d = Math.max(0, e.clientY - y0); hoja.style.transform = `translateY(${d}px)`; });
  const fin = () => { if (y0 == null) return; y0 = null; if (d > 90) cierra(); else { hoja.style.transition = 'transform .25s'; hoja.style.transform = ''; setTimeout(() => hoja.style.transition = '', 260); } }; addEventListener('pointerup', fin); addEventListener('pointercancel', fin); }
const btn = (a, t, c = 'b', x = '') => `<button class="${c}" data-a="${a}" ${x}>${t}</button>`;
const chip = (a, v, t, on) => `<button class="chip" data-a="${a}" data-v="${esc(v)}" aria-pressed="${!!on}">${esc(t)}</button>`;
const seg = (a, ops, val) => `<div class="seg">${ops.map(([v, t]) => `<button data-a="${a}" data-v="${v}" aria-pressed="${String(v) === String(val)}">${esc(t)}</button>`).join('')}</div>`;
let nb = 0; const barra = (v, m, k) => `<div class="barra"><i data-ba="${esc(k || tab + (nb++))}" data-w="${lim(v / m * 100, 0, 100)}"></i></div>`;
const cu = (k, v) => `<span data-cu="${k}" data-n="${v}">${N(v)}</span>`;
const dia = f => days[f] || {}, G = () => gC || (gC = juego(core, days, hoy));
const dib = f => `<span class="dib">${DIB.comida(f, 1)}</span>`;

/* ---------- movimiento: números, barras y plato parten de su valor anterior ---------- */
const antes = new Map();
const ponB = (e, v) => e.style.transform = e.dataset.s ? `scale(${v / 100})` : `translateX(${v - 100}%)`;
function mueve(raiz) {
  const L = [...raiz.querySelectorAll('[data-ba]')], Q = [...raiz.querySelectorAll('[data-cu]')], nuevos = quieto ? [] : L.filter(e => !e.style.transform);
  nuevos.forEach(e => ponB(e, antes.get(e.dataset.ba) ?? 0)); if (nuevos.length) raiz.offsetWidth; L.forEach(e => { ponB(e, +e.dataset.w); antes.set(e.dataset.ba, +e.dataset.w); });
  for (const e of Q) {
    const a = antes.get('n' + e.dataset.cu) ?? 0, b = +e.dataset.n; antes.set('n' + e.dataset.cu, b); if (quieto || Math.round(a) === Math.round(b)) continue;
    const t0 = performance.now(), f = t => { if (!e.isConnected) return; const q = Math.min(1, (t - t0) / 700), s = 1 - (1 - q) ** 3; e.textContent = N(a + (b - a) * s); if (q < 1) requestAnimationFrame(f); }; e.textContent = N(a); requestAnimationFrame(f);
  }
}
/* ---------- escenas animadas ---------- */
const VAPOR = '<g class="vapor" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"><path d="M104 62C94 48 114 40 104 24"/><path d="M150 56C140 42 160 34 150 16"/><path d="M196 62C186 48 206 40 196 24"/></g>';
const PROP = n => `<img class="prop" src="img/c-${n}.webp" alt="" draggable="false">`, IMG3 = '<image href="img/c-';
const FUEGO = '<g class="fuego">' + [[104, 158, 26], [135, 150, 34], [172, 158, 26]].map(([x, y, w]) => `<image href="img/c-fuego.webp" x="${x}" y="${y}" width="${w}" height="${w * 1.5}"/>`).join('') + '</g>';
const OLLA = `<svg class="olla" viewBox="0 0 300 200" aria-hidden="true">${FUEGO}<image href="img/c-olla.webp" width="300" height="200"/><g class="burb" fill="#fff0c0" opacity=".9"><circle cx="110" cy="78" r="5"/><circle cx="150" cy="80" r="7"/><circle cx="190" cy="77" r="5"/></g>${VAPOR}</svg>`;
const BURB = '<svg class="prop" viewBox="0 0 300 200" aria-hidden="true"><g class="burb" fill="#ffd76a"><circle cx="76" cy="104" r="3.500"/><circle cx="196" cy="98" r="4.500"/><circle cx="104" cy="150" r="3.500"/><circle cx="176" cy="146" r="3.500"/></g></svg>';
const BRASA = (x, y, w, h, m = '') => `<svg class="prop" viewBox="0 0 300 200" aria-hidden="true"><rect class="brasa" x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="#ff8a3c"/>${m}</svg>`;
const ACTOS = {
  bascula: g => `${PROP('bascula')}<b class="pant">${N(g)} g</b>`, tabla: () => `${PROP('tabla')}<img class="cuchillo" src="img/c-cuchillo.webp" alt="" draggable="false">`,
  sarten: () => PROP('sarten') + BURB, comal: () => PROP('comal'), horno: () => PROP('horno') + BRASA(67, 63, 166, 107),
  aire: () => PROP('aire') + BRASA(79, 91, 142, 79, '<g class="gira" fill="none" stroke="#ffc629" stroke-width="6" stroke-linecap="round"><path d="M134 46A17 17 0 0 1 166 46"/><path d="M166 56A17 17 0 0 1 134 56"/></g>'), olla: () => OLLA, servir: () => PROP('servir')
};
const tipoPaso = s => /ten listos|p[eé]sal/i.test(s) ? 'bascula' : /freidora/i.test(s) ? 'aire' : /horn/i.test(s) ? 'horno' : /hierv|hirv|vapor|cuece|tapado|guis|olla/i.test(s) ? 'olla' : /calienta|comal/i.test(s) ? 'comal' : /sart|plancha|salt[eé]a|dora|fuego|cocina|asa\b/i.test(s) ? 'sarten' : /pica|corta|rebana|lava|desmen|pela/i.test(s) ? 'tabla' : 'servir';
const acto = (s, l) => { const t = tipoPaso(s), fs = l.map(x => ({ f: buscaId(core, x.id), g: x.g })).filter(x => x.f).slice(0, t === 'servir' ? 6 : 3), n = Math.max(1, fs.length); return `<div class="acto a-${t}" role="img" aria-label="${{ bascula: 'Pesar en la báscula', tabla: 'Picar en la tabla', sarten: 'Cocinar en sartén', comal: 'Calentar en el comal', horno: 'Hornear', aire: 'Freidora de aire', olla: 'Cocer en olla', servir: 'Servir en el plato' }[t]}">${ACTOS[t](fs.reduce((a, x) => a + x.g, 0))}${fs.map((x, i) => `<span class="ali" style="--i:${i};${t === 'servir' && n > 3 ? (a => `--x:${a[0]}%;--y:${a[1]}%`)([[-17, -11], [2, -15], [19, -8], [-13, 12], [6, 13], [22, 10]][i]) : `--x:${((i - (n - 1) / 2) * 20).toFixed(1)}%;--y:0%`}">${DIB.comida(x.f)}${t === 'tabla' ? DIB.comida(x.f) : ''}</span>`).join('')}</div>`; };
// los ingredientes elegidos entran volando a la olla antes de mostrar los platos
function cocinando(ids, texto) {
  const fs = ids.map(i => buscaId(core, i)).filter(Boolean).sort(() => Math.random() - .5).slice(0, 9); if (quieto || !fs.length) return Promise.resolve();
  return new Promise(ok => {
    const o = document.createElement('div'); o.className = 'ollota'; o.innerHTML = `<div>${OLLA}<p>${texto}</p></div>`; document.body.append(o); const r = o.querySelector('.olla').getBoundingClientRect(), cx = r.left + r.width / 2 - 36, cy = r.top + r.height * .32 - 36;
    fs.forEach((f, i) => { const e = document.createElement('div'); e.className = 'tira'; e.innerHTML = DIB.comida(f); o.append(e); const x = cx + (i % 2 ? 1 : -1) * (90 + (i * 53) % 80), y = i % 3 ? innerHeight + 20 : -90; e.animate([{ transform: `translate(${x}px,${y}px) rotate(-60deg) scale(1.2)` }, { transform: `translate(${(x + cx) / 2}px,${cy - 130}px) rotate(20deg) scale(1.25)`, offset: .62, easing: 'ease-in' }, { transform: `translate(${cx}px,${cy}px) rotate(70deg) scale(.5)`, opacity: 1, offset: .96 }, { transform: `translate(${cx}px,${cy + 12}px) scale(.4)`, opacity: 0 }], { duration: 600, delay: i * 65, easing: 'cubic-bezier(.2,.7,.4,1)', fill: 'both' }); });
    let ya = 0; const fin = () => { if (ya) return; ya = 1; ok(); o.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' }).onfinish = () => o.remove(); }; o.onclick = fin; setTimeout(fin, 760 + fs.length * 65);
  });
}
// la imagen de la tarjeta crece hasta convertirse en la portada de la receta
function vuela(r0) {
  const d = $('.portada .esc'); if (quieto || !d || !r0 || r0.bottom < 60 || r0.top > innerHeight - 60) return; const r1 = d.getBoundingClientRect(), c = d.cloneNode(true); c.className = 'esc clon'; c.style.cssText = `left:${r1.left}px;top:${r1.top}px;width:${r1.width}px;height:${r1.height}px`; hoja.append(c); d.style.visibility = 'hidden';
  c.animate([{ transform: `translate(${r0.left - r1.left}px,${r0.top - r1.top}px) scale(${r0.width / r1.width},${r0.height / r1.height})` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,.9,.28,1)' }).onfinish = () => { d.style.visibility = ''; c.remove(); };
}
let caen = null; // alimentos que caen al plato después de registrar
function suelta(l) { const c = $('.caja'); if (quieto || !c || tab !== 'hoy') return; vista.scrollTo({ top: 0, behavior: 'smooth' }); l.slice(0, 5).forEach((f, i) => { const e = document.createElement('div'); e.className = 'cae'; e.style.cssText = `--d:${i * .11}s;--x:${[0, -44, 40, -20, 30][i]}px;--yy:${[0, -20, -10, 38, 40][i]}px`; e.innerHTML = DIB.comida(f); c.append(e); setTimeout(() => e.remove(), 1500); }); }
function fiesta() { son('gana'); if (quieto) return; const d = hoja.open ? hoja : document.body; for (let i = 0; i < 26; i++) { const e = document.createElement('div'); e.className = 'conf'; e.innerHTML = i % 3 ? `<svg viewBox="0 0 40 24"><path d="M0 14C8-4 28-6 38 6 28 22 10 24 0 14Z" fill="${['#ff5f86', '#36c0b0', '#ffb62e'][i % 3]}"/></svg>` : '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="#ffc629"/></svg>'; d.append(e); const a = Math.random() * 6.283, r = 120 + Math.random() * 170; e.animate([{ transform: 'scale(.2)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r - 80}px) rotate(${Math.random() * 500}deg)`, opacity: 1, offset: .5, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * r * 1.2}px,${Math.sin(a) * r + 320}px) rotate(${Math.random() * 900}deg)`, opacity: 0 }], { duration: 1500 + Math.random() * 700, easing: 'cubic-bezier(.1,.8,.4,1)' }).onfinish = () => e.remove(); } }

/* ---------- plato ---------- */
function plato(T, t) {
  const C = 150, R = 112, tot = T.p * 4 + T.h * 4 + T.f * 9; let a = -Math.PI / 2, W = '';
  const pt = (r, x) => `${(C + r * Math.cos(x)).toFixed(1)} ${(C + r * Math.sin(x)).toFixed(1)}`;
  const S = [['p', 'Proteína', 'var(--prot)', T.p * 4, 'url(#bri)'], ['h', 'Carbos', 'var(--carb)', T.h * 4, 'url(#bri)'], ['f', 'Grasa', 'var(--gra)', T.f * 9, 'url(#bri)']].map(([k, n, c, kc, tx]) => {
    const b = a + kc / tot * 2 * Math.PI, d = `M${C} ${C}L${pt(R, a)}A${R} ${R} 0 ${b - a > Math.PI ? 1 : 0} 1 ${pt(R, b)}Z`, m = (a + b) / 2, l = pt(R * .7, m).split(' ');
    W += `<path d="M${C} ${C}L${pt(R, a)}" stroke="#fffaf6" stroke-width="5" stroke-linecap="round" pointer-events="none"/><text pointer-events="none" x="${l[0]}" y="${+l[1] + 6}" text-anchor="middle" font-size="20" font-weight="700" fill="#2b0e18" stroke="#fff" stroke-opacity=".72" stroke-width="4.500" paint-order="stroke" stroke-linejoin="round">${n}</text>`;
    const o = `<g class="sg" data-a="sector" data-v="${k}" style="--ex:${(Math.cos(m) * 9).toFixed(1)}px;--ey:${(Math.sin(m) * 9).toFixed(1)}px"><path d="${d}" fill="${c}" opacity=".24"/><g class="sec" data-ba="pl${k}" data-s="1" data-w="${Math.sqrt(lim(t[k] / T[k], 0, 1)) * 100}"><path d="${d}" fill="${c}"/><path d="${d}" fill="${tx}"/></g></g>`; a = b; return o;
  }).join('');
  return `<svg class="plato" viewBox="0 0 300 306" role="img" aria-label="Plato del día: proteína ${N(t.p)} de ${T.p} gramos, carbohidratos ${N(t.h)} de ${T.h}, grasa ${N(t.f)} de ${T.f}"><defs><radialGradient id="bri" gradientUnits="userSpaceOnUse" cx="118" cy="100" r="150"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".45" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#5a0f1e" stop-opacity=".22"/></radialGradient></defs><ellipse cx="150" cy="163" rx="140" ry="138" fill="#0000002e"/><image href="img/c-plato.webp" width="300" height="306"/>${S}${W}</svg>`;
}

/* ---------- Hoy ---------- */
const nomDia = f => f === hoy ? 'Hoy' : f === mas(hoy, -1) ? 'Ayer' : f === mas(hoy, 1) ? 'Mañana' : DIAS[aFecha(f).getDay()] + ' ' + aFecha(f).getDate();
const RAZ = ['Fiesta o reunión', 'Comí fuera', 'Viaje', 'Sin tiempo', 'Me enfermé', 'Antojo', 'Otro'];
let AB = [];
// lo que quedó anotado de un plato: el del plan se reconoce por su clave, no por su nombre
const delPlan = (m, f) => (dia(f).e || []).filter(x => x.pu ? x.pu === m.u : x.pm === f + m.n + m.slot);
const hecha = (m, f) => delPlan(m, f).length > 0;
const fRef = ref => ref.includes('|') ? ref.split('|')[0] : F;
const anotado = (ref, m) => ref.includes('|') ? delPlan(dame(ref) || m, fRef(ref)) : (dia(F).e || []).filter(x => x.pn === m.n && !x.pu && !x.pm);
const nomG = e => e.pn || (e.pm ? (Object.keys(SLOTS).reduce((t, k) => t.endsWith(k) ? t.slice(0, -k.length) : t, e.pm.slice(10))) : '');
const planDe = f => core.plan && core.plan.dias.find(x => x.f === f);
function sigue() {
  const pd = planDe(F); if (!pd) return null; const p = pd.comidas.map((m, i) => ({ m, i })).filter(x => !hecha(x.m, F)); if (!p.length) return { fin: 1 };
  const h = F === hoy ? new Date().getHours() : 0, min = h < 12 ? 0 : h < 17 ? 1 : h < 19 ? 2 : 3, r = { desayuno: 0, comida: 1, colacion: 2, cena: 3 }; return p.find(x => r[x.m.slot] >= min) || p[p.length - 1];
}
const escena = m => `${DIB.plato(core, m)}${m.foto && /^[\w-]{4,120}$/.test(m.foto) ? `<img class="ft" src="/_blob/${m.foto}" alt="Foto de ${esc(m.n)}">` : ''}`;
const lin = m => `<p class="lin"><b>${N(m.tot.k)} kcal</b>, ${N(m.tot.p)} g de proteína</p><p class="s">${m.items.map(x => { const f = buscaId(core, x.id); return f ? `${esc(corto(f))} ${N(x.g)} g` : ''; }).filter(Boolean).join(', ')}</p>`;
const macs = m => `<p class="mac"><b>${N(m.tot.k)} kcal</b><small>unos ${din(m.costo)}</small><i class="q"></i><span style="--c:var(--prot)">Proteína ${N(m.tot.p)} g</span><span style="--c:var(--carb)">Carbos ${N(m.tot.h)} g</span><span style="--c:var(--gra)">Grasa ${N(m.tot.f)} g</span></p>`;
const deE = e => (e.id && buscaId(core, e.id)) || { id: 'mio-x', c: e.c || 'mex' };
/* ---------- día libre ---------- */
const esLibre = f => !!dia(f).real && dia(f).real !== 'Día rescatado';
const libresEn = (f, n) => Array.from({ length: n }, (_, i) => mas(f, -i)).filter(esLibre).length;
const playa = () => `<div class="playa" aria-hidden="true"><img class="sol" src="img/c-sol.webp" alt=""><img class="arena" src="img/c-arena.webp" alt=""><img class="somb" src="img/c-somb.webp" alt=""><div class="echado" data-a="mimo">${semilla(0, '', { ropa: { ...core.ropa, ojos: 'sol' } })}</div></div>`;
const dichoLibre = n => n <= 1 ? 'Es el único en 7 días. Uno de vez en cuando no te saca del camino.' : n === 2 ? 'Llevas 2 en 7 días. Todavía es manejable; procura que los demás sean normales.' : `Llevas ${n} en 7 días. A este ritmo es normal que el avance se frene.`;
const semanaDe = l => `<div class="d7">${Array.from({ length: 7 }, (_, i) => `<i class="${i < l ? 'l' : ''}">${i < l ? ic('vida') : ''}</i>`).join('')}</div>`;
function ciencia() {
  const r = rumbo(core, hoy).r;
  return `<section class="pila" data-k="cie"><h3>¿Me aleja de mi meta?</h3>
  <div class="caso"><b>Uno de vez en cuando: casi nada</b>${semanaDe(1)}<p>Seis de siete días siguen en tu meta. Faltar una vez no rompe un hábito; lo que pesa es repetirlo.</p></div>
  <div class="caso"><b>Muy seguido: sí puede frenarte</b>${semanaDe(3)}<p>Tu cuerpo responde al promedio de semanas, y aquí casi la mitad queda fuera. Entre quienes ya bajaron de peso, comer parecido toda la semana se relaciona con cerca de 1.5 veces más posibilidades de mantenerlo al año.</p></div>
  ${/musculo|recomp/.test(r) ? `<div class="caso"><b>Para ganar músculo, cuida la proteína</b><p>Entrenar pesas y comer suficiente proteína cada día suma músculo, con beneficio hasta unos 1.6 g por kilo de peso. Aunque sea tu día libre, inclúyela en 2 comidas.</p></div>` : ''}
  <p class="s">Tampoco hay que ser rígido: quienes aflojan un poco el fin de semana tienden a recuperar menos peso. Son tendencias de muchas personas, no una regla para ti.</p></section>`;
}
const facil = () => btn('planFacil', 'Hacer mi plan más fácil', 'b o t');
function pintaVida() {
  const n = libresEn(mas(F, -1), 6) + 1;
  abre(F === hoy ? '¿Hoy es día libre?' : `¿${nomDia(F)} es día libre?`, `<div class="libsol">${playa(G().etapa)}</div>
  <ul class="fun"><li>${ic('meta')}<span><b>Tus calorías se pausan.</b> No verás cuánto falta ni cuánto te pasaste.</span></li><li>${ic('gente').replace(IC.gente, '<path d="M12 22V12M12 14C3 14 2 7 4 4 10 4 13 8 12 14ZM12 11C12 6 16 4 21 5 21 10 18 13 12 11Z"/>')}<span><b>Tu racha sigue viva.</b> El día cuenta aunque no registres nada.</span></li><li>${ic('plan')}<span><b>Tu plan te espera.</b> Mañana sigues normal, sin compensar ni comer menos.</span></li></ul>
  ${ciencia()}
  <div class="alerta sua">${ic('vida')}<div class="crece">${n === 1 ? 'Sería el único en 7 días. Disfrútalo.' : n === 2 ? 'Sería el segundo en 7 días. Todavía es manejable.' : `Serían ${n} en 7 días. Si los necesitas tan seguido, quizá tu plan pide demasiado y conviene aflojarlo.`}</div></div>${n >= 3 ? facil() : ''}
  <div class="pila"><h3>¿Qué pasó hoy?</h3><p class="s">Opcional.</p><div class="chips">${RAZ.map(z => chip('vRaz', z, z, R.z.includes(z))).join('')}</div>${R.z.includes('Me enfermé') ? '<p>Descansa, toma líquidos y come lo que toleres. Si no mejoras, busca atención médica.</p>' : ''}</div>`, btn('cierra', 'Mejor no', 'b o') + btn('vOk', 'Tomar día libre', 'b m', 'style="flex:1.5"'));
}
// invitación en Hoy: se ve de lejos y se toca completa
const tarjLibre = () => { const n = libresEn(mas(F, -1), 6); return `<button class="invl" data-a="vida" data-k="invl" aria-label="Tomarme el día libre"><img class="arena" src="img/c-arena.webp" alt=""><img class="sol" src="img/c-sol.webp" alt=""><img class="somb" src="img/c-somb.webp" alt=""><span class="echado">${semilla(0, '', { ropa: { ...core.ropa, ojos: 'sol' } })}</span><span class="tx"><b>¿Te tomas el día?</b><small>${n > 1 ? `Llevas ${n} en la semana` : 'Sin contar calorías y sin perder tu racha'}</small><i>${ic('vida')}Día libre</i></span></button>`; };
const heroLibre = (d, t, g) => `<div class="libre" data-k="lib"><div class="fila entre"><div><h1>Día libre</h1><p>${d.real && d.real !== 'Día libre' ? esc(d.real) + '. ' : ''}Tus calorías están en pausa.</p></div></div>${playa(g.etapa)}<div class="dos2"><div><small>Hoy solo cuida</small><b>Proteína</b><span>${N(t.p)} g</span></div><div><small>y también</small><b>Agua</b><span id="ag2">${N((d.agua || 0) * 250)} ml</span></div></div></div>`;
const cuerpoLibre = n => `<section class="tarj" data-k="lb1"><h3>${n >= 3 ? `Van ${n} días libres en 7` : 'Mañana sigues normal'}</h3><p>${n >= 3 ? 'A este ritmo es normal que el avance se frene. No es falta de voluntad: suele ser un plan que pide demasiado.' : `No hay que compensar ni comer menos. ${dichoLibre(n)}`}</p>${n >= 3 ? facil() : ''}<div class="fila">${btn('comoAfecta', '¿Cómo afecta?', 'b o crece')}${btn('vida', 'Quitar día libre', 'b o crece')}</div></section>
  <section class="tarj" data-k="lb2"><h3>¿Quieres anotar algo sin pesarlo?</h3><div class="acc">${[[400, 'Ligera'], [650, 'Normal'], [950, 'Grande']].map(([k, s]) => btn('vTam', `<b>${s}</b><small>comida</small>`, '', `data-v="${k}"`)).join('')}</div></section>`;

/* ---------- saludo ---------- */
const apodo = () => ((core.perfil && core.perfil.nombre) || '').trim().split(/\s+/)[0], momento = () => { const h = new Date().getHours(); return h >= 5 && h < 12 ? 'Buenos días' : h >= 12 && h < 19 ? 'Buenas tardes' : 'Buenas noches'; };
const saludo = () => `<p class="hola" data-k="hola">${momento()}${apodo() ? `, <b>${esc(apodo())}</b>` : ''}</p>`;
function recibeCon(el) { // cambia el nombre de la app por un saludo en la entrada
  const n = apodo(), t = n ? `¡Hola, ${n}!` : '¡Hola!', r = racha(days, hoy).n, s = slotAhora(), ya = (dia(hoy).e || []).some(e => e.s === s), h = new Date().getHours();
  el.querySelector('b').innerHTML = [...t].map((c, i) => `<i style="--d:${(.62 + i * .028).toFixed(3)}s">${c === ' ' ? '&nbsp;' : esc(c)}</i>`).join(''); el.querySelector('b').style.fontSize = `min(58px, ${(150 / t.length).toFixed(1)}vw)`;
  const p = document.createElement('p'), c = el.querySelector('.cae'), R = ropaDe(core.ropa), x = NUMI.vale('cabeza', R.cabeza); c.insertAdjacentHTML('beforeend', ['cuello', 'ojos', 'cabeza'].map(z => { const q = NUMI.vale(z, R[z]); return q ? capaN('r-' + R[z]).replace('<image', `<image class="ro-${z}"`) : ''; }).join('')); if (x && !x.br) c.querySelectorAll('.h').forEach(q => q.remove()); const m = c.querySelector('.ro-ojos'); if (m && R.ojos === 'luchador') c.querySelector('.fa').before(m);
  p.textContent = `${momento()}. ${r >= 3 ? `Llevas ${nd(r)} seguidos.` : ya || h < 5 ? 'Qué gusto verte.' : { desayuno: '¿Qué desayunamos?', comida: '¿Qué hay de comer?', cena: '¿Qué cenamos hoy?' }[s]}`; el.append(p);
}
/* ---------- Numi vivo: mira, habla, se deja tocar y cargar ---------- */
const TONO = () => core.tono || 'b', fraseN = (k, v = {}) => NUMI.frase(k, TONO(), { n: apodo() ? ', ' + apodo() : '', h: momento(), ...v });
const kRopa = () => Object.values(core.ropa || {}).join('_'), numiYo = (e, o = {}) => semilla(e, '', { ropa: core.ropa, ...o });
const numiC = numiYo, altoN = () => Math.round(126 * (202 - topeN(core.ropa)) / 148);
const filaN = (gr = '') => `<div class="nf ${gr}" data-k="nf" style="--h:${altoN()}px"><div class="nbx" data-k="nbx"><button class="nb" data-a="mimo" data-fijo data-k="nb${G().etapa}${kRopa()}" aria-label="Numi. Tócalo para que reaccione">${numiYo(G().etapa, { vivo: 1 })}</button>${gr ? '' : `<button class="astro" data-a="racha" data-k="as${G().etapa}" style="--l:${LUZC[G().etapa]}" aria-label="Tu bonsái. Racha de ${nd(G().racha.n)}">${luzR(G().etapa)}</button><button class="perch ${(core.nueva || []).length ? 'nuevo' : ''}" data-a="closet" aria-label="Vestir a Numi">${ic('percha')}</button>`}</div>${core.mudo ? `<div class="callado">${gr ? '<b>En silencio</b><span>Sigo aquí, pero sin frases.</span>' : saludo()}</div>` : `<button class="glo" data-a="otra" data-fijo data-k="glo" aria-label="Lo que dice Numi. Toca para otra frase"><span class="sr" aria-live="polite"></span><span aria-hidden="true"><span class="yt"></span><span class="nt"></span></span></button>`}</div>`;
const lugar = () => hoja.open ? hoja : vista;
function gesto(s, g, ms = 2400) { if (!s) return; clearTimeout(s._t); s.dataset.g = g; if (ms) s._t = setTimeout(() => { s.dataset.g = 'base'; }, ms); }
const ANIM = {
  salto: [[{ transform: 'none' }, { transform: 'scale(1.12,.84)', offset: .14 }, { transform: 'translateY(-34px) scale(.94,1.08)', offset: .46 }, { transform: 'scale(1.1,.88)', offset: .76 }, { transform: 'none' }], 720],
  risa: [[{ transform: 'none' }, { transform: 'rotate(-8deg)' }, { transform: 'rotate(8deg)' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(6deg)' }, { transform: 'none' }], 620],
  giro: [[{ transform: 'none' }, { transform: 'translateY(-26px) scaleX(-1)', offset: .4 }, { transform: 'translateY(-10px) scaleX(1)', offset: .75 }, { transform: 'none' }], 700],
  latido: [[{ transform: 'none' }, { transform: 'scale(1.14)' }, { transform: 'scale(.97)' }, { transform: 'scale(1.09)' }, { transform: 'none' }], 700],
  mareo: [[{ transform: 'none' }, { transform: 'rotate(14deg) translateX(6px)' }, { transform: 'rotate(-14deg) translateX(-6px)' }, { transform: 'rotate(9deg)' }, { transform: 'rotate(-6deg)' }, { transform: 'none' }], 1700],
  boing: [[{ transform: 'scale(1.24,.66)' }, { transform: 'translateY(-30px) scale(.82,1.2)' }, { transform: 'scale(1.12,.87)' }, { transform: 'scale(.95,1.05)' }, { transform: 'none' }], 760],
  asiente: [[{ transform: 'none' }, { transform: 'scale(1.05,.93)' }, { transform: 'none' }, { transform: 'scale(1.04,.95)' }, { transform: 'none' }], 560]
};
const mueveN = (s, k) => { if (s && !quieto) s.animate(ANIM[k][0], { duration: ANIM[k][1], easing: 'cubic-bezier(.3,.7,.4,1)' }); };
let tD = 0;
function di(t, g = 'base', ms) {
  const L = lugar(), b = L.querySelector('.glo'), s = L.querySelector('.nb svg'); clearInterval(tD); if (s) gesto(s, g, ms ?? Math.max(2600, t.length * 60)); if (!b) return;
  const a = b.querySelector('.yt'), c = b.querySelector('.nt'); b.querySelector('.sr').textContent = t; if (quieto) { a.textContent = t; c.textContent = ''; return; }
  const l = [...t]; let i = 0; a.textContent = ''; c.textContent = t; b.animate([{ transform: 'scale(.94)' }, { transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.3,1.6,.5,1)' }); if (s) s.classList.add('habla');
  tD = setInterval(() => { i = Math.min(l.length, i + 2); a.textContent = l.slice(0, i).join(''); c.textContent = l.slice(i).join(''); if (i >= l.length || !b.isConnected) { clearInterval(tD); if (s) s.classList.remove('habla'); } }, 36);
}
// de qué hablar según el momento, en orden de importancia
function temas() {
  const d = dia(F), T = meta(core, F, d), t = totDia(d), h = new Date().getHours(), n = (d.e || []).length, o = [];
  if (F > hoy) return [['futuro', {}, 'piensa']]; if (F < hoy) return [[n ? 'ayer' : 'ayerno', { x: N(t.k), y: nomDia(F) }, n ? 'base' : 'piensa']];
  if (h >= 23 || h < 5) o.push(['sueno', {}, 'dormido']);
  const sg = sigue(); if (!n) o.push([h < 12 ? 'manana' : h < 18 ? 'tarde' : 'noche', {}, 'base']);
  const va = d.agua || 0, m = vM(), fp = Math.round(T.p - t.p), q = T.k - t.k;
  if (va >= m) o.push(['aguaok', {}, 'feliz']); else if (va < m * lim((h - 7) / 14, 0, 1) - 1) o.push(['agua', { x: `${m - va} ${m - va === 1 ? 'vaso' : 'vasos'}` }, 'sed']);
  if (n) { if (q < 0) o.push(['pasado', {}, 'guino']); else if (q < 250) o.push(['cerca', {}, 'feliz']); if (fp >= 25) o.push(['prot', { x: fp }, 'piensa']); else if (fp <= 0) o.push(['protok', {}, 'feliz']); }
  if (T.ses.length) o.push(d.hecho ? ['hecho', {}, 'feliz'] : ['entreno', { x: [...new Set(T.ses.map(x => x.t.toLowerCase()))].join(' y ') }, 'guino']);
  if (sg && sg.m && sg.m.n.length < 42) o.push(['plan', { x: sg.m.n.toLowerCase() }, 'amor']);
  const r = racha(days, hoy).n; if (r >= 2) o.push(['racha', { x: nd(r) }, 'feliz']); return o.length ? o : [['toque', {}, 'feliz']];
}
let turno = 0, saludado = false;
function platica() { const l = temas(), [k, v, g] = l[turno++ % l.length]; di(fraseN(k, v), g, g === 'dormido' ? 0 : undefined); }
function empieza() { // al llegar a Hoy, Numi dice algo sin que se lo pidan
  const b = vista.querySelector('.glo'); if (!b || b._ya === F) return; const nueva = b._ya === undefined; b._ya = F; turno = 0;
  setTimeout(() => { if (!b.isConnected || hoja.open || TO) return; if (!saludado && F === hoy) { saludado = true; di(fraseN('hola'), 'feliz'); mueveN(vista.querySelector('.nb svg'), 'salto'); } else platica(); }, quieto || !nueva ? 0 : 420);
}
const REACC = [['feliz', 'salto'], ['risa', 'risa'], ['guino', 'giro'], ['wow', 'salto'], ['amor', 'latido']];
function chispas(b, svg, n = 5) { if (quieto) return; for (let i = 0; i < n; i++) { const e = document.createElement('i'); e.className = 'chi'; e.innerHTML = svg; b.append(e); const x = (i - (n - 1) / 2) * 24; e.animate([{ transform: 'translate(0,0) scale(.3)', opacity: 1 }, { transform: `translate(${x}px,${-58 - (i % 2) * 22}px) scale(1) rotate(${x}deg)`, opacity: 1, offset: .6 }, { transform: `translate(${x * 1.3}px,${-84 - (i % 2) * 22}px) scale(.8)`, opacity: 0 }], { duration: 950 + i * 40, easing: 'cubic-bezier(.2,.8,.4,1)' }).onfinish = () => e.remove(); } }
const CORAZON = '<svg viewBox="0 0 24 24"><path d="M12 21C2 13 3 4 8 4c2 0 4 2 4 3 0-1 2-3 4-3 5 0 6 9-4 17Z" fill="#ff8fab"/></svg>', ESTRELLA = '<svg viewBox="0 0 24 24"><path d="m12 2 3 7 7 .6-5.400 4.700L18.300 22 12 17.800 5.700 22l1.700-7.700L2 9.600 9 9Z" fill="#fff3bf"/></svg>';
function toca(b) {
  const s = b.querySelector('svg'), t = Date.now(); b._n = t - (b._u || 0) < 1100 ? (b._n || 0) + 1 : 1; b._u = t; if (!s) return; if (s.dataset.g === 'mareo') return mueveN(s, 'risa');
  if (b._n >= 7) { b._n = 0; mueveN(s, 'mareo'); son('boing'); chispas(b, ESTRELLA, 4); return di(fraseN('mareo'), 'mareo', 3200); }
  const [g, m] = REACC[b._r = ((b._r ?? -1) + 1) % REACC.length]; mueveN(s, m); son('pop'); if (g === 'amor') chispas(b, CORAZON); s.closest('.nb') ? di(fraseN('toque'), g) : gesto(s, g);
}
// apretar, cargar y aventar
let PN = null, sinClic = false; const tragaClic = () => { sinClic = true; setTimeout(() => sinClic = false, 80); };
document.addEventListener('click', e => { if (sinClic) { sinClic = false; e.stopImmediatePropagation(); e.preventDefault(); } }, true);
document.addEventListener('pointerdown', e => {
  const b = e.target.closest && e.target.closest('.nb'); if (!b || e.button) return; PN = { b, x: e.clientX, y: e.clientY, id: e.pointerId, lx: e.clientX, v: 0 }; try { b.setPointerCapture(e.pointerId); } catch { }
  PN.t = setTimeout(() => { if (!PN || PN.mv) return; PN.ap = true; b.classList.add('apl'); gesto(b.querySelector('svg'), 'risa', 0); son('pop'); }, 330);
});
document.addEventListener('pointermove', e => {
  if (!PN || e.pointerId !== PN.id) return; const x = e.clientX - PN.x, y = e.clientY - PN.y; if (!PN.mv && Math.hypot(x, y) < 9) return;
  if (!PN.mv) { PN.mv = true; clearTimeout(PN.t); PN.b.classList.remove('apl'); PN.b.classList.add('carga'); gesto(PN.b.querySelector('svg'), 'wow', 0); } PN.v = PN.v * .7 + (e.clientX - PN.lx) * .8; PN.lx = e.clientX; PN.b.style.transform = `translate(${x}px,${y}px) rotate(${lim(PN.v * 1.6, -28, 28)}deg)`;
}, { passive: true });
const sueltaN = e => {
  if (!PN || e.pointerId !== PN.id) return; const { b, mv, ap, t } = PN, s = b.querySelector('svg'); clearTimeout(t); PN = null;
  if (ap) { b.classList.remove('apl'); mueveN(s, 'boing'); son('boing'); chispas(b, CORAZON, 4); tragaClic(); return di(fraseN('abrazo'), 'amor'); } if (!mv) return;
  const c = lugar().querySelector('.caja'), r = c && c.getBoundingClientRect(), en = r && Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) < r.width / 2, de = b.style.transform; b.classList.remove('carga'); b.style.transform = '';
  if (!quieto) b.animate([{ transform: de }, { transform: 'none' }], { duration: 760, easing: 'cubic-bezier(.3,1.5,.45,1)' }); son('boing'); tragaClic(); di(fraseN(en ? 'enplato' : 'vuelo'), en ? 'wow' : 'risa');
};
document.addEventListener('pointerup', sueltaN); document.addEventListener('pointercancel', sueltaN);
// los ojos siguen el dedo
let mR = 0, mE = null, tM = 0; const ojos = () => document.querySelectorAll('.vivo,.mir');
function mira(e) {
  mE = e; clearTimeout(tM); tM = setTimeout(() => ojos().forEach(s => { s.style.setProperty('--mx', 0); s.style.setProperty('--my', 0); }), 1500); if (mR || quieto) return;
  mR = requestAnimationFrame(() => { mR = 0; const l = [...ojos()].map(s => [s, s.getBoundingClientRect()]); for (const [s, r] of l) { if (!r.width || r.bottom < 0 || r.top > innerHeight) continue; const x = mE.clientX - r.left - r.width / 2, y = mE.clientY - r.top - r.height * .56, k = Math.hypot(x, y) || 1, f = Math.min(1, k / 80); s.style.setProperty('--mx', (x / k * f).toFixed(2)); s.style.setProperty('--my', (y / k * f).toFixed(2)); } });
}
addEventListener('pointermove', mira, { passive: true }); addEventListener('pointerdown', mira, { passive: true });
// si nadie lo toca, se entretiene solo
(function inquieto() { setTimeout(() => {
  const s = !document.hidden && !hoja.open && !quieto && !PN && vista.querySelector('.nb svg'), r = s && s.getBoundingClientRect();
  if (s && s.dataset.g === 'base' && r.bottom > 80) { const x = Math.random(); if (x < .35) { const m = Math.random() * 2 - 1; s.style.setProperty('--mx', m.toFixed(2)); s.style.setProperty('--my', -.4); setTimeout(() => { s.style.setProperty('--mx', 0); s.style.setProperty('--my', 0); }, 1300); } else if (x < .6) { gesto(s, 'guino', 900); } else if (x < .8) { mueveN(s, 'asiente'); } else { gesto(s, 'piensa', 1700); } }
  inquieto(); }, 5000 + Math.random() * 6000); })();
// reacciona a lo que comes
const CLASE = { ver: 'c_ver', fru: 'c_fru', ave: 'c_pro', res: 'c_pro', mar: 'c_pro', soy: 'c_pro', hue: 'c_hue', leg: 'c_leg', lac: 'c_lac', cer: 'c_cer', pan: 'c_cer', gra: 'c_gra', cas: 'c_cas', mun: 'c_mex', rap: 'c_mex', mex: 'c_mex', pos: 'c_mex', bot: 'c_mex', mrc: 'c_mex', beb: 'c_beb' }, PESO = ['cas', 'mun', 'rap', 'mex', 'pos', 'bot', 'mrc', 'leg', 'hue', 'ave', 'res', 'mar', 'soy', 'ver', 'fru', 'lac', 'cer', 'pan', 'gra', 'beb'];
function comenta(l) { const f = l.slice().sort((a, b) => (PESO.indexOf(a.c) + 1 || 99) - (PESO.indexOf(b.c) + 1 || 99))[0]; if (!f || tab !== 'hoy') return; setTimeout(() => { if (hoja.open) return; const s = vista.querySelector('.nb svg'); gesto(s, 'come', 0); mueveN(s, 'asiente'); son('crunch'); setTimeout(() => { if (!hoja.open) di(fraseN(CLASE[f.c] || 'c_mex'), 'feliz'); }, quieto ? 0 : 950); }, quieto ? 0 : 650); }
/* sonidos cortos, hechos al momento */
let ax = null;
function son(k) {
  if (!core.son) return; try { navigator.vibrate && navigator.vibrate(k === 'gana' ? [14, 50, 22] : 8); } catch { }
  try {
    ax = ax || new (window.AudioContext || window.webkitAudioContext)(); if (ax.state === 'suspended') ax.resume(); const t0 = ax.currentTime, nota = (f1, f2, t, d, tipo = 'sine', v = .16) => { const o = ax.createOscillator(), g = ax.createGain(); o.type = tipo; o.frequency.setValueAtTime(f1, t0 + t); o.frequency.exponentialRampToValueAtTime(f2, t0 + t + d); g.gain.setValueAtTime(0, t0 + t); g.gain.linearRampToValueAtTime(v, t0 + t + .008); g.gain.exponentialRampToValueAtTime(.001, t0 + t + d); o.connect(g).connect(ax.destination); o.start(t0 + t); o.stop(t0 + t + d + .02); };
    if (k === 'pop') nota(420, 820, 0, .09); else if (k === 'plop') { nota(760, 190, 0, .15); nota(300, 520, .1, .09, 'sine', .1); } else if (k === 'boing') { nota(170, 460, 0, .12, 'triangle'); nota(460, 230, .12, .2, 'triangle', .12); } else if (k === 'tic') nota(900, 1100, 0, .04, 'sine', .07);
    else if (k === 'gana') [523, 659, 784, 1047].forEach((f, i) => nota(f, f, i * .09, .22, 'triangle', .13));
    else if (k === 'crunch') for (let i = 0; i < 3; i++) { const b = ax.createBuffer(1, ax.sampleRate * .05, ax.sampleRate), c = b.getChannelData(0); for (let j = 0; j < c.length; j++) c[j] = (Math.random() * 2 - 1) * (1 - j / c.length) ** 2; const s = ax.createBufferSource(), h = ax.createBiquadFilter(), g = ax.createGain(); s.buffer = b; h.type = 'highpass'; h.frequency.value = 1400; g.gain.value = .2; s.connect(h).connect(g).connect(ax.destination); s.start(t0 + i * .17); }
  } catch { }
}
/* clóset */
let CL = 'cabeza'; const cuentasN = () => juego(core, days, hoy).cu, LOQ = { desc: () => 'Descubrir todas las funciones', ses: x => `${x} entrenamientos`, reg: x => `${x} alimentos registrados`, ver: x => `${N(x / 1000)} kg de verdura y fruta`, niv: x => `Nivel ${x}`, dif: x => `${x} alimentos distintos`, max: x => `Racha de ${x} días`, agua: x => `${x} días con tu meta de agua` };
function abreCloset() {
  const cu = cuentasN(), r = core.ropa || {}, nv = core.nueva || [], it = Object.entries(NUMI.ROPA).filter(([, x]) => x.z === CL), n = Object.keys(NUMI.ROPA).filter(id => NUMI.gana(id, cu)).length;
  abre('Tu Numi', `${filaN('gr')}<div class="pila"><div class="fila entre"><h3>Ropa</h3><small>${n} de ${Object.keys(NUMI.ROPA).length}</small></div>${seg('clT', [['cabeza', 'Cabeza'], ['ojos', 'Ojos'], ['cuello', 'Cuello']], CL)}<div class="rop"><button data-a="viste" data-v="" aria-pressed="${!r[CL]}"><span>${semilla(0, '', { vb: '8 58 144 142' })}</span><b>Nada</b></button>${it.map(([id, x]) => { const ok = NUMI.gana(id, cu); return `<button data-a="viste" data-v="${id}" class="${ok ? '' : 'cerr'} ${nv.includes(id) ? 'nuevo' : ''}" aria-pressed="${r[CL] === id}"><span>${semilla(0, '', { vb: '8 58 144 142', ropa: { [CL]: id } })}</span><b>${x.n}</b>${ok ? '' : `<small>${LOQ[x.q[0]](x.q[1])}</small>${barra(cu[x.q[0]], x.q[1], 'ro' + id)}`}</button>`; }).join('')}</div></div>
  <div class="pila"><h3>¿Cómo te habla?</h3>${seg('tono', [['t', 'Tierno'], ['b', 'Bromista'], ['c', 'Entrenador']], TONO())}</div><button class="fila sw" data-a="platica" role="switch" aria-checked="${!core.mudo}"><span class="crece"><b>Frases de Numi</b><small>Lo que dice en su globo. Apágalo para dejarlo en silencio</small></span><i></i></button><button class="fila sw" data-a="sonido" role="switch" aria-checked="${!!core.son}"><span class="crece"><b>Sonidos y vibración</b><small>Pops, gotas y crujidos al tocar</small></span><i></i></button>`, btn('sorpresa', 'Sorpréndeme', 'b o') + btn('cierra', 'Listo', 'b', 'style="flex:1.4"'));
}
const luce = () => { abreCloset(); const s = hoja.querySelector('.nb svg'); mueveN(s, 'giro'); chispas(hoja.querySelector('.nb'), ESTRELLA, 4); son('pop'); di(fraseN('ropa'), 'feliz'); };
function estrena(a) { // avisa cuando se gana ropa nueva
  const b = juego(core, days, hoy).cu, l = Object.keys(NUMI.ROPA).filter(id => !NUMI.gana(id, a) && NUMI.gana(id, b)); if (!l.length) return; core.nueva = [...new Set([...(core.nueva || []), ...l])]; guarda();
  setTimeout(() => { aviso(`Ropa nueva para Numi: ${NUMI.ROPA[l[0]].n.toLowerCase()}`, null, 'amor'); son('gana'); if (!hoja.open) mantiene(); }, 2900);
}
/* el plato enseña de qué está hecho */
let SCT = '';
function pintaSec() {
  const c = $('.caja'); if (!c) return; c.querySelectorAll('.apo').forEach(e => e.remove()); c.dataset.s = SCT; vista.querySelectorAll('.macro').forEach(m => m.classList.toggle('el', m.dataset.v === SCT)); if (!SCT) return platica();
  const d = dia(F), T = meta(core, F, d), t = totDia(d), kc = { p: T.p * 4, h: T.h * 4, f: T.f * 9 }, tot = kc.p + kc.h + kc.f, ini = { p: 0, h: kc.p, f: kc.p + kc.h }[SCT], a0 = ini / tot * 6.2832 - 1.5708, A2 = kc[SCT] / tot * 6.2832, M = new Map(), nom = { p: 'proteína', h: 'carbos', f: 'grasa' }[SCT];
  for (const e of d.e || []) { const k = e.id || e.n, x = M.get(k) || { e, v: 0 }; x.v += e[SCT] || 0; M.set(k, x); } const l = [...M.values()].filter(x => x.v >= 1).sort((a, b) => b.v - a.v).slice(0, A2 < 1.7 ? 3 : 4), mx = l.length ? l[0].v : 1, todos = [...M.values()].filter(x => x.v >= 1).length;
  l.forEach((x, i) => { const n = l.length, an = a0 + A2 * (n === 1 ? .5 : (i + .5) / n), R = n === 1 ? .23 : i % 2 ? .3 : .19, w = 16 + 9 * Math.sqrt(x.v / mx), e = document.createElement('div'); e.className = 'apo'; e.style.cssText = `width:${w}%;left:${50 + Math.cos(an) * R * 100}%;top:${49 + Math.sin(an) * R * 98}%;--d:${i * .07}s`; e.innerHTML = DIB.comida(deE(x.e)); c.append(e); });
  const falta = Math.round(T[SCT] - t[SCT]), fin = falta > 0 ? `Faltan ${falta} g.` : 'Meta lista.'; son('pop');
  di(l.length ? `Tu ${nom}: ${l.slice(0, 2).map(x => `${(x.e.id && buscaId(core, x.e.id) ? corto(buscaId(core, x.e.id)) : x.e.n).toLowerCase()} ${N(x.v)} g`).join(', ')}${todos > 2 ? ' y más' : ''}. ${fin}` : `Todavía no hay ${nom} en el plato. ${fin}`, l.length ? 'feliz' : 'piensa', 5200);
}
/* mover el agua con el dedo */
let W = null;
vista.addEventListener('pointerdown', e => { const m = e.target.closest && e.target.closest('.mar'); if (m && !quieto) W = { m, x: e.clientX, y: e.clientY, l: e.clientX, i: 0, g: 0 }; }, { passive: true });
vista.addEventListener('pointermove', e => {
  if (!W) return; const x = e.clientX - W.x, v = e.clientX - W.l; W.l = e.clientX; if (!W.d) { if (Math.abs(x) < 9) return; W.d = true; gesto(W.m.querySelector('.vivo'), 'wow', 0); W.m.classList.add('mov'); }
  W.i = lim(W.i * .75 + v * .45, -7, 7); W.m.style.setProperty('--inc', W.i.toFixed(2) + 'deg'); W.m.style.setProperty('--ir', lim(x * .55, -W.m.clientWidth * .55, 18).toFixed(0) + 'px');
  if (Math.abs(v) > 7 && Date.now() - W.g > 70) { W.g = Date.now(); const r = W.m.getBoundingClientRect(), g = document.createElement('div'), n = +W.m.style.getPropertyValue('--n') || 0, y = r.height * (.92 - .46 * n), px = e.clientX - r.left; g.className = 'gota'; g.style.width = '18px'; g.innerHTML = '<img src="img/c-gota.webp" alt="">'; W.m.append(g); g.animate([{ transform: `translate(${px}px,${y - 8}px) scale(.6)`, opacity: 1 }, { transform: `translate(${px + v * 3}px,${y - 46 - Math.random() * 34}px)`, opacity: 1, offset: .5, easing: 'ease-in' }, { transform: `translate(${px + v * 5}px,${y + 8}px) scale(.6)`, opacity: 0 }], { duration: 640, easing: 'ease-out' }).onfinish = () => g.remove(); }
}, { passive: true });
const calma = () => { if (!W) return; const { m, d } = W; W = null; if (!d) return; m.classList.remove('mov'); m.style.setProperty('--inc', '0deg'); m.style.setProperty('--ir', '0px'); gesto(m.querySelector('.vivo'), 'risa', 1500); son('plop'); tragaClic(); };
addEventListener('pointerup', calma); addEventListener('pointercancel', calma);
/* la montaña también se deja tocar */
function tocaMonte(b) {
  const m = b.closest('.monte'), t = b.dataset.n; son('pop'); m.querySelectorAll('.tip').forEach(e => e.remove()); if (!quieto) { b.animate([{ transform: 'none' }, { transform: 'translateY(-46px) rotate(200deg)' }, { transform: 'rotate(360deg)' }], { duration: 720, easing: 'cubic-bezier(.3,.8,.5,1)' }); m.querySelectorAll('i').forEach((e, i) => e !== b && e.animate([{ transform: 'none' }, { transform: `translate(${i % 2 ? 3 : -3}px,-5px) rotate(${i % 2 ? 7 : -7}deg)` }, { transform: 'none' }], { duration: 380, delay: 60 + i * 12, easing: 'ease-out' })); }
  const c = m.querySelector('.cima svg'); gesto(c, 'wow', 1300); mueveN(c, 'salto'); const e = document.createElement('div'); e.className = 'tip'; e.textContent = t; m.append(e); e.style.left = lim(b.offsetLeft + 26 - e.offsetWidth / 2, -60, m.clientWidth - e.offsetWidth) + 'px'; e.style.top = b.offsetTop - 34 + 'px'; setTimeout(() => e.remove(), 1900);
}

/* ---------- apariencia: dos paletas y modo oscuro ---------- */
const PALETAS = { atardecer: 'Atardecer', laguna: 'Laguna' }, look = () => ({ p: 'atardecer', m: 'auto', ...core.look });
function ponLook() { const l = look(), d = document.documentElement; d.dataset.paleta = l.p; if (l.m === 'auto') delete d.dataset.modo; else d.dataset.modo = l.m; try { localStorage['numi-look'] = JSON.stringify(l); } catch { } const m = $('meta[name=theme-color]'); if (m) m.content = getComputedStyle(d).getPropertyValue('--barra').trim() || '#6f1244'; }
function cambiaLook(x) { core.look = { ...look(), ...x }; guarda(); son('pop'); const f = () => { ponLook(); mantiene(); }; if (document.startViewTransition && !quieto) document.startViewTransition(f); else f(); }
const looks = () => `<div class="looks">${Object.entries(PALETAS).map(([k, n]) => `<button class="lk" data-a="paleta" data-v="${k}" data-paleta="${k}" aria-pressed="${look().p === k}"><span class="prev" aria-hidden="true"><i></i><i></i>${semilla(0, '', { gesto: look().p === k ? 'feliz' : 'base', vb: '20 78 120 122' })}<u></u><u></u></span><b>${n}</b></button>`).join('')}</div>${seg('modoC', [['claro', 'Claro'], ['oscuro', 'Oscuro'], ['auto', 'Automático']], look().m)}`;

/* ---------- lo demás del día, a un toque ---------- */
const renglon = (a, i, t, s, x = '') => `<li><button class="ren" data-a="${a}" ${x}><span class="ico">${ic(i)}</span><span class="crece"><b>${t}</b><small>${s}</small></span>${ic('der')}</button></li>`;
const txtSes = T => T.ses.length ? T.ses.map(x => `${esc(x.t)} ${N(x.min)} min`).join(' y aparte ') : 'Día de descanso';
const minDe = (sem, t) => (Object.values(sem || {}).flat().find(x => x.t === t) || {}).min || 60;
// las actividades de ese día: las que tocan y las demás que haces, por si cambiaste de planes
const opSes = f => { const hay = sesionesDe(core, f, dia(f)), quedan = hay.slice(), plan = sesionesDe(core, f, null), L = plan.map(x => { const i = quedan.findIndex(y => y.t === x.t); return i < 0 ? { x, on: false } : { x: quedan.splice(i, 1)[0], on: true }; }); quedan.forEach(x => L.push({ x, on: true })); (core.perfil.tipos || []).forEach(t => { if (!L.some(o => o.x.t === t)) L.push({ x: { t, min: minDe(core.perfil.semana, t) }, on: false }); }); return L; };
// un toque para decir que no entrenas aunque te tocaba, y otro para regresar
const noVa = f => { const d = dia(f); return d.ses != null && !sesionesDe(core, f, d).length && sesionesDe(core, f, null).length > 0; };
const txNo = f => noVa(f) ? f < hoy ? 'Sí entrené' : f === hoy ? 'Sí voy a entrenar hoy' : 'Sí voy a entrenar' : f < hoy ? 'No entrené ese día' : f === hoy ? 'Hoy no voy a entrenar' : 'Ese día no voy a entrenar';
const metaSi = f => meta(core, f, { ...dia(f), ses: noVa(f) ? null : [] }).k;
function ponSes(l) { days[F] = dia(F); if (l) days[F].ses = l; else delete days[F].ses; if (!sesionesDe(core, F, days[F]).length) delete days[F].hecho; const mov = acomoda(); guarda(F); guarda(); mantiene(); return mov; }
// cada actividad del día con su propio botón para faltar o regresar
const tocaHoy = (f, o) => sesionesDe(core, f, null).some(x => x.t === o.x.t), txUna = (f, o) => o.on ? f < hoy ? 'No fui' : f === hoy ? 'Hoy no voy' : 'No voy' : f < hoy ? 'Sí fui' : tocaHoy(f, o) ? 'Sí voy' : 'Agregar';
const filaSes = (o, i, hecho) => `<li class="fila ses" data-k="ses${i}"><span class="ico"${o.on ? '' : ' style="opacity:.45"'}>${ic(o.on ? 'pesa' : 'luna')}</span><span class="crece"><b>${esc(o.x.t)}</b><br><small>${o.on ? `${N(o.x.min)} min, suma ${N(kcSes(o.x, pesoMeta(core)))} kcal` : tocaHoy(F, o) ? F < hoy ? 'No fuiste' : 'No vas a ir' : `${N(o.x.min)} min, si la haces ${F === hoy ? 'hoy' : 'ese día'}`}</small></span>${hecho && o.on ? '' : btn('sesT', txUna(F, o), o.on ? 'b o' : 'b m', `data-v="${i}" style="flex:none" aria-label="${esc(o.x.t)}: ${txUna(F, o)}"`)}</li>`;
function abreEntreno() {
  const d = dia(F), T = meta(core, F, d), n = T.ses.length, kg = pesoMeta(core), L = opSes(F); abre(F === hoy ? 'Entrenamiento de hoy' : `Entrenamiento, ${nomDia(F).toLowerCase()}`, `<div class="pila"><p>${n ? `Suma <b>${N(T.gasto)} kcal</b> a tu meta.` : 'Descanso: tu meta baja un poco y tu cuerpo repara.'}</p>${L.length ? `<ul class="lista">${L.map((o, i) => filaSes(o, i, d.hecho)).join('')}</ul>` : '<p class="s">Todavía no me dices qué entrenas.</p>'}</div>${n && F <= hoy ? btn('hecho', d.hecho ? ic('ok') + 'Entrenamiento hecho' : 'Ya entrené', d.hecho ? 'b m t' : 'b t', `aria-pressed="${!!d.hecho}"`) : ''}${(n > 1 && !d.hecho) || (noVa(F) && sesionesDe(core, F, null).length > 1) ? btn('noEnt', noVa(F) ? F < hoy ? 'Sí hice todo' : 'Sí voy a todo' : F < hoy ? 'No hice ninguna' : 'No voy a ninguna', 'b o t') : ''}`, btn('edita', 'Mis rutinas', 'b o', 'data-v="entreno"') + btn('cierra', 'Listo'));
}
const abreMis = () => { const g = G(); abre('Misiones de la semana', `<div class="pila" style="gap:18px">${mis(g)}</div><p class="s">Cada misión te da 40 puntos. Cambian los lunes.</p>`, btn('cierra', 'Listo')); };
function masDia(d, T, g, lib) {
  const V = vida(core, days, hoy), ok = g.misiones.filter(x => x.ok).length, v = Object.keys(core.vistos || {}).length;
  return `<section class="tarj" data-k="masd" style="gap:4px"><h2>Más de tu día</h2><ul class="lista">${(L => L.map(([o, i]) => filaSes(o, i, d.hecho)).join(''))(opSes(F).map((o, i) => [o, i]).filter(([o]) => o.on || tocaHoy(F, o)))}${renglon('entreno', 'pesa', T.ses.length ? d.hecho ? 'Entrenamiento hecho' : F <= hoy ? 'Ya entrené' : 'Ver mi entrenamiento' : 'Día de descanso', T.ses.length ? `Tu entrenamiento suma ${N(T.gasto)} kcal a tu meta` : noVa(F) ? 'Toca si vas a hacer otra cosa' : 'Toca si vas a entrenar')}${renglon('misiones', 'meta', 'Misiones de la semana', `${ok} de ${g.misiones.length} listas`)}${renglon('irStats', 'graf', 'Tus estadísticas', V.g ? `Llevas ${kilos(V.g)} de comida${V.agua ? ` y ${litros(V.agua)} de agua` : ''}` : 'Peso, comida favorita y agua')}${aprende() ? renglon('aprende', 'bascula', 'Aprende de mí', esc(estadoA())) : ''}${lib || F === hoy ? '' : renglon('vida', 'vida', 'Tomar un día libre', 'Pausa tus calorías sin perder la racha')}${v < DESC.length ? renglon('descubre', 'chispa', 'Descubrir a Numi', `${v} de ${DESC.length} funciones vistas`) : ''}</ul></section>`;
}
/* ---------- aprende de mí: otra forma de sacar la meta, aparte de la fórmula ---------- */
const aprende = () => AP.on(core), ayerF = () => mas(hoy, -1), yaComio = () => (dia(hoy).e || []).length > 0 || dia(hoy).agua > 0, hora = () => new Date().getHours();
let PK = { d: '' }, EJA = false, apD = null, eaC = null, JQ = null;
const datosA = () => EJA ? (apD || (apD = AP.ejemploA(core, hoy))) : { core, days };
const estA = () => { if (EJA) { const { core: c, days: ds } = datosA(); return AP.estima(c, ds, hoy); } const k = `${core.u}|${hoy}|${core.pesos.length}|${Object.keys(days).length}|${days[hoy] ? days[hoy].u : 0}|${days[ayerF()] ? days[ayerF()].u : 0}`; return eaC && eaC.k === k ? eaC.v : (eaC = { k, v: AP.estima(core, days, hoy) }).v; };
const anotaPeso = (k, a) => { const y = core.pesos.find(x => x.d === hoy); if (a === undefined && y) a = y.a; core.pesos = core.pesos.filter(x => x.d !== hoy).concat(a == null ? { d: hoy, k } : { d: hoy, k, a }).sort((x, z) => x.d < z.d ? -1 : 1); };
const iniPeso = () => { const y = core.pesos.find(x => x.d === hoy); PK = { d: hoy, k: y ? y.k : pesoHoy(core), a: y && y.a != null ? y.a : yaComio() || hora() >= 12 ? null : 1, ojo: 0 }; };
const pesa = () => `<div class="pesa"><button class="x r" data-a="pkM" data-v="-0.1" aria-label="Bajar 100 gramos">${ic('menos')}</button><label><input data-i="pk" type="number" inputmode="decimal" step="0.1" min="30" max="250" value="${esc(PK.k)}" aria-label="Tu peso en kilos"><span>kg</span></label><button class="x r" data-a="pkM" data-v="0.1" aria-label="Subir 100 gramos">${ic('mas')}</button></div>`;
const ojoPeso = () => PK.ojo ? `<p class="alerta"><span>Son ${deci(Math.abs(PK.k - PK.ojo))} kg ${PK.k > PK.ojo ? 'más' : 'menos'} que la última vez. Si está bien, vuelve a tocar Guardar.</span></p>` : '';
function pintaPeso() {
  abre('Anotar peso', `${pesa()}${ojoPeso()}<div class="pila" style="gap:10px"><h3>¿Cómo te pesaste?</h3>${seg('pkA', [[1, 'En ayunas'], [0, 'Ya comí o bebí']], PK.a)}<p class="s">${PK.a === 1 ? 'Al despertar, después de ir al baño y antes de comer o beber.' : PK.a === 0 ? 'Lo guardo aparte y no lo uso en tus cuentas, porque la comida y el agua pueden sumar 1 o 2 kg. Mañana al despertar sale mejor.' : yaComio() ? 'Hoy ya registraste comida o agua. Si te pesaste antes de eso, elige En ayunas.' : 'En ayunas es al despertar, después de ir al baño y antes de comer o beber.'}</p></div>`, btn('pkOk', 'Guardar', 'b', PK.a == null ? 'disabled' : ''));
}
function guardaPeso() { // devuelve false si hay que revisar el número
  const k = Math.round(num(PK.k) * 10) / 10; if (k < 30 || k > 250) return aviso('Revisa el peso.'), false; const y = core.pesos.find(x => x.d === hoy), l = core.pesos.filter(x => x.a !== 0 && x.d !== hoy).slice(-1)[0];
  if (PK.a === 1 && l && entre(l.d, hoy) <= 21 && Math.abs(k - l.k) > 3 && PK.ojo !== l.k) { PK.ojo = l.k; return false; }
  if (PK.a === 0 && y && y.a === 1) { aviso('Ya tengo tu peso en ayunas de hoy. Me quedo con ese.'); return true; }
  anotaPeso(k, PK.a); guarda(); const dk = l ? k - l.k : 0; PK = { d: '' }; const fp = core.perfil, fk = /bajar|subir/.test(fp.obj || '') && !fp.emb && !llego(core) ? Math.abs(fp.pmeta - pesoHoy(core)) : 0; aviso((core.pesos.find(x => x.d === hoy).a === 1 ? 'Peso en ayunas guardado' : 'Peso guardado') + (fk >= .1 && core.pesos.find(x => x.d === hoy).a !== 0 ? fp.obj === 'bajar' && dk >= .2 || fp.obj === 'subir' && dk <= -.2 ? '. Que se mueva un poco es normal: agua, sal, sueño. Cuenta el promedio.' : `. Te faltan ${deci(fk)} kg` : ''), null, 'amor'); if (llego(core) && core.fest !== fp.pmeta) setTimeout(fiesta, 700); return true;
}
const pideObj = () => { const p = core.perfil; return !!core.tour && !p.obj && !p.emb && !core.objNo && !!pesoSano(p, hoy); };
// primero lo del peso: poner la meta si falta, o celebrar cuando se alcanza
function tarjMeta() {
  const p = core.perfil; if (F !== hoy || !p) return ''; const T = (k, t, s, b, g) => `<section class="tarj" data-k="${k}"><div class="fila"><span style="width:76px;flex:none">${numiC(G().etapa, { gesto: g })}</span><div class="crece"><h2 style="font-size:22px">${t}</h2><p class="s">${s}</p></div></div><div class="fila">${b}</div></section>`;
  if (core.von && core.tour) return T('von', 'Tu objetivo ahora sí cambia tu comida', `Tu proteína queda en ${N(meta(core, hoy, dia(hoy)).p)} g al día${core.von > 1 ? ', y ya ajusté tu plan' : ''}.`, btn('vonOk', 'Entendido', 'b o crece') + btn('vonVer', 'Ver mi estrategia', 'b m crece'));
  if (core.vfn && core.tour) return T('vfn', 'Afiné mis cuentas', `Calculo mejor lo que gastas en el día. Tu meta de hoy: ${N(meta(core, hoy, dia(hoy)).k)} kcal.`, btn('vfnOk', 'Va', 'b o crece') + btn('comoC', 'Ver cómo', 'b m crece'), 'guino');
  if (core.vpn && core.tour) return T('vpn', 'Reforcé la proteína de tu plan', `Ajusté ${core.vpn === 1 ? 'un plato' : core.vpn + ' platos'}. Ahora la proteína sale de su fuente principal, no de sumar la del arroz o la fruta.`, btn('vpnOk', 'Va', 'b o crece') + btn('vpnVer', 'Ver mi plan', 'b m crece'), 'guino');
  if (pideObj()) return T('pobj', '¿A qué peso quieres llegar?', 'Dime también en cuánto tiempo. Vemos juntos qué es viable para tu cuerpo.', btn('objNo', 'Luego', 'b o crece') + btn('edita', 'Poner mi meta', 'b m crece', 'data-v="objetivo"'), 'wow');
  if (core.tour && p.pmeta && !p.emb && pesoSano(p, hoy) && llego(core) && core.fest !== p.pmeta) return T('lleg', `¡Llegaste a ${deci(p.pmeta)} kg!`, 'Lo lograste con constancia. Desde hoy tus calorías son para quedarte aquí.', btn('objSig', 'Otra meta', 'b o crece') + btn('objMan', 'Mantenerme', 'b m crece'), 'amor');
  return '';
}
// los pasos de la cuenta, con los números de la persona
/* ---------- tu estrategia: qué cambia en tu comida por lo que quieres lograr ---------- */
// promedio de la semana, para comparar sin que importe si hoy entrenas
const semProm = c => { const a = { k: 0, p: 0, h: 0, f: 0 }, f0 = lunesDe(hoy); let T; for (let i = 0; i < 7; i++) { T = meta(c, mas(f0, i), null); for (const x in a) a[x] += T[x] / 7; } return { ...a, k: Math.round(a.k / 10) * 10, p: Math.round(a.p), h: Math.round(a.h), f: Math.round(a.f), r: T.r, gk: T.gk, obj: T.obj, ritmo: T.ritmo }; };
const deD = () => { const c = JSON.parse(JSON.stringify({ ...core, plan: null, perfil: { ...DD(), semana: D.semana || {} }, pesos: core.perfil ? core.pesos : [{ d: hoy, k: D.peso }] })); ponRitmo(c, hoy); return c; };
const sinObj = c => ({ ...c, perfil: { ...c.perfil, obj: 'mantener', pmeta: null, metas: [], ritmo: undefined } });
const tablaE = (A, B, a, b) => `<table class="estr"><thead><tr><th></th><th>${a}</th><th>${b}</th></tr></thead><tbody>${[['Calorías', 'k', ''], ['Proteína', 'p', ' g'], ['Carbos', 'h', ' g'], ['Grasa', 'f', ' g']].map(([t, x, u]) => `<tr${B[x] !== A[x] ? ' class="si"' : ''}><th>${t}</th><td>${N(A[x])}${u}</td><td>${N(B[x])}${u}</td></tr>`).join('')}</tbody></table>`;
function pasosE(c, S) { // [ícono, qué, cómo]
  const p = c.perfil, M = p.metas || [], fz = fuerza(p), ent = Object.values(p.semana || {}).some(x => x.length), rep = REPARTO[p.comidas] || REPARTO[4], dos = Math.round(S.p * (rep.find(x => x[0] === 'comida') || [0, .35])[1] / 5) * 5, des = Math.round(S.p * rep[0][1] / 5) * 5, L = [], mus = M.includes('musculo'), pr = `${S.p} g de proteína al día`, por = `Unos ${des} g en el desayuno y ${dos} g en la comida.`;
  if (S.r === 'musculo') L.push(['proteina', pr, `${mus ? 'Es lo que tu músculo necesita para crecer. ' : ''}${por}`], ['rayo', `Unas ${N(Math.round(S.obj / 10) * 10)} kcal arriba de lo que gastas`, 'Suficiente para crecer. Con mucho más, casi todo lo extra se vuelve grasa.']);
  else if (S.r === 'grasa') L.push(['proteina', pr, `Más alta de lo normal, para que pierdas grasa y no músculo. ${por}`], ['rayo', `Unas ${N(Math.round(-S.obj / 10) * 10)} kcal abajo de lo que gastas`, 'A un paso que se puede sostener y sin quitarte los carbos.']);
  else if (S.r === 'recomp' || mus) L.push(['proteina', pr, `Para ganar músculo sin subir de peso. ${por}`], ['rayo', S.obj < -5 ? `Unas ${N(Math.round(-S.obj / 10) * 10)} kcal abajo de lo que gastas` : 'Comes lo mismo que gastas', 'Así tu cuerpo puede usar grasa mientras construye músculo. Es más lento que subir de peso.']);
  if (M.includes('rendir')) L.push(['carbos', ent ? 'Más carbos los días que entrenas' : 'Falta decirme qué entrenas', ent ? 'Son tu gasolina. Come 1 a 3 horas antes de entrenar, con carbos y poca grasa, y después algo con proteína.' : 'Con tus días y minutos subo tus carbos justo cuando los necesitas.']);
  if (M.includes('energia')) L.push(['sol', 'Carbos que duran más', 'Elijo avena, tortilla de maíz, frijoles y cereales integrales, y alimentos con hierro. Si el cansancio sigue 2 o 3 semanas, ve al médico.']);
  if (M.includes('sano')) L.push(['hoja', 'Más verdura, fruta y fibra', 'Busco acercarte a 400 g de verdura y fruta, y 25 g de fibra al día. Dejo para rara vez embutidos y grasas como manteca o crema.']);
  if (M.includes('ahorrar')) L.push(['bolsa', 'Lo que más rinde por tu dinero', 'Al armar tu plan escojo primero lo que da más proteína y energía por peso.']);
  return { L, falta: (mus || S.r === 'grasa' || S.r === 'musculo') && !fz && !p.emb, mus, alta: S.gk >= 1.6 };
}
function estrategia(c, corto_, solo) {
  const p = c.perfil; if (p.emb || edadHoy(p, hoy) < 18) return ''; const S = semProm(c), B = semProm(sinObj(c)), { L, falta, mus, alta } = pasosE(c, S); if (!L.length) return '';
  const cambia = ['k', 'p', 'h', 'f'].some(x => S[x] !== B[x]);
  return `<div class="pila estrat">${solo ? '' : `<h3>${core.perfil && !D ? 'Tu estrategia' : 'Así cambia tu comida'}</h3>`}${cambia && !corto_ ? tablaE(B, S, 'Solo mantenerte', 'Con tu objetivo') + '<p class="s">Promedio por día en tu semana.</p>' : ''}<ul class="lista">${L.map(([, h, t]) => `<li><b>${h}</b><br><small>${t}</small></li>`).join('')}</ul>${falta ? `<div class="alerta sua">${ic('pesa')}<div><b>${mus ? 'Te falta lo más importante: fuerza.' : 'Agrega ejercicio de fuerza.'}</b><br>${mus ? 'Comer más proteína casi no hace músculo por sí solo. ' : 'Ayuda a que no pierdas músculo. '}${core.perfil ? 'Con 2 o 3 días de pesas o calistenia por semana ya cuenta.' : 'En el paso de rutinas marca pesas o calistenia, 2 o 3 días por semana.'}</div></div>` : ''}${alta && !corto_ ? '<p class="s">Si tienes una enfermedad de los riñones, pregunta a tu médico antes de subir la proteína.</p>' : ''}</div>`;
}
// lo que cambió al guardar un objetivo
function cambioE(A, mov) {
  const B = semProm(core), igual = ['k', 'p', 'h', 'f'].every(x => A[x] === B[x]), e = estrategia(core, 1), pl = mov.n ? `<p><b>Ya ajusté tu plan:</b> ${mov.n} ${mov.n === 1 ? 'platillo' : 'platillos'} con gramos nuevos${mov.nuevos ? `, y ${mov.nuevos} ${mov.nuevos === 1 ? 'lo cambié' : 'los cambié'} por otro que sí cumple` : ''}.</p>` : '';
  abre(igual ? 'Tu objetivo quedó guardado' : 'Tu comida cambió', `${igual ? '' : tablaE(A, B, 'Antes', 'Ahora') + '<p class="s">Promedio por día en tu semana.</p>'}${pl}${e}`, (core.plan && (core.perfil.metas || []).some(m => /sano|energia|ahorrar/.test(m)) ? btn('planObj', 'Rehacer mi plan', 'b o') : '') + btn('cierra', 'Listo'));
}
function comoCalc() {
  const p = core.perfil, T = meta(core, hoy, dia(hoy)), jo = edadHoy(p, hoy) < 19, fl = (t, s, v, x = '') => `<li class="fila ${x}"><span class="crece"><b>${t}</b><small>${s}</small></span><b class="num">${v}</b></li>`, sg = v => `${v < 0 ? '−' : v > 0 ? '+' : ''}${N(Math.abs(v))}`;
  abre('Cómo calculo tu meta', `<ul class="lista cta">${fl('Tu cuerpo en reposo', 'Respirar, pensar, latir. Sale de tu peso, estatura, edad y sexo.', N(T.bmr))}${fl(jo ? 'Crecer y moverte' : 'Tu día sin ejercicio', jo ? 'Lo que pide tu edad y tu actividad diaria.' : ACT[p.act] || 'Tu actividad diaria.', sg(T.base - T.bmr))}${T.ses.length ? T.ses.map((x, i, l) => fl(esc(x.t), `${N(x.min)} min. Solo lo que gastas de más por entrenar.`, sg(i < l.length - 1 ? Math.round(kcSes(x, pesoMeta(core))) : T.gasto - l.slice(0, -1).reduce((a, y) => a + Math.round(kcSes(y, pesoMeta(core))), 0)))).join('') : fl('Tu entrenamiento de hoy', 'Hoy descansas.', sg(0))}${T.mio ? fl('Lo que aprendí de ti', 'Tu gasto real, según tu peso en ayunas y lo que comes.', sg(T.mio)) : ''}${T.aj ? fl('Ajuste por tu avance', 'Según cómo se ha movido tu peso.', sg(T.aj)) : ''}${/bajar|subir/.test(p.obj || '') || Math.abs(T.obj) > 5 ? fl('Tu objetivo', T.ritmo > .02 ? `Para ${T.r === 'grasa' ? 'bajar' : 'subir'} unos ${rit(T.ritmo)} por semana.` : llego(core) ? 'Ya llegaste: ahora te mantienes.' : 'Casi sin cambio.', sg(T.obj)) : ''}${fl('Tu meta de hoy', 'Redondeada a la decena.', `${N(T.k)} kcal`, 'tt')}</ul>
  <ul class="lista cta">${fl('Proteína', T.p > T.ref * T.gk + 1 ? 'Lo mínimo para tus calorías.' : `${T.gk.toLocaleString('es-MX')} g por cada kilo, según tu objetivo.`, `${N(T.p)} g`)}${fl('Grasa', `${Math.round(T.f * 900 / T.k)}% de tus calorías. Lo sano va de ${jo ? '25' : '20'} a 35%.`, `${N(T.f)} g`)}${fl('Carbohidratos', 'El resto: es tu energía para el día y para entrenar.', `${N(T.h)} g`)}</ul>
  <p class="s">Nunca te bajo de ${N(T.piso)} kcal, porque tu cuerpo las necesita para funcionar bien. Es un cálculo aproximado: dos personas iguales pueden gastar distinto, y por eso lo ajusto con tu peso.</p>`, btn('cierra', 'Entendido'));
}
// tu peso, a la mano
function tarjPeso() {
  if (F !== hoy || (!core.tour && !TO)) return ''; const y = core.pesos[core.pesos.length - 1], n = y ? entre(y.d, hoy) : 0, h = y && y.d === hoy && core.pesos.length > 1 || (y && y.d === hoy && y.a != null);
  return `<section class="tarj pes" data-k="peso"><div class="fila"><span class="dib">${ic('bascula')}</span><div class="crece"><h3>${y ? `${deci(y.k)} kg` : 'Tu peso'}</h3><small>${!y ? 'Aún no lo registras' : n === 0 ? (y.a === 1 ? 'Hoy, en ayunas' : 'Registrado hoy') : n === 1 ? 'Lo registraste ayer' : `Último registro hace ${n} días`}</small></div></div>${btn('peso', h ? 'Corregir peso de hoy' : 'Registrar peso actual', h ? 'b o' : 'b')}</section>`;
}
/* una sola tarjeta a la vez en Hoy, la que toca en ese momento */
function tarjA() {
  if (F !== hoy || !core.tour) return ''; const T = (h, p, bs, x = '', g = 'feliz') => `<section class="tarj apt" data-k="ap${esc(h)}"><div class="fila"><span style="width:64px;flex:none">${numiC(G().etapa, { gesto: g })}</span><div class="crece"><h3>${h}</h3><p class="s">${p}</p></div></div>${x}<div class="fila">${bs}</div></section>`;
  if (!aprende()) return core.nov === 2 && !(core.vistos || {}).aprende ? T('Puedo aprender de ti', 'Tu meta sale de una fórmula general. Si quieres, la saco de cómo responde tu cuerpo.', btn('apNov', 'Luego', 'b o crece') + btn('aprende', 'Ver cómo', 'b m crece'), '', 'wow') : '';
  const A = core.apr || {}, h = hora(), ay = ayerF(), pes = core.pesos.find(x => x.d === hoy);
  if (h >= 3 && h < 12 && !yaComio() && !(pes && pes.a === 1) && A.no !== hoy) { if (PK.d !== hoy) iniPeso(); PK.a = 1; return T('Antes de desayunar, pésate', 'En ayunas y después de ir al baño. Tampoco tomes agua antes.', btn('apHoyNo', 'Hoy no', 'b o crece') + btn('pkOk', 'Guardar', 'b m crece'), pesa() + ojoPeso(), 'guino'); }
  const E = estA(), P = AP.propone(core, days, hoy, E); if (P && P.cambia && !(A.log || []).length && A.visto !== hoy) return T('Ya sé cuánto gastas tú', `Son unas ${N(Math.round(E.gasto / 10) * 10)} kcal al día. La fórmula decía ${N(Math.round(E.F / 10) * 10)}.`, btn('apVisto', 'Luego', 'b o crece') + btn('aprende', 'Ver', 'b m crece'), '', 'wow');
  const J = AP.junta(core, days, hoy); if (J.listo && A.junta !== J.key) return T('Junta del domingo', 'Un minuto: qué funcionó, qué te frenó y un solo cambio.', btn('jNo', 'Esta vez no', 'b o crece') + btn('junta', 'Empezar', 'b m crece'));
  const L = AP.sobrantes(core, days, hoy, hecha); if (L.length) return T(L.length === 1 ? 'Ayer quedó un plato sin marcar' : `Ayer quedaron ${L.length} platos sin marcar`, esc(L.map(x => x.m.n).join('. ')) + '.', btn('apSi', L.length === 1 ? 'Sí lo comí' : 'Sí los comí', 'b o crece') + btn('apPasa', L.length === 1 ? 'Pasarlo a hoy' : 'Pasarlos a hoy', 'b m crece'), btn('apNada', 'Ninguna de las dos', 'x', 'style="justify-self:start"'), 'guino');
  if (AP.dudoso(core, days, ay)) return T(`Ayer anotaste ${N(totDia(dia(ay)).k)} kcal`, '¿Fue todo lo que comiste? Con días completos aprendo mejor.', btn('apFalto', 'Me faltó algo', 'b o crece') + btn('apTodo', 'Fue todo', 'b m crece'), '', 'guino');
  return '';
}
const COMO = `<details class="como"><summary>Cómo pesarte para que salga bien</summary><ul><li>Al despertar, después de ir al baño.</li><li>Antes de comer o beber, incluso agua o café.</li><li>En la misma báscula y con poca ropa.</li><li>Tres mañanas por semana o más. No tiene que ser diario.</li></ul><p class="s">Si pesarte te pone mal, regresa a la fórmula. Todo lo demás funciona igual.</p></details>`;
const kgS = s => Math.abs(s) < .05 ? 'casi no se movió' : `${s > 0 ? 'subió' : 'bajó'} ${Math.abs(s).toFixed(2)} kg por semana`;
function estadoA() { // una línea para el renglón de Hoy
  const A = core.apr || {}, E = estA(); if (A.cam && entre(A.cam.d, hoy) < 7) return `Tu cambio de la semana: ${A.cam.t.replace(/\.$/, '').replace(/^./, c => c.toLowerCase())}`;
  return E.listo ? `Gastas unas ${N(Math.round(E.gasto / 10) * 10)} kcal al día` : `Llevas ${Math.min(E.n, AP.PIDE.n)} de ${AP.PIDE.n} pesos en ayunas`;
}
function abreAprende() {
  const T = 'Aprende de mí', ej = EJA ? '<p class="ejt">Ejemplo con datos inventados</p>' : '', { core: c, days: ds } = datosA();
  if (!aprende() && !EJA) return abre(T, `<div class="fila"><span style="width:84px;flex:none">${numiC(G().etapa, { gesto: 'wow' })}</span><p class="crece"><b>La fórmula trata igual a todos los de tu tamaño.</b> Yo puedo ver cuánto comes y cómo cambia tu peso, y sacar tu meta de ahí.</p></div>
    <ul class="lista">${[['bascula', 'Pésate en ayunas', 'Al despertar, antes de comer o beber. Tres mañanas por semana o más.'], ['cocina', 'Anota lo que comes', 'Entre más completo el día, mejor aprendo.'], ['meta', 'En 2 o 3 semanas empiezo', 'Cada domingo te digo qué descubrí y tú decides si cambia tu meta.']].map(([i, a, b]) => `<li class="fila" style="padding:9px 0"><span class="ico">${ic(i)}</span><span class="crece"><b>${a}</b><br><small>${b}</small></span></li>`).join('')}</ul><p class="s">Es una opción aparte. La fórmula se queda como está y puedes regresar cuando quieras.</p>`, btn('apEj', 'Ver ejemplo', 'b o') + btn('apOn', 'Activar'));
  const E = estA(), A = c.apr || {}, P = AP.propone(c, ds, hoy, E), k = meta(c, hoy, ds[hoy]).k;
  if (!E.listo) {
    const p = AP.PIDE, L = [['Pesos en ayunas', E.n, p.n], ['Días con todo anotado', E.nc, p.comp], ['Días desde tu primer peso', E.dias, p.dias]], ya = L.every(x => x[1] >= x[2]);
    return abre(T, `<div class="fila"><span style="width:84px;flex:none">${numiC(G().etapa, { gesto: 'feliz' })}</span><p class="crece">${(A.log || []).length ? `<b>Me faltan datos recientes.</b> Tu meta sigue usando lo último que aprendí: ${N(k)} kcal hoy.` : `<b>Te estoy conociendo.</b> Mientras tanto tu meta sale de la fórmula: ${N(k)} kcal hoy.`}</p></div><div class="pila" style="gap:16px">${L.map(([t, v, m], i) => `<div class="pila" style="gap:6px"><div class="fila entre"><b>${t}</b><span class="nw">${v >= m ? 'Listo' : `${v} de ${m}`}</span></div>${barra(v, m, 'ap' + i)}</div>`).join('')}</div>${ya ? '<p>Todavía hay muchos días sin anotar entre tus pesos. Con 7 de cada 10 días completos ya puedo sacar la cuenta.</p>' : ''}${COMO}<div class="fila wrap">${btn('apEj', 'Ver ejemplo', 'b o')}${btn('modo', 'Volver a la fórmula', 'x', 'data-v="formula" style="padding:0 12px"')}</div>`, btn('peso', 'Anotar peso', 'b'));
  }
  const g = Math.round(E.gasto / 10) * 10, f = Math.round(E.F / 10) * 10, mg = Math.max(50, Math.round(E.sd * 1.3 / 10) * 10), mx = Math.max(g, f) * 1.05, usa = P.cambia && !P.espera, W = AP.ayunas(c, E.ini, E.fin);
  GD.pesoA = { P: W, t: { listo: true, desde: E.ini, a: E.a, b: E.b } };
  abre(T, `${ej}<div><p>Tú gastas al día unas</p><span class="num gran" style="font-size:46px">${N(g)} kcal</span><p class="s">Lo más probable es que esté entre ${N(g - mg)} y ${N(g + mg)}.</p></div>
    ${E.raro ? `<p class="alerta"><span>Me sale muy distinto a lo normal. Casi siempre es porque faltan cosas por anotar, como aceite, salsas o bebidas. Revísalo antes de confiar en este número.</span></p>` : ''}
    <div class="pila" style="gap:12px">${[['Tu cuerpo dice', g, 'g1'], ['La fórmula decía', f, 'g2']].map(([a, v, i]) => `<div class="pila" style="gap:5px"><div class="fila entre"><span>${a}</span><b>${N(v)} kcal</b></div>${barra(v, mx, 'ap' + i)}</div>`).join('')}</div>
    ${influye(`<p>Del ${fM(E.ini)} al ${fM(E.fin)} comiste <b>${N(E.I)} kcal al día</b> y tu peso <b>${kgS(E.sem)}</b>. ${Math.abs(E.sem) < .05 ? 'O sea que gastas casi lo mismo que comes.' : E.sem > 0 ? 'O sea que gastas un poco menos de lo que comes.' : 'O sea que gastas un poco más de lo que comes.'}</p>`, 'De dónde sale')}
    <div class="pila" style="gap:8px"><h3>Tus pesos en ayunas</h3>${lienzo('pesoA', 190, `Gráfica de ${W.length} pesos en ayunas`)}<p class="ley"><span class="l1">Peso</span><span class="l2">Tendencia</span></p></div>
    <div class="pila" style="gap:6px"><div class="fila entre"><h3>Qué tanto te conozco</h3><b>${Math.round(E.w * 100)}%</b></div>${barra(E.w, 1, 'apw')}<p class="s">Esa parte del cálculo sale de ti. El resto todavía viene de la fórmula.</p></div>
    ${usa ? influye(`<p>Hoy pasaría de <b>${N(P.k0)}</b> a <b>${N(P.k1)} kcal</b>.</p>${P.falta ? '<p class="s">Voy por partes, máximo 150 kcal por semana, para que no brinque.</p>' : ''}`, 'Tu meta') : influye(`<p>Hoy es de <b>${N(k)} kcal</b>${(A.log || []).length ? ' y ya usa lo que aprendí de ti' : '. Lo que aprendí coincide con la fórmula, así que no cambia'}.</p>${P.espera ? `<p class="s">La reviso otra vez en ${nd(P.espera)}.</p>` : ''}`, 'Tu meta')}
    ${EJA ? '' : `${COMO}<div class="fila wrap">${btn('peso', 'Anotar peso', 'b o')}${btn('junta', 'Junta de la semana', 'b o')}${btn('modo', 'Volver a la fórmula', 'x', 'data-v="formula" style="padding:0 12px"')}</div>`}`,
    EJA ? btn('apEjJ', 'Ver su junta', 'b o') + btn('apEjNo', 'Salir del ejemplo') : usa ? btn('cierra', 'Dejarla igual', 'b o') + btn('apUsa', `Usar ${N(P.k1)}`) : btn('cierra', 'Listo'));
  hoja.querySelectorAll('.lz svg[data-g]').forEach(e => vigila.observe(e));
}
/* ---------- junta del domingo ---------- */
const xDe = (v, de) => `${v} de ${de} días`;
const JB = { pro: (v, d) => `Llegaste a tu proteína ${xDe(v, d)}. Es lo que más cuida tu músculo.`, vf: (v, d) => `Comiste 400 g o más de verdura y fruta ${xDe(v, d)}.`, agua: (v, d) => `Cumpliste tu meta de agua ${xDe(v, d)}.`, reg: (v, d) => `Anotaste completo ${xDe(v, d)}. De ahí sale todo lo que aprendo.`, peso: (v, d, J) => `Te pesaste en ayunas ${J.pesos} ${J.pesos === 1 ? 'vez' : 'veces'}. Así veo tu cambio real.`, kc: (v, d) => `Comiste suficiente ${xDe(v, d)}.` };
const JM = { pro: (v, d) => `Tu proteína quedó corta ${xDe(d - v, d)}.`, vf: (v, d) => `Quedaste abajo de 400 g de verdura y fruta ${xDe(d - v, d)}.`, agua: (v, d) => `No llegaste a tu agua ${xDe(d - v, d)}.`, reg: (v, d) => `${d - v === 1 ? 'Quedó 1 día' : `Quedaron ${d - v} días`} sin anotar completo, y ahí no sé qué pasó.`, peso: v => v ? `Solo tengo ${v} ${v === 1 ? 'peso' : 'pesos'} en ayunas de esta semana.` : 'No tengo ningún peso en ayunas de esta semana.', kc: (v, d) => `Comiste menos de lo que necesitas ${xDe(d - v, d)}.` };
function cambioJ(J) {
  if (!J.mal) return { id: '', t: 'Nada que cambiar. Repite esta semana.', s: 'Todo quedó en su punto.' }; const id = J.mal.id, x = J.pon, f = x && buscaId(core, x.id);
  if (f) return { id, t: `Suma ${x.g} g de ${corto(f).toLowerCase()} a tu ${SLOTS[x.s].toLowerCase()}.`, s: id === 'pro' ? `Son ${N(f.p * x.g / 100)} g de proteína más.` : id === 'kc' ? `Son ${N(f.k * x.g / 100)} kcal más.` : 'Con eso te acercas a los 400 g del día.', pon: x };
  return { id, ...{ agua: { t: 'Toma un vaso al despertar y otro con cada comida.', s: 'Son 250 ml cada uno. Los días que te peses, primero la báscula y luego el agua.' }, reg: { t: 'Anota cada comida en cuanto la termines.', s: 'También lo chico: aceite, salsas y bebidas.' }, peso: { t: 'Pésate lunes, miércoles y viernes al despertar.', s: 'En ayunas: antes de comer o beber.' }, pro: { t: 'Pon una proteína en cada comida.', s: 'Pollo, huevo, pescado, frijol o queso.' }, vf: { t: 'Agrega una verdura a tu comida y a tu cena.', s: 'Con 100 g en cada una se nota.' }, kc: { t: 'No te saltes la colación de tu plan.', s: 'Es la forma más fácil de llegar.' } }[id] };
}
function abreJunta() {
  const { core: c, days: ds } = datosA(), J = AP.junta(c, ds, hoy), T = 'Junta del domingo'; if (!J.listo) return abre(T, `<div class="fila"><span style="width:84px;flex:none">${numiC(G().etapa)}</span><p class="crece"><b>Todavía no hay mucho que contar.</b> Necesito 3 días con comida anotada del ${fM(J.ini)} al ${fM(J.fin)}. Tengo ${J.n}.</p></div>`, btn('cierra', 'Listo'));
  const E = estA(), P = AP.propone(c, ds, hoy, E), C = cambioJ(J), usa = P && P.cambia && !P.espera, a = J.antes; JQ = { C, c: usa ? P.c : null, key: J.key, g: E.gasto, k: P && P.k1 };
  abre(T, `${EJA ? '<p class="ejt">Ejemplo con datos inventados</p>' : ''}<div class="fila"><span style="width:84px;flex:none">${numiC(G().etapa, { gesto: a && a.v / a.de >= .6 ? 'amor' : 'feliz' })}</span><div class="crece"><b>Del ${fM(J.ini)} al ${fM(J.fin)}</b><p>Comiste ${N(J.k)} kcal al día. Tu meta era de ${N(J.mk)}.</p></div></div>
    ${a ? `<p><b>Quedamos en:</b> ${esc(a.t.replace(/^./, x => x.toLowerCase()).replace(/\.$/, ''))}. ${a.id === 'peso' ? `Te pesaste ${a.v} de 3 mañanas.` : `Cumpliste la meta ${xDe(a.v, a.de)}.`}</p>` : ''}
    <div class="jt jb"><h3>${ic('ok')}Lo que funcionó</h3><p>${J.bien.v ? JB[J.bien.id](J.bien.v, J.bien.de, J) : `Anotaste ${xDe(J.n, 7)}. Con eso empezamos.`}</p></div>
    ${J.mal ? `<div class="jt jm"><h3>${ic('meta')}Lo que te frenó</h3><p>${JM[J.mal.id](J.mal.v, J.mal.de)}</p></div>` : ''}
    <div class="jt jc"><h3>${ic('chispa')}Tu único cambio</h3><div class="fila">${C.pon ? `<span class="jf">${DIB.comida(buscaId(core, C.pon.id))}</span>` : ''}<div class="crece"><b>${esc(C.t)}</b><p>${C.s}${C.pon && buscaId(core, C.pon.id).u ? ` Equivale a ${piezas(buscaId(core, C.pon.id), C.pon.g)}.` : ''}</p></div></div></div>
    ${usa ? influye(`<p>De <b>${N(P.k0)}</b> a <b>${N(P.k1)} kcal</b>, porque gastas unas ${N(Math.round(E.gasto / 10) * 10)} al día y tu peso ${kgS(E.sem)}.</p>`, 'Tu meta') : `<p class="s">${!E.listo ? 'Tu meta sigue con la fórmula mientras junto más pesos en ayunas y días completos.' : 'Tu meta se queda igual esta semana.'}</p>`}`,
    EJA ? btn('apEjNo', 'Salir del ejemplo') : usa ? btn('jOk', 'Dejar mi meta', 'b o', 'data-v="0"') + btn('jOk', 'Va', 'b', 'data-v="1"') : btn('jOk', 'Va, esta semana', 'b', 'data-v="0"'));
}
/* ---------- el plan se corrige solo ---------- */
function apRevisa(callado) { // devuelve si movió algo
  if (!aprende() || !core.plan) return false; const antes = JSON.stringify(core.plan.dias.map(d => d.comidas)), L = AP.corrige(core, days, hoy, hecha); if (!L.length) return false; guarda(); if (callado) return true; const x = L[0], f = buscaId(core, x.id);
  setTimeout(() => aviso(L.length === 1 ? `Acomodé tu ${SLOTS[x.s].toLowerCase()}: ${corto(f).toLowerCase()} de ${x.de} a ${x.a} g` : new Set(L.map(y => y.f)).size === 1 ? `Acomodé ${L.length} cantidades de tu plan de ${L[0].f === hoy ? 'hoy' : 'ese día'}` : 'Acomodé los gramos de tu plan', () => { JSON.parse(antes).forEach((m, i) => { core.plan.dias[i].comidas = m; }); guarda(); pinta(); }), quieto ? 0 : 350); mantiene(); return true;
}
// apunta la meta con la que se armó cada día del plan, y después ajusta los gramos a la nueva
const marcaK = () => { for (const d of (core.plan || { dias: [] }).dias) if (d.k == null && d.f >= hoy) d.k = core.vf === 2 ? meta(core, d.f, days[d.f]).k : Math.round(d.comidas.reduce((s, m) => s + (m.tot ? m.tot.k : 0), 0)); };
const acomoda = () => !!core.plan && AP.corrige(core, days, hoy, hecha).length > 0;
function usaMeta(c, g, k) { AP.corrige(core, days, hoy, hecha); const A = core.apr = { c: 0, log: [], ...core.apr }; A.c = c; A.log = A.log.concat({ d: hoy, c, g: Math.round(g), k }).slice(-60); guarda(); }
function cambiaModo(v) {
  const antes = core.modo || 'formula'; if (v === antes) return; if (core.plan && v === 'aprende') core.plan.dias.forEach(d => { d.k = meta(core, d.f, null).k; }); core.modo = v; core.apr = { c: 0, log: [], desde: hoy, ...core.apr }; core.nov = 3; guarda();
}
/* ---------- descubrir: cada función, explicada en su lugar ---------- */
const DESC = [
  ['reg', 'mas', 'Registrar en un toque', 'Tu plan, lo de ayer y lo que más comes ya están listos para tocarse.', { tab: 'hoy', el: '#tabs .numi', t: 'Aquí registras, desde cualquier pantalla. Un toque a lo que comiste y ajustas con − y +.' }],
  ['plato', 'hoy', 'Tu plato se deja tocar', 'Toca Proteína, Carbos o Grasa y ves de qué alimentos viene.', { tab: 'hoy', el: '.caja', hacer: () => { SCT = 'p'; pintaSec(); }, t: 'Toca cada color. Salen los alimentos de donde viene y cuántos gramos te faltan.' }],
  ['agua', 'gota', 'El agua', 'Suma vasos con un toque o haz olas con el dedo.', { tab: 'hoy', el: '#mar', sube: 1, t: 'Un toque suma un vaso. Si arrastras el dedo haces olas y no se suma nada.' }],
  ['numi', 'percha', 'Vestir a Numi', 'Gana ropa con tus rachas y elige si te habla tierno, bromista o entrenador.', { tab: 'hoy', el: '.nbx', t: 'Tócame, apriétame o cárgame. Con el gancho me cambias de ropa, mi forma de hablar o me dejas en silencio.' }],
  ['peso', 'bascula', 'Registrar tu peso', 'Un botón en Hoy. De preferencia en ayunas.', { tab: 'hoy', el: '[data-k=peso]', sube: 1, t: 'Aquí anotas tu peso actual. Hazlo en ayunas y después de ir al baño: así comparo días iguales y tu avance sale real.' }],
  ['nombres', 'busca', `${FOODS.length} alimentos`, 'Ingredientes, platos de todo el mundo, cadenas y marcas.', { tab: 'cocina', el: '.pask', antes: () => { K.paso = 1; }, t: 'En Cocina y en Registrar busca por el nombre que uses: ramen, oreo, coca zero, whopper. Si pesaste la carne o el arroz antes de cocinar, escribe crudo. El ajo, el cilantro y los chiles los uso para dar sabor.' }],
  ['cocina', 'cocina', 'Cocinar con lo que tienes', 'Marca lo de tu refri y sale un plato con gramos exactos.', { tab: 'cocina', el: '.pask', antes: () => { K.paso = 1; }, t: 'Son tres pasos: marcas lo que tienes, dices cómo lo quieres y te doy platos. Tus ingredientes se quedan guardados.' }],
  ['recetario', 'cocina', `Recetario con ${RECETAS.length} platillos`, 'De diario, mediterránea, asiática, latina y más, con tus gramos.', { tab: 'cocina', el: '[data-k=krb]', antes: () => { K.paso = 1; }, t: 'Aquí están todas mis recetas y las puedes filtrar por cocina. Te digo cuáles ya puedes hacer y qué te falta para las demás. Al abrir una, los gramos ya salen para ti.' }],
  ['plan', 'plan', 'Tu semana armada', 'Siete días de platos con lo que tienes o con tu presupuesto.', { tab: 'plan', el: '.cont', alto: 360, t: 'Aquí te armo 7 días. Puedes pedirlo solo con lo que tienes, y la lista del súper sale sola.' }],
  ['cambia', 'cambia', 'Cambiar lo que no te gusta', 'Cambia un plato completo o un solo ingrediente.', { tab: 'plan', el: '.flota', si: () => !!core.plan, no: 'Primero crea tu plan. En cada plato vas a ver el botón Cambiar.', t: 'Con Cambiar sale otro plato. Si abres la receta, puedes cambiar solo un ingrediente.' }],
  ['stats', 'graf', 'Tus estadísticas', 'Tu peso, tu comida favorita, tus mejores días de agua y qué significan.', { tab: 'yo', antes: () => { VY = 'progreso'; }, el: '.hs', t: 'Todo lo que has comido, junto. Toca la comida de la montaña y baja para ver tu peso, tu agua y cómo vas.' }],
  ['objetivo', 'meta', 'Tu peso meta', 'Dime a qué peso quieres llegar y en cuánto tiempo, y te digo qué es viable.', { tab: 'yo', antes: () => { VY = 'perfil'; }, si: () => !!pesoSano(core.perfil, hoy) && !core.perfil.emb, no: 'Tu perfil no lleva peso meta. Calculo lo que tu cuerpo necesita hoy.', el: '[data-k=obj]', sube: 1, t: 'Aquí está tu objetivo. Te digo cuál es tu rango saludable, cuánto te falta y más o menos cuándo llegas.' }],
  ['aprende', 'bascula', 'Que aprenda de ti', 'Tu meta sale de cómo responde tu cuerpo y no de una fórmula.', { tab: 'yo', antes: () => { VY = 'perfil'; }, el: '[data-k=modo]', sube: 1, t: 'Aquí eliges de dónde sale tu meta. Con Aprende de mí uso tu peso en ayunas y lo que comes, y cada domingo te cuento qué descubrí.' }],
  ['libre', 'vida', 'Tomarte un día libre', 'Pausa las calorías un día sin perder tu racha.', { tab: 'hoy', el: '[data-a=vida]', sube: 1, t: 'Para fiestas, viajes o días pesados. Tu racha sigue y al otro día vuelves normal, sin compensar.', }],
  ['look', 'chispa', 'Cambiar de colores', 'Dos paletas y modo oscuro. Elige la tuya.', { tab: 'yo', antes: () => { VY = 'perfil'; }, el: '[data-k=look]', sube: 1, t: 'Aquí cambias mis colores. Prueba Atardecer y Laguna, en claro o en oscuro.' }],
  ['racha', 'brote', 'Tu bonsái', 'Es tu racha: lo riegas al registrar y crece hasta el día 500.', { tab: 'hoy', el: '#top .pastilla', t: 'Este es tu bonsái. Se cuida igual que tu cuerpo: un poco cada día. Anota algo y lo riegas. No te digo en qué se convierte.' }],
  ...(MOV && (MOV.abierta || MOV.ia) ? [
  ['chat', 'chat', 'Preguntarme lo que sea', 'Recetas, cambios o qué cenar con lo que te falta.', { tab: 'hoy', el: '.cha', t: 'Pregúntame qué cenar, con qué cambiar un ingrediente o cómo organizar tu semana. Sé lo que llevas hoy.' }],
  ['foto', 'foto', 'Registrar con una foto', 'Tómale foto a tu plato y calculo qué trae.', { tab: 'hoy', el: '#tabs .numi', t: 'Toca aquí y elige la cámara. Calculo los alimentos y sus gramos; revísalos antes de guardar, porque una foto no ve todo.' }]
  ] : [])
];
function abreDescubre() {
  const v = core.vistos || {}, n = DESC.filter(d => v[d[0]]).length; tituloH = '';
  abre('Descubre a Numi', `<div class="fila"><span style="width:84px;flex:none">${numiC(G().etapa, { gesto: n === DESC.length ? 'amor' : 'feliz' })}</span><div class="crece pila" style="gap:8px"><p>${n === DESC.length ? '<b>Ya lo viste todo.</b> El birrete es tuyo, búscalo en mi ropa.' : 'Toca una y te llevo a donde está. Si las ves todas, me gano un birrete.'}</p>${barra(n, DESC.length, 'desc')}<small>${n} de ${DESC.length}</small></div></div><ul class="lista">${DESC.map(([id, i, t, s]) => `<li><button class="ren ${v[id] ? 'visto' : ''}" data-a="descVe" data-v="${id}"><span class="ico">${ic(v[id] ? 'ok' : i)}</span><span class="crece"><b>${t}</b><small>${s}</small></span>${ic('der')}</button></li>`).join('')}</ul>`, btn('tour', 'Repetir el recorrido', 'b o') + btn('cierra', 'Listo'));
}
function vHoy() {
  const d = dia(F), T = meta(core, F, d), t = totDia(d), q = T.k - t.k, g = G(), pd = planDe(F), n = T.ses.length, lib = esLibre(F), sg = lib ? null : sigue();
  const mac = [['Proteína', 'p', 'var(--prot2)'], ['Carbos', 'h', 'var(--carb)'], ['Grasa', 'f', 'var(--gra2)']].map(([m, k, c]) => `<button class="macro" data-a="sector" data-v="${k}" aria-label="${m}: ${N(t[k])} de ${T[k]} gramos. Ver de qué alimentos viene"><small>${m}</small><div class="num">${cu('m' + k, t[k])}<span style="font-size:16px"> / ${T[k]} g</span></div>${barra(t[k], T[k], 'mb' + k).replace('data-ba', `style="background:${c}" data-ba`)}</button>`).join('');
  const tarj = sg && sg.m ? `<article class="tarj v" data-k="${F}|${sg.i}"><div class="esc-c"><button class="esc" data-a="verPlan" data-v="${F}|${sg.i}" aria-label="Ver ${esc(sg.m.n)}">${escena(sg.m)}</button>${btn('cambia', ic('cambia') + 'Cambiar', 'flota', `data-v="${F}|${sg.i}" aria-label="Cambiar por otro plato"`)}</div><div class="d"><div><small>Sigue tu ${SLOTS[sg.m.slot].toLowerCase()}</small><h2>${esc(sg.m.n)}</h2></div>${avisoAl(conAlergia(sg.m))}${noTengo(sg.m, `${F}|${sg.i}`)}<div>${lin(completa(core, sg.m))}</div><div class="fila">${btn('verPlan', 'Ver receta', 'b o crece', `data-v="${F}|${sg.i}"`)}${F <= hoy ? btn('comiPlan', 'Lo comí', 'b m crece', `data-v="${F}|${sg.i}"`) : ''}</div></div></article>`
    : sg && sg.fin ? `<div class="tarj fila"><span style="width:70px;flex:none">${numiC(g.etapa, { gesto: 'feliz' })}</span><div><h3>Completaste el plan de este día</h3><p class="s">Todas tus comidas están registradas.</p></div></div>`
      : !core.plan && !lib && (core.nov || !core.tour || Object.keys(core.vistos || {}).length) ? `<div class="tarj"><h3>¿Te armo la semana?</h3><p class="s">Siete días de platos con gramos y la lista de compras, dentro de tu presupuesto.</p>${btn('tab', 'Crear mi plan', 'b', 'data-v="plan"')}</div>` : '';
  const slots = Object.entries(SLOTS).map(([s, nom]) => {
    const e = (d.e || []).filter(x => x.s === s), p = pd && !lib ? pd.comidas.map((m, i) => [m, i]).filter(([m]) => m.slot === s && !hecha(m, F)) : [], ab = AB.includes(s);
    return `<div class="com" data-k="m${s}"><div class="fila"><button class="com-t fila" data-a="abreCom" data-v="${s}" aria-expanded="${ab}" ${e.length || p.length ? '' : 'disabled'}><span class="pf">${e.length ? e.slice(0, 3).map(x => `<span>${DIB.comida(deE(x))}</span>`).join('') : p.length ? p[0][0].items.slice(0, 3).map(x => buscaId(core, x.id)).filter(Boolean).map(f => `<span class="pl">${DIB.comida(f)}</span>`).join('') : '<span class="v"></span>'}</span><span class="crece"><b>${nom}</b><small class="una-linea">${e.length ? esc(e.map(x => x.n).join(', ')) : p.length ? 'Plan: ' + esc(p[0][0].n) : 'Sin registrar'}</small></span>${e.length ? `<b>${N(suma(e).k)}</b>` : ''}</button>${btn('busca', ic('mas'), 'x r', `data-v="${s}" aria-label="Agregar a ${nom}"`)}</div>
    ${ab ? `<ul class="lista">${[...e.filter(x => !(x.pl && nomG(x))), ...e.filter(x => x.pl && nomG(x))].map((x, i, l) => `${x.pl && nomG(x) && (!i || l[i - 1].pl !== x.pl) ? `<li class="fila gpl" data-k="g${x.pl}"><span class="crece"><small>Plato completo</small><br><b>${esc(nomG(x))}</b></span>${btn('quitaPl', 'Quitar', 'b o', `data-v="${x.pl}" style="flex:none" aria-label="Quitar ${esc(nomG(x))} de lo que comiste"`)}</li>` : ''}<li data-k="e${x.i}"><button class="fila" data-a="entrada" data-v="${x.i}" style="width:100%;text-align:start"><span class="dib">${DIB.comida(deE(x))}</span><span class="crece"><b style="font-weight:600">${esc(x.n)}</b><br><small>${N(x.g)} g${x.est ? ', estimado' : ''} · proteína ${N(x.p)} g</small></span><b>${N(x.k)}</b></button></li>`).join('')}${p.map(([m, i]) => `<li class="fila"><button class="crece" data-a="verPlan" data-v="${F}|${i}" style="text-align:start;min-height:44px"><small>De tu plan</small><br><b style="font-weight:600">${esc(m.n)}</b></button>${F <= hoy ? btn('comiPlan', 'Lo comí', 'b m', `data-v="${F}|${i}" style="flex:none"`) : ''}</li>`).join('')}</ul>` : ''}</div>`;
  }).join('');
  const tAp = tarjA();
  return `<section class="hero">${lib ? saludo() : filaN()}<div class="semana" id="semana">${Array.from({ length: 28 }, (_, i) => mas(hoy, i - 21)).map(f => `<button data-a="irDia" data-v="${f}" aria-pressed="${f === F}" class="${activo(days[f]) ? 'ok' : ''} ${esLibre(f) ? 'dl' : ''}" aria-label="${nomDia(f)}${esLibre(f) ? ', día libre' : activo(days[f]) ? ', con registro' : ''}">${f === hoy ? 'Hoy' : DIAS[aFecha(f).getDay()].slice(0, 3)}<b>${aFecha(f).getDate()}</b><i>${esLibre(f) ? ic('vida') : ''}</i></button>`).join('')}</div>
  ${lib ? heroLibre(d, t, g) : `<div class="kcal"><div><h1>${cu('kcal', Math.abs(q))}</h1><p>${q >= 0 ? `kcal por comer de ${N(T.k)}` : `kcal arriba de ${N(T.k)}. Mañana sigues normal.`}</p></div></div>
  <div class="platofila"><div class="caja">${plato(T, t)}</div><div>${mac}</div></div>`}</section>
  <div class="cont">${tarjMeta()}${core.tour && !core.bon && !pideObj() ? `<div class="tarj" data-k="bonn"><div class="fila"><span style="width:104px;flex:none">${luzR(g.etapa)}</span><div><h2>Este es tu bonsái</h2><p class="s">Es tu nueva racha, y se cuida igual que tu cuerpo.</p></div></div>${btn('racha', 'Conocerlo')}</div>` : ''}${core.tour && core.bon && !pideObj() && !core.lookOk ? `<div class="tarj" data-k="lookn"><div><h2>Estrené look</h2><p class="s">Elige tu paleta y el modo. Lo cambias cuando quieras en tu perfil.</p></div>${looks()}${btn('lookOk', 'Me gusta así')}</div>` : ''}${core.tour && core.bon && !pideObj() && core.lookOk && !core.nov && !Object.keys(core.vistos || {}).length ? `<div class="tarj" data-k="nov"><div class="fila"><span style="width:76px;flex:none">${numiC(g.etapa, { gesto: 'wow' })}</span><div><h3>Tengo cosas nuevas</h3><p class="s">Te llevo a cada una y te digo para qué sirve.</p></div></div><div class="fila">${btn('novNo', 'Luego', 'b o crece')}${btn('descubre', 'Enséñame', 'b m crece')}</div></div>` : ''}${core.tour && !core.rut && (core.perfil.tipos || []).length > 1 && !pideObj() ? `<div class="tarj" data-k="rutn"><h3>Separa tus rutinas</h3><p class="s">Ahora cada actividad lleva sus días y sus minutos. Revisa ${esc((x => x.slice(0, -1).join(', ').toLowerCase() + ' y ' + x[x.length - 1].toLowerCase())(core.perfil.tipos))} para que tus calorías salgan bien.</p>${btn('edita', 'Revisar mis rutinas', 'b', 'data-v="entreno"')}</div>` : core.tour && core.bon && core.lookOk && !pideObj() && core.tv !== 2 ? `<div class="tarj" data-k="tvn"><div class="fila"><span style="width:76px;flex:none">${numiC(g.etapa, { gesto: 'wow' })}</span><div><h3>Mi recorrido trae cosas nuevas</h3><p class="s">Tu peso, el día libre, tu objetivo, los colores y más. Unos 2 minutos.</p></div></div><div class="fila">${btn('tvNo', 'Luego', 'b o crece')}${btn('tour', 'Enséñame', 'b m crece')}</div></div>` : ''}${core.tour ? '' : `<div class="tarj"><div class="fila"><span style="width:76px;flex:none">${semilla(1)}</span><div><h3>¿Te enseño la app jugando?</h3><p class="s">Son ${PASEO.length} pasos cortos, unos 2 minutos.</p></div></div><div class="fila">${btn('tourNo', 'Ahora no', 'b o crece')}${btn('tour', 'Vamos', 'b m crece')}</div></div>`}${F === hoy && !g.racha.hoy && g.racha.n > 0 && new Date().getHours() >= 18 ? `<div class="tarj fila"><span style="width:68px;flex:none" class="seco">${luzR(g.etapa)}</span><p class="crece"><b>Tu bonsái tiene sed.</b> Llevas ${nd(g.racha.n)} cuidándolo. Con una comida lo riegas.</p>${btn('busca', 'Registrar', 'b m', 'style="flex:none"')}</div>` : ''}${tAp}${tAp.includes('pkOk') ? '' : tarjPeso()}${lib ? cuerpoLibre(libresEn(F, 7)) : tarj}
  ${lib ? '' : tarjSin()}${!lib && F === hoy ? tarjLibre() : ''}
  <section class="tarj" style="gap:4px"><h2>Tus comidas</h2>${slots}</section>
  ${tanque(d.agua || 0, g.etapa)}
  ${masDia(d, T, g, lib)}</div>`;
}
/* ---------- agua: un tanque con olas donde Numi flota ---------- */
const DICHOS = ['Toca el agua y sírveme un vaso', '¡Ah, qué fresca!', 'Ya estoy flotando', '¡Otra, otra!', 'Vamos a la mitad', 'Esto ya es alberca', 'Casi, casi', 'Uno más y llegamos', '¡Meta de agua lista!'];
const OLA = c => `<svg class="ola ${c}" viewBox="0 0 800 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 18C50 2 100 2 150 14S250 34 300 24 370 10 400 18 500 2 550 14 650 34 700 24 770 10 800 18V40H0Z"/></svg>`;
const vM = () => vasosMeta(core), litM = () => (vM() / 4).toLocaleString('es-MX'), dicho = n => { const m = vM(); return DICHOS[n >= m ? 8 : n === m - 1 ? 7 : Math.min(6, Math.round(n * 8 / m))]; };
const faltaAgua = n => { const m = vM(); return n >= m ? (n > m ? `Meta cumplida, +${n - m}` : 'Meta cumplida') : `Te ${n === m - 1 ? 'falta 1 vaso' : `faltan ${m - n} vasos`}`; };
const tanque = (n, e) => `<section class="tarj v" data-k="agua"><div class="mar" id="mar" data-a="agua" data-v="1" style="--n:${Math.min(1, n / vM())}"><div class="nivel n1">${OLA('tras')}</div><div class="linea l1" style="top:${(92 - 184 / vM()).toFixed(1)}%"><span>1 litro</span></div><div class="linea"><span>Meta: ${litM()} litros</span></div><div class="nivel n2"><div class="nada"><div class="mece"><img class="dona" src="img/c-dona1.webp" alt=""><span class="nagua" data-fijo data-k="na${kRopa()}">${numiYo(e, { vivo: 1 })}</span><img class="dona" src="img/c-dona2.webp" alt=""></div></div></div><div class="nivel n3">${OLA('fre')}<i class="bu"></i><i class="bu"></i><i class="bu"></i><i class="bu"></i></div>
  <div class="mt"><h3>Agua</h3><b class="num"><span id="aguaml">${N(n * 250)}</span><small> de ${N(vM() * 250)} ml</small></b><p id="aguat">${dicho(n)}</p></div></div><div class="mb"><button class="x r" data-a="agua" data-v="-1" aria-label="Quitar un vaso">${ic('menos')}</button><div class="crece"><b id="aguan">${faltaAgua(n)}</b><small>1 vaso son 250 ml</small></div><button class="b" data-a="agua" data-v="1">${ic('gota')}Un vaso</button></div><button class="x porq" data-a="aguaP">¿Por qué ${litM()} litros?</button></section>`;
let tG = 0;
function chapuzon(n, v) {
  const m = $('#mar'); if (!m) return; const H = m.clientHeight, W = m.clientWidth, sube = () => { m.style.setProperty('--n', Math.min(1, n / vM())); $('#aguaml').textContent = N(n * 250); $('#aguan').textContent = faltaAgua(n); if ($('#ag2')) $('#ag2').textContent = N(n * 250) + ' ml'; $('#aguat').textContent = dicho(n); }; if (quieto) return sube();
  const mece = m.querySelector('.mece'), y = q => H * (.92 - .46 * Math.min(1, q / vM())), pone = (c, h) => { const e = document.createElement('div'); e.className = c; e.innerHTML = h || ''; m.append(e); return e; }, anima = (e, k, o) => { e.animate(k, { fill: 'both', ...o }).onfinish = () => e.remove(); };
  if (v < 0) { sube(); mece.animate([{ transform: 'none' }, { transform: 'translateY(16px) rotate(-10deg)' }, { transform: 'none' }], { duration: 700, easing: 'ease-in-out' }); return; }
  const x = W * (.4 + (tG++ % 3) * .08), y0 = y(n - 1), G = '<img src="img/c-gota.webp" alt="">';
  const g = pone('gota', G); g.animate([{ transform: `translate(${x}px,-60px) scale(.7,1.15)` }, { transform: `translate(${x}px,${y0 - 34}px) scale(.85,1.2)` }], { duration: 330, easing: 'cubic-bezier(.5,0,.9,.6)', fill: 'both' }).onfinish = () => {
    g.remove(); if (!m.isConnected) return; sube(); son(n === vM() ? 'gana' : 'plop'); gesto(m.querySelector('.vivo'), n === vM() ? 'amor' : ['feliz', 'risa', 'guino'][n % 3], 1600);
    for (let i = 0; i < 12; i++) { const a = -Math.PI * (.12 + .76 * i / 11), r = 46 + (i * 37 % 40), s = .28 + (i * 13 % 5) * .07, dx = Math.cos(a) * r, dy = Math.sin(a) * r * 1.25; anima(pone('gota', G), [{ transform: `translate(${x}px,${y0 - 20}px) scale(${s})`, opacity: 1 }, { transform: `translate(${x + dx}px,${y0 + dy}px) scale(${s})`, opacity: 1, offset: .45, easing: 'ease-in' }, { transform: `translate(${x + dx * 1.7}px,${y0 + 14}px) scale(${s * .7})`, opacity: 0 }], { duration: 760, easing: 'cubic-bezier(.1,.7,.4,1)' }); }
    for (let i = 0; i < 2; i++) anima(pone('onda'), [{ transform: `translate(${x - 40}px,${y0 - 6}px) scale(.2)`, opacity: .95 }, { transform: `translate(${x - 40}px,${y0 - 10}px) scale(${2 + i * .8})`, opacity: 0 }], { duration: 760, delay: i * 130, easing: 'ease-out' });
    anima(pone('mas250', '+250 ml'), [{ transform: `translate(${x - 20}px,${y0 - 40}px) scale(.6)`, opacity: 0 }, { transform: `translate(${x - 20}px,${y0 - 58}px) scale(1.1)`, opacity: 1, offset: .35 }, { transform: `translate(${x - 20}px,${y0 - 70}px) scale(1)`, opacity: 0 }], { duration: 950, easing: 'ease-out' });
    const meta = n === vM(); mece.getAnimations().filter(q => !(q instanceof CSSAnimation)).forEach(q => q.cancel()); mece.animate(meta ? [{ transform: 'none' }, { transform: 'translateY(-74px) rotate(190deg)', easing: 'ease-in' }, { transform: 'translateY(8px) rotate(360deg)' }, { transform: 'rotate(360deg)' }] : [{ transform: 'none' }, { transform: `translateY(-32px) rotate(${n % 2 ? 14 : -14}deg)`, easing: 'ease-in' }, { transform: 'translateY(9px) rotate(-5deg)' }, { transform: 'none' }], { duration: meta ? 1150 : 780, easing: 'cubic-bezier(.2,.8,.4,1)' });
    if (n === Math.round(vM() / 2) || meta) { const p = pone('pez', '<img src="img/c-pez.webp" alt="">'), yn = y(n); anima(p, [{ transform: `translate(${W * .86}px,${yn + 50}px) rotate(62deg)` }, { transform: `translate(${W * .5}px,${yn - 78}px) rotate(0deg)`, easing: 'ease-in' }, { transform: `translate(${W * .1}px,${yn + 60}px) rotate(-66deg)` }], { duration: 1250, delay: 200, easing: 'cubic-bezier(.2,.7,.5,1)' }); }
    if (meta) { aviso('Agua del día completa'); setTimeout(fiesta, 350); }
  };
}
const mis = g => g.misiones.map(m => `<div class="pila" style="gap:6px"><div class="fila entre"><span>${m.n}</span><b style="flex:none">${m.ok ? 'Lista' : `${N(Math.min(m.v, m.m))}/${N(m.m)}${m.u ? ' ' + m.u : ''}`}</b></div>${barra(m.v, m.m, 'mi' + m.id)}</div>`).join('');

const slotAhora = () => { const h = new Date().getHours(); return h < 12 ? 'desayuno' : h < 18 ? 'comida' : 'cena'; };
let tCo = 0, tRa = 0; // tCo evita que un doble toque anote dos veces o anote y quite
const espera = () => Date.now() - tCo < 700 || (tCo = Date.now(), false);
function comer(ref, m) {
  const pl = ref.includes('|'), f = fRef(ref), o = dame(ref) || m; if (f > hoy) return aviso('Ese día todavía no llega.'); if (pl && hecha(o, f)) return aviso('Ese plato ya está anotado');
  const x = { pn: m.n }; if (pl) { o.u = uid6(); guarda(); Object.assign(x, { pu: o.u, pm: f + o.n + o.slot }); }
  registra(comoEntradas(completa(core, { ...m }), m.slot, x), f); if (f === F && !AB.includes(m.slot)) AB = AB.concat(m.slot); return true;
}
// quita un plato completo de lo que comiste; si era del plan, vuelve a quedar pendiente
function quitaPlato(f, pl) {
  const l = (dia(f).e || []).filter(e => e.pl === pl); if (!l.length) return; clearTimeout(tRa);
  days[f].e = days[f].e.filter(e => e.pl !== pl); guarda(f); mantiene(); aviso(`Quité ${nomG(l[0]) || 'el plato'}`, () => { days[f] = dia(f); days[f].e = (days[f].e || []).concat(l); guarda(f); pinta(); });
}
function registra(l, f = F) {
  const antes = juego(core, days, hoy), d = days[f] = days[f] || {}; d.e = (d.e || []).concat(l.map(x => ({ i: uid6(), ...x }))); if (d.full === 0) delete d.full; guarda(f); if (f === F) caen = l.map(deE); const ids = new Set(d.e.slice(-l.length).map(e => e.i)); celebra(antes, () => { days[f].e = days[f].e.filter(e => !ids.has(e.i)); guarda(f); pinta(); });
}
function celebra(a, deshace) {
  const b = juego(core, days, hoy); estrena(a.cu);
  if (b.racha.n > a.racha.n) { aviso('Guardado', deshace && (() => { clearTimeout(tRa); deshace(); })); clearTimeout(tRa); return tRa = setTimeout(() => hoja.open || TO ? aviso(`Racha de ${nd(b.racha.n)}`) : abreRacha({ sube: 1, crece: b.etapa > a.etapa }), quieto ? 300 : 1900); }
  aviso(b.niv > a.niv ? `Subiste al nivel ${b.niv}` : 'Guardado', deshace);
}
const comoEntradas = (m, s, extra = {}) => { const pl = uid6(); return m.items.map(x => { const f = buscaId(core, x.id); return f && { s, id: f.id, n: f.n, g: x.g, ...nutr(f, x.g), pl, ...extra }; }).filter(Boolean); };

/* ---------- registrar: lo del plan, lo de siempre o buscar ---------- */
let B = { modo: 'reg', slot: 'comida', q: '', cats: [], sel: {} };
function abreBusca(o) { B = { modo: 'reg', q: '', cats: [], sel: {}, slot: slotAhora(), ...o }; tituloH = ''; pintaBusca(); }
const TITB = { reg: '¿Qué comiste?', evita: 'No me gusta' };
const consejo = (k, t) => (core.tips || {})[k] ? '' : `<div class="tipn" data-k="tip${k}"><span>${semilla(0, '', { gesto: 'guino', vb: CARITA, ropa: { ojos: (core.ropa || {}).ojos } })}</span><p class="crece">${t}</p><button class="x r" data-a="tipOk" data-v="${k}" aria-label="Entendido, quitar">${ic('cerrar')}</button></div>`;
function pintaBusca() {
  const reg = B.modo === 'reg';
  abre(reg && F !== hoy ? `¿Qué comiste? ${nomDia(F)}` : TITB[B.modo], `<div class="pila">${reg ? seg('bSlot', Object.entries(SLOTS), B.slot) : ''}<div class="bus"><input id="bq" data-i="bq" type="search" placeholder="Busca: pasta, salmón, manzana…" value="${esc(B.q)}" aria-label="Buscar alimento" autocomplete="off">${reg ? `${sample ? `<button data-a="foto" aria-label="Registrar con una foto del plato">${ic('foto')}</button>` : ''}` : ''}</div><div id="bcats">${catsB()}</div></div><div id="blista">${listaB()}</div>`, `<div id="bpie" class="pila crece" style="gap:8px">${pieB()}</div>`);
}
// la porción con la que empieza cada alimento: la última que usaste o una común
const PORCION = { ave: 120, res: 120, mar: 120, hue: 100, lac: 100, leg: 100, soy: 100, cer: 150, pan: 60, ver: 100, fru: 150, gra: 15, cas: 250, mun: 250, rap: 200, mrc: 40, mex: 200, pos: 80, bot: 40, beb: 250, ext: 20 };
const ultima = id => { for (let i = 0; i < 45; i++) { const e = (dia(mas(hoy, -i)).e || []).findLast(x => x.id === id && x.g > 0); if (e) return Math.round(e.g); } return 0; };
// lo que se come normalmente de una vez, cuando la porción de su grupo no le queda
const PORG = Object.fromEntries('huevo-de-codorniz 45|papas-a-la-francesa 120|flan 130|helado-de-vainilla 100|gelatina-de-agua 130|jitomate-cherry 136|cereza 120|ciruela-pasa 40|alitas-de-pollo-al-horno 120|nuggets-de-pollo 108|maracuya 70|chabacano 105|lichi 100|tejocote 100|higo 100|lima 140|durazno-en-almibar 120|pan-tostado 30|cebollita-de-cambray 60|chile-chipotle-adobado 15|jalapenos-en-vinagre 30|pepinillos 40|cilantro 5|perejil 5|epazote 3|jengibre 5|tamarindo 30|guacamole 60|avellana 30|coco-rallado 10|leche-de-coco 60|leche-evaporada 60|leche-entera-en-polvo 24|harina-de-maiz 30|harina-de-trigo 30|mole-en-pasta 30|caldo-de-pollo-en-polvo 5|pure-de-tomate 60|salsa-picante-embotellada 5|sal 1|piloncillo 20|machaca-de-res 40|salami 30|queso-cotija 20|queso-de-cabra 30|queso-amarillo 40|queso-chihuahua 40|queso-mozzarella 40|papas-fritas-de-bolsa 45|totopos 30|palomitas-con-mantequilla 30|cacahuates-japoneses 30|galletas-marias 30|galletas-de-avena 36|ate-de-fruta 30|hot-cakes 80|gelatina-de-agua 125|yogur-para-beber 220|queso-crema 30|queso-oaxaca 40|queso-manchego 40|queso-parmesano 10|queso-fresco 40|queso-panela 60|crema-acida 30'.split('|').map(x => x.split(' ')));
const porcion = f => ultima(f.id) || f.po || +PORG[f.id] || (/^aguacate$/.test(f.id) ? 60 : /hummus|aceituna/.test(f.id) ? 30 : 0) || (f.u ? f.u * (/huevo-entero|tortilla|galletas/.test(f.id) ? 2 : 1) : /^leche|kefir/.test(f.id) ? 250 : PORCION[f.c] || 100), salto = f => f.u || (f.id === 'sal' ? 1 : f.k > 480 || PORG[f.id] <= 30 ? 5 : f.c === 'beb' || /^leche/.test(f.id) ? 50 : 25);
const comoCuanto = (f, g) => f.u && Math.abs(g / f.u - Math.round(g / f.u)) < .02 && g >= f.u * .99 ? piezas(f, g) : `${N(g)} g`;
const libreB = () => !B.q.trim() && !B.cats.length;
const catsB = () => B.modo === 'reg' && !B.cats.length ? '' : `<div class="chips una">${B.modo === 'reg' ? `<button class="chip" data-a="bCat" data-v="">${ic('izq')}Volver</button>` : chip('bCat', '', 'Todos', !B.cats.length)}${Object.entries(CATS).map(([c, n]) => chip('bCat', c, n, B.cats.includes(c))).join('')}${core.propios.length ? chip('bCat', 'pro', 'Míos', B.cats.includes('pro')) : ''}</div>`;
// texto donde se busca: sin acentos ni apóstrofos, junto y separado (7up, cheez it, mcdonalds)
const TXB = new Map(), llano = t => sinAcento(String(t)).replace(/['’]/g, ''), txb = f => { const k = f.id + f.n; let x = TXB.get(k); if (!x) { const n = llano(f.n); TXB.set(k, x = { n, p: ' ' + n.replace(/[^a-z0-9ñ%]+/g, ' ') + ' ', t: n + ' ' + n.replace(/[-&!.]/g, '') + ' ' + n.replace(/-/g, ' ') + ' ' + llano(SINON[f.id] || '') }); } return x; };
const casiIgual = (a, b) => { if (Math.abs(a.length - b.length) > 2 && !b.startsWith(a.slice(0, 4))) return false; b = b.slice(0, a.length + 1); const M = a.length > 7 ? 2 : 1; let F = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const N = [i]; for (let j = 1; j <= b.length; j++) N[j] = Math.min(F[j] + 1, N[j - 1] + 1, F[j - 1] + (a[i - 1] !== b[j - 1])); F = N; } return Math.min(F[b.length], F[b.length - 1] ?? 9) <= M; };
// los de siempre salen antes que sus parecidos
const DIARIOS = new Set('huevo-entero leche-entera leche-semidescremada leche-deslactosada-light pechuga-de-pollo-cocida bistec-de-res-cocido molida-de-res-90-10-cocida arroz-blanco-cocido pasta-cocida pan-integral pan-blanco tortilla-de-maiz queso-panela queso-fresco queso-manchego yogur-griego-natural yogur-natural platano manzana cafe-negro agua-natural papa-cocida papas-a-la-francesa atun-en-agua-drenado salmon-cocido aceite-de-oliva crema-de-cacahuate avena-en-hojuelas jamon-de-pavo pizza-de-queso helado-de-vainilla chocolate-con-leche refresco-de-cola cerveza jugo-de-naranja frijol-negro-cocido galletas-marias espagueti-con-salsa-de-tomate ensalada-mixta-con-vinagreta'.split(' '));
let YAC = null; const yaComi = () => { if (!YAC || Date.now() - YAC.t > 15000) YAC = { t: Date.now(), s: new Set(Array.from({ length: 45 }, (_, i) => (dia(mas(hoy, -i)).e || []).map(e => e.id)).flat()) }; return YAC.s; };
function hallados(q, cats) {
  const Q = llano(q).trim().replace(/yog?h?urt?h?\b/g, 'yogur').replace(/\be?spag[hu]*et+i/g, 'espagueti'), p = Q.split(/\s+/).filter(Boolean), G = todos(core).filter(f => !cats.length || cats.includes(f.c) || (cats.includes('pro') && /^mio-/.test(f.id)));
  let l = G.filter(f => p.every(x => txb(f).t.includes(x))); if (!l.length && p.length) l = G.filter(f => { const w = txb(f).t.split(/[^a-z0-9ñ]+/); return p.every(x => x.length < 4 ? w.some(z => z.startsWith(x)) : w.some(z => casiIgual(x, z))); }); // con una letra de más, de menos o cambiada
  if (!p.length) return cats.length ? l.sort((a, b) => !!a.img - !!b.img || (a.img ? a.n.localeCompare(b.n) : 0)) : l;
  const ya = yaComi(), P = new Map(l.map(f => { const x = txb(f); return [f, (x.n === Q ? -5 : 0) + (ya.has(f.id) ? -1.5 : 0) + (DIARIOS.has(f.id) && (x.n.startsWith(Q) || p.every(w => x.p.includes(' ' + w + ' '))) ? -1.6 : 0) + (p.every(w => x.p.includes(' ' + w)) ? 0 : 3) + (x.n.startsWith(Q) ? 0 : 1) + (f.img && !DIARIOS.has(f.id) ? 1.5 : 0) + (HECHOS[f.c] ? .4 : 0) + (f.t.includes('w') ? 1.5 : 0) + (f.c === 'mrc' && !x.n.startsWith(p[0]) ? 1 : 0)]; }));
  return l.sort((a, b) => P.get(a) - P.get(b) || a.n.localeCompare(b.n));
}
// puntos donde una palabra larga puede partirse con guion si no cabe en su cuadro
const guion = t => t.replace(/[a-zñáéíóúü]{10,}/gi, p => p.replace(/([aeiouáéíóúü](?:(?!(?:[bcdfgpt][rl]|ch|ll|rr))[b-df-hj-np-tv-zñ])?)([bcdfgpt][rl]|ch|ll|rr|[b-df-hj-np-tv-zñ])(?=[aeiouáéíóúü])/gi, (m, a, b, i) => { const k = i + a.length; return k > 2 && p.length - k > 2 && !/^caca$/i.test(p.slice(0, k)) ? a + '\u00AD' + b : m; }));
const loseta = f => { const on = f.id in B.sel; return `<button data-a="bSel" data-v="${esc(f.id)}" aria-pressed="${on}">${DIB.comida(f)}<span>${guion(esc(corto(f)))}</span><small>${comoCuanto(f, on ? B.sel[f.id] : porcion(f))}</small></button>`; };
// lo que más comes; si apenas empiezas, lo más común
function frecuentes(n) {
  const l = cuenta(core, days, Array.from({ length: 30 }, (_, i) => mas(hoy, -i))).filter(x => x.id && buscaId(core, x.id)).sort((a, b) => (b.sl[B.slot] || 0) - (a.sl[B.slot] || 0) || b.dias - a.dias).map(x => x.id);
  return [...new Set([...l, ...core.casa, ...BASICOS])].map(i => buscaId(core, i)).filter(f => f && !alergia(core, f) && f.k < 800).slice(0, n);
}
function otraVez() { // la última vez que registraste esta misma comida
  for (let i = 1; i < 15; i++) { const f = mas(F, -i), l = (dia(f).e || []).filter(e => e.s === B.slot && !e.est); if (l.length) return { f, l }; } return null;
}
const filaReg = (img, t, s, b) => `<div class="regf">${img}<div class="crece"><b>${t}</b><small>${s}</small></div>${b}</div>`;
function inicioB() {
  const pd = planDe(F), i = pd && F <= hoy ? pd.comidas.findIndex(m => m.slot === B.slot && !hecha(m, F)) : -1, m = i >= 0 ? pd.comidas[i] : null, o = otraVez(), de = o && nomDia(o.f).toLowerCase();
  return `<div class="pila g" style="gap:18px">${consejo('reg', 'Toca lo que comiste. Yo pongo la porción y tú la ajustas con − y +.')}
  ${m ? `<section class="pila" data-k="rp"><h3>De tu plan</h3>${filaReg(`<span class="mini">${escena(m)}</span>`, esc(m.n), `${N(m.tot.k)} kcal`, btn('regPlan', 'Lo comí', 'b m', `data-v="${F}|${i}"`))}</section>` : ''}
  ${o ? `<section class="pila" data-k="ro"><h3>Otra vez</h3>${filaReg(`<span class="juntos">${o.l.slice(0, 3).map(e => DIB.comida(deE(e))).join('')}</span>`, esc(o.l.map(e => e.id && buscaId(core, e.id) ? corto(buscaId(core, e.id)) : e.n).join(', ')), `${de[0].toUpperCase() + de.slice(1)}, ${N(suma(o.l).k)} kcal`, btn('repite', 'Repetir', 'b m', `data-v="${o.f}"`))}</section>` : ''}
  <section class="pila" data-k="rf"><h3>${V30() ? 'Lo que más comes' : 'Lo más común'}</h3><div class="rej">${frecuentes(8).map(loseta).join('')}</div></section>
  <section class="pila" data-k="rc"><h3>Buscar por tipo</h3><div class="tipos">${TIPOB.map(([c, id]) => `<button data-a="bCat" data-v="${c}">${DIB.comida(buscaId(null, id))}<span>${CATS[c]}</span></button>`).join('')}</div></section>
  <section class="pila" data-k="re"><h3>¿No sabes cuánto fue?</h3><div class="acc tam">${[[400, 'Ligera'], [650, 'Normal'], [950, 'Grande']].map(([k, s]) => btn('vTam', `<b>${s}</b><small>unas ${k} kcal</small>`, '', `data-v="${k}"`)).join('')}</div>${btn('propio', 'Agregar un alimento que no está', 'x', 'style="justify-self:start"')}</section></div>`;
}
const V30 = () => Array.from({ length: 30 }, (_, i) => dia(mas(hoy, -i)).e || []).flat().length > 3, TIPOB = [['ave', 'pechuga-de-pollo-cocida'], ['res', 'bistec-de-res-cocido'], ['mar', 'salmon-cocido'], ['hue', 'huevo-entero'], ['cas', 'ensalada-cesar-con-pollo'], ['mun', 'lasana-de-carne'], ['rap', 'hamburguesa-sencilla'], ['mex', 'enchiladas-verdes-con-pollo'], ['pos', 'dona-glaseada'], ['bot', 'palomitas-con-mantequilla'], ['mrc', 'coca-cola'], ['ver', 'brocoli-cocido'], ['fru', 'fresa'], ['cer', 'arroz-blanco-cocido'], ['pan', 'pan-integral'], ['leg', 'garbanzo-cocido'], ['lac', 'queso-panela'], ['soy', 'tofu-firme'], ['gra', 'aguacate'], ['beb', 'jugo-de-naranja'], ['ext', 'catsup']];
function listaB() {
  if (B.modo === 'reg' && libreB()) return inicioB();
  // al escribir se busca en todos los grupos; primero salen los del grupo abierto
  const en = hallados(B.q, B.cats), l = B.q.trim() && B.cats.length ? en.concat(hallados(B.q, []).filter(f => !en.includes(f))) : en, kl = B.q + '|' + B.cats; if (B.kl !== kl) { B.kl = kl; B.lim = 80; } const v = l.slice(0, B.lim), al = new Map(v.map(f => [f.id, alergia(core, f)])); v.sort((a, b) => !!al.get(a.id) - !!al.get(b.id));
  return `<ul class="lista">${v.map(f => { const on = f.id in B.sel, a = al.get(f.id); return `<li class="fila"><button class="crece fila ${a ? 'blo' : ''}" data-a="bSel" data-v="${esc(f.id)}" aria-pressed="${on}" style="text-align:start;min-height:56px"><span class="dib">${DIB.comida(f, 1)}</span><span class="crece"><b style="font-weight:600">${esc(f.n)}</b><small class="bl">${a ? esc(porque(a)) : `${N(f.k * porcion(f) / 100)} kcal en ${comoCuanto(f, porcion(f))}`}</small></span>${a ? '' : `<span class="masc2">${ic(on ? 'ok' : 'mas')}</span>`}</button><button class="x" data-a="ficha" data-v="${esc(f.id)}" aria-label="Más sobre ${esc(f.n)}: bloquear por alergia">${ic(a ? 'escudo' : 'mas3')}</button></li>`; }).join('')}${l.length > B.lim ? `<li>${btn('bLim', `Ver ${Math.min(80, l.length - B.lim)} más de ${l.length}`, 'b o t')}</li>` : ''}${l.length < 6 ? `<li class="pila">${l.length ? '' : `<p>No está en la lista.</p>`}${btn('propio', 'Agregar un alimento nuevo', 'b o')}</li>` : ''}</ul>`;
}
function pieB() {
  const ids = Object.keys(B.sel); if (B.modo === 'evita') return btn('bOk', `Guardar ${ids.length || ''}`, 'b t');
  const fs = ids.map(i => buscaId(core, i)).filter(Boolean), k = fs.reduce((s, f) => s + f.k * B.sel[f.id] / 100, 0);
  return `${fs.length ? `<div class="bande">${fs.slice().reverse().map(f => { const g = B.sel[f.id]; return `<div class="fila" data-k="t-${esc(f.id)}"><span class="dib">${DIB.comida(f)}</span><span class="crece"><b class="una-linea">${esc(corto(f))}</b><small id="bk-${esc(f.id)}">${detB(f, g)}</small></span><button class="x r" data-a="bMenos" data-v="${esc(f.id)}" aria-label="Menos ${esc(corto(f))}">${ic('menos')}</button><span class="gg"><input class="gr" id="g-${esc(f.id)}" data-i="bg" data-v="${esc(f.id)}" type="number" inputmode="decimal" min="1" value="${g}" aria-label="Gramos de ${esc(f.n)}">g</span><button class="x r" data-a="bMas" data-v="${esc(f.id)}" aria-label="Más ${esc(corto(f))}">${ic('mas')}</button></div>`; }).join('')}</div>` : ''}${btn('bOk', fs.length ? `Agregar${fs.length > 1 ? ' ' + fs.length : ''} a ${SLOTS[B.slot].toLowerCase()} · ${N(k)} kcal` : 'Toca lo que comiste', 'b t', fs.length ? '' : 'disabled')}`;
}
const detB = (f, g) => `${f.u ? comoCuanto(f, g) + ', ' : ''}${N(f.k * g / 100)} kcal${f.t.includes('w') ? '. Pésalo antes de cocinar' : ''}`;
const refB = () => { const c = $('#bcats .chips'), x = c ? c.scrollLeft : 0; pon($('#blista'), listaB()); pon($('#bcats'), catsB()); pon($('#bpie'), pieB()); const d = $('#bcats .chips'); if (d) d.scrollLeft = x; };

/* ---------- Cocina, en tres pasos ---------- */
let K = { q: '', cats: [], prep: [], slot: slotAhora(), platos: [], falta: [], ia: false, mas: 24, paso: 1 };
const PASOSK = [[1, 'Ingredientes'], [2, 'Cómo'], [3, 'Platos']];
// recetario: todas las recetas, con lo que te falta de cada una
let RB = { q: '', s: '', z: '', solo: false, m: null, lim: 40 };
// lista mezclada: van saliendo de todas las cocinas, no una detrás de otra
const mezcla = l => { const T = {}, n = {}, o = Object.keys(COCINAS); l.forEach(x => { T[x.r.coc] = (T[x.r.coc] || 0) + 1; }); return l.map(x => { const i = n[x.r.coc] = (n[x.r.coc] || 0) + 1; return [(i - 1) / Math.sqrt(T[x.r.coc]) + o.indexOf(x.r.coc) / 1e4, x]; }).sort((a, b) => a[0] - b[0]).map(x => x[1]); };
const listaR = () => { const q = sinAcento(RB.q.trim()), L = { desayuno: 'd', comida: 'c', cena: 'n', colacion: 's' }, l0 = recetario(core).filter(x => (!RB.z || x.r.coc === RB.z) && (!RB.s || x.r.s.includes(L[RB.s])) && (!RB.solo || !x.falta.length) && (!q || q.split(/\s+/).every(w => sinAcento(x.n + ' ' + COCINAS[x.r.coc] + ' ' + x.q.filter(Boolean).map(y => y.f.n).join(' ')).includes(w)))); if (core.casa.length) l0.sort((a, b) => a.falta.length - b.falta.length); const l = mezcla(l0); return `<p class="s">${l.length} ${l.length === 1 ? 'receta' : 'recetas'}</p>${l.length ? `<ul class="lista">${l.slice(0, RB.lim).map(x => `<li><button class="fila" data-a="rAbre" data-v="${esc(x.r.n)}" style="width:100%;text-align:start"><span class="dib" style="width:64px;height:64px">${DIB.receta(x)}</span><span class="crece"><b style="font-weight:600">${esc(x.n)}</b><br><small>${COCCION[x.r.met]} · ${x.r.min} min${core.casa.length ? x.falta.length ? `<br>Te falta: ${esc(x.falta.slice(0, 3).map(f => corto(f).toLowerCase()).join(', '))}${x.falta.length > 3 ? ` y ${x.falta.length - 3} más` : ''}` : '<br><b>Tienes todo</b>' : ''}</small></span></button></li>`).join('')}</ul>${l.length > RB.lim ? btn('rLim', `Ver ${Math.min(40, l.length - RB.lim)} más`, 'b o') : ''}` : `<p>${RB.solo ? 'Con lo que marcaste todavía no sale completa ninguna de estas. Quita el filtro para ver qué te falta.' : 'No encontré una receta así. Prueba con un ingrediente.'}</p>`}`; };
const pasosK = () => `<div class="pask">${PASOSK.map(([n, t]) => `<button data-a="kPaso" data-v="${n}" aria-current="${K.paso === n ? 'step' : 'false'}" ${n > 1 && !core.casa.length || (n === 3 && !K.platos.length && !K.ia) ? 'disabled' : ''}><i>${n < K.paso ? ic('ok') : n}</i>${t}</button>`).join('')}</div>`;
function vCocina() {
  if (K.paso === 3 && !K.platos.length && !K.ia) K.paso = 2;
  if (K.paso === 5) return `<section class="hero"><h1>Recetario</h1><p style="margin-top:6px">Toca una y te la doy con tus gramos.</p></section><div class="cont">${btn('kPaso', ic('izq') + 'Volver a cocinar', 'b o', 'data-v="1" style="justify-self:start"')}<div class="bus" data-k="rbk"><input id="rq" data-i="rq" type="search" placeholder="Busca un plato o ingrediente" value="${esc(RB.q)}" aria-label="Buscar receta" autocomplete="off"></div><div class="chips una" data-k="rbc">${core.casa.length ? chip('rSolo', '1', 'Puedo hacerla', RB.solo) : ''}${chip('rSlot', '', 'Todas', !RB.s)}${Object.entries(SLOTS).map(([k, t]) => chip('rSlot', k, t, RB.s === k)).join('')}</div><div class="chips una" data-k="rbz">${chip('rCoc', '', 'Todas las cocinas', !RB.z)}${Object.entries(COCINAS).map(([k, t]) => chip('rCoc', k, t, RB.z === k)).join('')}</div><section class="tarj pila" id="rlista" data-k="rbl" style="min-height:60vh;align-content:start">${listaR()}</section></div>`;
  if (K.paso === 4) return `<section class="hero"><h1>Mis recetas</h1><p style="margin-top:6px">Los platos que guardaste para repetir.</p></section><div class="cont">${btn('kPaso', ic('izq') + 'Volver a cocinar', 'b o', 'data-v="1" style="justify-self:start"')}${core.recetas.length ? `<div class="dos pila" style="gap:16px">${core.recetas.map((m, i) => tarjeta(m.tot ? m : completa(core, m), `r${i}`)).join('')}</div>` : '<section class="tarj"><h3>Todavía no guardas ninguna</h3><p>Abre un plato que te guste y toca Guardar. Aparecerá aquí.</p></section>'}</div>`;
  const n = core.casa.length, tit = { 1: ['¿Qué tienes en casa?', 'Toca lo que haya. Armo platos solo con eso.'], 2: ['¿Cómo lo quieres?', `Con tus ${n} ${n === 1 ? 'ingrediente' : 'ingredientes'}.`], 3: [`Ideas para tu ${SLOTS[K.slot].toLowerCase()}`, 'Con sus gramos exactos. Toca uno para cocinarlo.'] }[K.paso];
  return `<section class="hero"><h1>${tit[0]}</h1><p style="margin:6px 0 12px">${tit[1]}</p>${pasosK()}</section><div class="cont">${K.paso === 1 ? `${consejo('coc', 'Marca lo que hay en tu refri. Se queda guardado, así que solo lo haces una vez.')}
  <button class="tarj fila" data-a="kPaso" data-v="5" data-k="krb" style="width:100%;text-align:start"><img class="i" src="img/p-pastacrema.webp" alt="" style="width:76px;flex:none"><span class="crece"><b style="font-size:18px">Recetario</b><br><small>${RECETAS.length} recetas de todo el mundo, con tus gramos</small></span></button>
  <div class="bus" data-k="bk"><input id="kq" data-i="kq" type="search" placeholder="Busca entre ${todos(core).filter(f => !HECHOS[f.c] && !f.t.includes('w')).length} ingredientes" value="${esc(K.q)}" aria-label="Buscar ingrediente" autocomplete="off"></div>
  <section class="pila" data-k="k1"><div class="chips una" id="kcats">${catsK()}</div><div id="kpie">${pieK()}</div><div class="rej" id="knube">${nubeK()}</div></section>
  <div class="fila wrap" data-k="kx">${btn('kPaso', ic('guarda') + `Mis recetas${core.recetas.length ? ` (${core.recetas.length})` : ''}`, 'b o', 'data-v="4"')}${btn('alergias', ic('escudo') + (alerTxt() ? 'Mis alergias' : 'Bloquear por alergia'), 'b o')}</div>
  <div class="fijo pila" data-k="kf">${btn(TO ? 'kArma' : 'kSig', textoArma(), 'b t', n ? 'id="karma"' : 'id="karma" disabled')}</div>`
  : K.paso === 2 ? `<section class="tarj pila g" data-k="k2"><div class="pila"><h3>¿Para qué comida?</h3>${seg('kSlot', Object.entries(SLOTS), K.slot)}</div><div class="pila"><h3>¿Cómo lo preparas?</h3><p class="s">Puedes marcar varias, o ninguna y yo elijo.</p><div class="chips">${Object.entries(COCCION).map(([s, t]) => chip('kPrep', s, t, K.prep.includes(s))).join('')}</div></div></section>
  <div class="pila" data-k="k2b" style="gap:8px">${btn('kArma', 'Ver mis platos', 'b t', 'id="kver"')}${sample ? btn('kIA', 'Pedir una receta a Numi', 'b o t', K.ia ? 'disabled' : '') : ''}</div>`
  : `${K.ia ? `<section class="tarj fila" id="platos"><span style="width:120px;flex:none">${OLLA}</span><div><h3>Estoy pensando tu receta</h3><p class="s">Solo con lo que marcaste. Tarda unos segundos.</p></div></section>` : ''}<section class="pila" ${K.ia ? '' : 'id="platos"'} data-k="k3">${K.falta.length ? `<p class="s">Con lo que marcaste falta ${esc(K.falta.join(' y '))} para que quede completo.</p>` : ''}<div class="dos pila" style="gap:16px">${K.platos.map((m, i) => tarjeta(m, `k${i}`)).join('')}</div></section>
  ${casiK()}
  <div class="fila" data-k="k3b">${btn('kPaso', 'Cambiar', 'b o crece', 'data-v="2"')}${btn('kArma', 'Otras ideas', 'b crece')}</div>`}</div>`;
}
const textoArma = () => core.casa.length ? `${TO ? 'Armar platos' : 'Siguiente'} con ${core.casa.length} ${core.casa.length === 1 ? 'ingrediente' : 'ingredientes'}` : 'Elige tus ingredientes';
const catsK = () => chip('kCat', '', 'Todos', !K.cats.length) + Object.entries(CATS).filter(([c]) => !HECHOS[c]).map(([c, n]) => chip('kCat', c, n, K.cats.includes(c))).join('');
const BASICOS = ['huevo-entero', 'pechuga-de-pollo-cocida', 'arroz-blanco-cocido', 'pan-integral', 'jitomate', 'pasta-cocida', 'papa-cocida', 'atun-en-agua-drenado', 'platano', 'manzana', 'avena-en-hojuelas', 'yogur-griego-natural', 'cebolla', 'zanahoria', 'brocoli-cocido', 'lechuga', 'aguacate', 'leche-entera', 'tortilla-de-maiz', 'frijol-negro-cocido', 'lenteja-cocida', 'queso-panela', 'aceite-de-oliva', 'salmon-cocido'];
const nubeK = () => { const l = hallados(K.q, K.cats).filter(f => !HECHOS[f.c] && !f.t.includes('w') && permitido(core, f)); if (!K.q && !K.cats.length) l.sort((a, b) => (BASICOS.indexOf(a.id) + 1 || 99) - (BASICOS.indexOf(b.id) + 1 || 99)); return l.slice(0, K.mas).map(f => `<button data-a="kSel" data-v="${esc(f.id)}" aria-pressed="${core.casa.includes(f.id)}">${DIB.comida(f)}<span>${guion(esc(f.n.replace(/ (cocid[oa]s?|drenado|hidratada)\b/g, '')))}</span></button>`).join('') + (l.length > K.mas ? `<button data-a="kMas" style="grid-column:1/-1;padding:14px;color:var(--jt);font-size:15px">Ver ${Math.min(36, l.length - K.mas)} más de ${l.length}</button>` : l.length ? '' : '<p style="grid-column:1/-1">No encontré ese ingrediente.</p>'); };
const pieK = () => core.casa.length ? `<div class="fila"><div class="band-ch crece" style="margin-right:0">${core.casa.map(i => buscaId(core, i)).filter(Boolean).map(f => `<button data-a="kSel" data-v="${esc(f.id)}" aria-label="Quitar ${esc(f.n)}">${DIB.comida(f)}</button>`).join('')}</div>${btn('kLimpia', 'Vaciar', 'x')}</div>` : '';
const refK = () => { pon($('#knube'), nubeK()); pon($('#kcats'), catsK()); pon($('#kpie'), pieK()); const b = $('#karma'), q = $('.pask'); if (b) { b.textContent = textoArma(); b.disabled = !core.casa.length; } if (q) q.outerHTML = pasosK(); };
const fichas = (l, sinG) => `<ul class="fichas">${l.map(x => { const f = buscaId(core, x.id); return f ? `<li>${DIB.comida(f)}${sinG ? '' : `<b>${N(x.g)} g</b>`}<span>${guion(esc(corto(f)))}${f.u && !sinG ? `<br>${piezas(f, x.g)}` : ''}</span></li>` : ''; }).join('')}</ul>`;
const infoR = m => { const d = deReceta(core, m); return d ? `${COCCION[d.r.met]} · ${d.r.min} min` : COCCION[m.prep] || ''; };
const yaCom = ref => `<div class="yac" data-k="yac">${ic('ok')}<b class="crece">Ya lo comiste</b>${btn('noComi', 'Deshacer', 'b o', `data-v="${ref}"`)}</div>`;
const tarjeta = (m, ref) => `<article class="tarj v" data-k="${ref}"><div class="esc-c"><button class="esc" data-a="verPlato" data-v="${ref}" aria-label="Ver ${esc(m.n)}">${escena(m)}</button>${(ref[0] === 'k' || ref.includes('|')) && !anotado(ref, m).length ? btn('cambia', ic('cambia') + 'Cambiar', 'flota', `data-v="${ref}" aria-label="Cambiar por otro plato"`) : ''}</div><div class="d"><div><h3>${esc(m.n)}</h3>${infoR(m) ? `<small>${infoR(m)}</small>` : ''}</div>${avisoAl(conAlergia(m))}${anotado(ref, m).length ? yaCom(ref) : noTengo(m, ref)}<div>${lin(m)}</div><div class="fila">${btn('verPlato', 'Ver receta', 'b o crece', `data-v="${ref}"`)}${anotado(ref, m).length || fRef(ref) > hoy ? '' : btn('comi', 'Lo comí', 'b m crece', `data-v="${ref}"`)}</div></div></article>`;
/* ---------- cambiar platos e ingredientes con lo que hay en casa ---------- */
const tengo = id => core.casa.includes(id);
const meFalta = m => core.casa.length ? m.items.filter(x => !tengo(x.id)).map(x => buscaId(core, x.id)).filter(Boolean) : [];
const fuenteDe = () => (core.plan && core.plan.fuente) || (core.casa.length ? 'casa' : 'libre');
const firma = m => m.items.map(x => x.id).sort().join();
const noTengo = (m, ref) => { const l = meFalta(m); return l.length ? `<div class="alerta sua fal"><div class="crece"><b>No tienes:</b> ${esc(l.map(f => corto(f).toLowerCase()).join(', '))}</div>${btn('soloCasa', 'Usar lo que tengo', 'b o', `data-v="${ref}"`)}</div>` : ''; };
// una compra que abre más recetas
const casiK = () => { const l = core.casa.length && !K.ia ? casi(core, K.slot) : []; return l.length ? `<section class="tarj" data-k="casi"><h3>Con una cosa más, haces esto</h3><ul class="lista">${l.map(({ id, l }) => { const f = buscaId(core, id); return `<li><div class="fila">${dib(f)}<div class="crece"><b>${esc(f.n.replace(/ (cocid[oa]s?|drenado|hidratada)\b/g, ''))}</b><br><small>${esc(l.slice(0, 2).join(', '))}${l.length > 2 ? ` y ${l.length - 2} más` : ''}</small></div>${btn('kSuma', 'Ya lo tengo', 'b o', `data-v="${esc(id)}" style="flex:none"`)}</div></li>`; }).join('')}</ul></section>` : ''; };
function ideas(n = 4, fuera = []) {
  const pool = despensa(core, core.casa), rng = azar(Date.now() % 1e9), us = {}, vis = new Set(fuera), T = objetivo(K.slot), out = []; let falta = [], genericos = 0; K.platos.forEach(m => { if (m.rc) us['r:' + m.rc] = 1; });
  for (let i = 0; i < 40 && out.length < n; i++) { const m = armar(core, K.slot, T, { pool, rng, usados: us, repite: .12, solo: true, prep: K.prep.length ? K.prep[(out.length + fuera.length) % K.prep.length] : '' }); if (!m) break; if (!m.rc && i < 14 && genericos++ >= 1) continue; const k = m.rc || firma(m); if (vis.has(k)) continue; vis.add(k); falta = m.falta; out.push(m); }
  return { out, falta };
}
function otroPlato(ref) {
  if (ref[0] === 'k') return ideas(1, K.platos.map(m => m.rc || firma(m))).out[0];
  const [f, i] = ref.split('|'), d = core.plan.dias.find(x => x.f === f), v = d.comidas[+i], r = (REPARTO[core.perfil.comidas] || REPARTO[4])[+i] || [v.slot, .25], us = {}, fu = fuenteDe(), vis = new Set(d.comidas.map(firma)); v.items.forEach(x => us[x.id] = 2); core.plan.dias.forEach(z => z.comidas.forEach(m => { if (m.rc) us['r:' + m.rc] = z === d ? 3 : 1; })); d.comidas.forEach(m => m.items.forEach(x => us[x.id] = (us[x.id] || 0) + 1));
  const o = { pool: despensa(core, fu === 'casa' ? core.casa : undefined), rng: azar(Date.now() % 1e9), usados: us, repite: .3, solo: fu === 'casa', mixto: fu === 'mixto', lam: fu === 'casa' ? 0 : .06, casa: fu === 'libre' ? [] : core.casa, peso: 12 }, T = parte(meta(core, f, dia(f)), r[1]);
  for (let j = 0; j < 30; j++) { const m = armar(core, v.slot, T, o); if (!m) return; if (!vis.has(firma(m))) return m; }
}
const pone = (ref, m) => { if (ref[0] === 'k') K.platos[+ref.slice(1)] = m; else if (ref.includes('|')) { const [f, i] = ref.split('|'); core.plan.dias.find(x => x.f === f).comidas[+i] = m; guarda(); } };
const SINOTRO = () => core.casa.length ? 'Con lo que tienes ya no sale otra combinación. Marca más ingredientes en Cocina.' : 'No encontré otra combinación.';
async function cambiaTarjeta(ref, b, m) {
  const v = dame(ref), a = b.closest('article'); if (!m) return aviso(SINOTRO());
  if (a && !quieto) await a.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateX(-104%) rotate(-5deg)', opacity: 0 }], { duration: 190, easing: 'ease-in', fill: 'forwards' }).finished;
  const entra = d => { pinta(); const n = [...document.querySelectorAll('article')].find(x => x.dataset.k === ref); if (n) { n.getAnimations().forEach(x => x.cancel()); if (!quieto) n.animate([{ transform: `translateX(${d}%) rotate(${d / 21}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 360, easing: 'cubic-bezier(.2,.9,.3,1.12)' }); } };
  pone(ref, m); entra(104); aviso('Plato cambiado', () => { pone(ref, v); entra(-104); });
}
const conCasa = m => { const r = sustituye(core, m, Math.random, f => !tengo(f.id), despensa(core, core.casa)).m; return r.items.length > 1 && r.items.some(x => /P|C/.test(x.rol)) ? r : null; };
// opciones para un solo ingrediente: primero las de tu cocina
function opciones(m, i) { const f = buscaId(core, m.items[i].id), rol = m.items[i].rol === 'P' ? 'P' : ROLCAT[f.c], hay = m.items.map(x => x.id), l = despensa(core, P.todo || !core.casa.length ? undefined : core.casa).filter(y => (ROLCAT[y.c] === rol || (rol === 'P' && y.c === 'leg')) && !hay.includes(y.id)), d = y => (y.c === f.c ? 0 : 1) + Math.abs(y.p - f.p) / 40 + Math.abs(y.h - f.h) / 40; return l.sort((a, b) => tengo(b.id) - tengo(a.id) || d(a) - d(b)).slice(0, 14); }
function renueva(m) { m.n = ''; delete m.pasos; m.foto = ''; m.items.forEach(x => x.rol = x.rol || ROLCAT[(buscaId(core, x.id) || {}).c] || ''); completa(core, m); if (P.ref[0] === 'k' || P.ref.includes('|')) pone(P.ref, JSON.parse(JSON.stringify(m))); P.k = null; tituloH = m.n; $('#titulo').textContent = m.n; pintaPlato(); }

let P = null; // plato abierto {m, ref}
const dame = ref => ref[0] === 'e' ? RB.m : ref[0] === 'k' ? K.platos[+ref.slice(1)] : ref[0] === 'r' ? core.recetas[+ref.slice(1)] : ref[0] === 'c' ? recSoc(ref.slice(1)) : (([f, i]) => core.plan.dias.find(d => d.f === f).comidas[+i])(ref.split('|'));
const objetivo = s => { const r = REPARTO[core.perfil.comidas] || REPARTO[4], x = r.find(y => y[0] === s); return parte(meta(core, F, dia(F)), x ? x[1] : .12); };
function abrePlato(ref, desde) { const o = dame(ref); if (!o) return; P = { ref, m: completa(core, JSON.parse(JSON.stringify(o))), k: null, todo: false }; tituloH = ''; pintaPlato(desde); }
// cuánta proteína pone cada ingrediente, para que la suma se pueda revisar
const subIng = (f, g, no) => { const p = f.p * g / 100, q = no ? 'No lo tienes' : f.u ? piezas(f, g) : '', t = p >= .95 ? `${N(p)} g ` : p >= .3 ? 'menos de 1 g ' : ''; return t ? q ? `${q} · ${t}proteína` : `${t}de proteína` : q || CATS[f.c]; };
const pasosDe = m => m.pasos && m.pasos.length ? m.pasos : pasos(core, m, m.prep || 'plancha');
function pintaPlato(desde) {
  const { m, ref } = P, soc = ref[0] === 'c', plan = ref.includes('|') || ref[0] === 'k', g = core.recetas.some(r => r.n === m.n && JSON.stringify(r.items) === JSON.stringify(m.items)), S = pasosDe(m), ya = anotado(ref, m).length > 0, fijo = ya && ref.includes('|');
  const op = (a, i, t, x = '') => `<button data-a="${a}" ${x}><span>${ic(i)}</span>${t}</button>`;
  abre(m.n, `${avisoAl(conAlergia(m), btn('pAler', 'Cambiar', 'b m', 'style="flex:none"'))}${ya ? yaCom(ref) : ''}${fijo ? '' : noTengo(m, ref)}<div id="pmac">${macs(m)}</div><div class="op">${fijo ? '' : op('pAdapta', 'meta', 'A mi meta')}${plan && !fijo ? op('pCambia', 'cambia', 'Otro plato') : ''}${op('pGuarda', 'guarda', g ? 'Guardada' : 'Guardar', g ? 'disabled' : '')}${assets && !soc ? op('pFoto', 'foto', m.foto ? 'Cambiar foto' : 'Mi foto') : ''}${!soc && db ? op('pComparte', 'comparte', 'Compartir') : ''}</div>
  <div class="pila" style="gap:4px"><h3>Ingredientes</h3><p class="s">${fijo ? 'Si comiste otra cantidad, corrígela en Hoy, en Tus comidas.' : 'Toca uno para cambiarlo o quitarlo.'}</p><ul class="lista">${m.items.map((x, i) => { const f = buscaId(core, x.id); if (!f) return ''; const no = core.casa.length && !tengo(f.id), ab = P.k === i, ops = ab ? opciones(m, i) : []; return `<li data-k="i${esc(x.id)}"><div class="fila"><button class="fila crece" data-a="ingAbre" data-v="${i}" ${fijo ? 'disabled' : ''} aria-expanded="${ab}" style="text-align:start;min-height:48px">${dib(f)}<span class="crece"><b style="font-weight:600">${esc(f.n)}</b><br><small id="pz${i}" ${no ? 'style="color:var(--jt)"' : ''}>${subIng(f, x.g, no)}</small></span>${fijo ? '' : `<span class="ci">${ic('cambia')}</span>`}</button><input class="gr" ${fijo ? 'disabled' : ''} id="p${i}" data-i="pg" data-v="${i}" type="number" inputmode="decimal" min="0" value="${x.g}" aria-label="Gramos de ${esc(f.n)}"><span>g</span></div>${ab ? `<div class="ops">${ops.map(y => `<button data-a="ingPon" data-v="${i}|${esc(y.id)}">${DIB.comida(y)}${guion(esc(corto(y)))}${core.casa.length && !tengo(y.id) ? '<small>no lo tienes</small>' : ''}</button>`).join('') || '<p class="s">No tienes otra opción de este tipo.</p>'}${core.casa.length && !P.todo ? '<button data-a="ingTodo" class="ex">Ver más opciones</button>' : ''}${m.items.length > 1 ? `<button data-a="ingQuita" data-v="${i}" class="ex">Quitar</button>` : ''}</div>` : ''}</li>`; }).join('')}</ul></div>
  <div class="pila"><h3>Preparación</h3>${m.pasos && m.pasos.length ? '' : deReceta(core, m) ? `<p class="s">${infoR(m)}. Los gramos ya están ajustados a tu meta.</p>` : `<div class="chips una">${Object.entries(COCCION).map(([s, n]) => chip('pPrep', s, n, (m.prep || 'plancha') === s)).join('')}</div>`}<ol style="padding-inline-start:22px;display:grid;gap:10px">${S.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>`, btn('cocinar', 'Cocinar paso a paso', 'b', 'style="flex:1.5"') + (fijo || fRef(ref) > hoy ? '' : btn('pComi', ya ? 'Comí otro' : 'Lo comí', 'b m')), { img: `<div class="esc">${escena(m)}</div>`, desde });
}
// guía a pantalla completa: un paso a la vez, con sus ingredientes y temporizador
let Z = null, tT = 0;
const enPaso = (m, s) => { const dr = !(m.pasos && m.pasos.length) && deReceta(core, m), pr = dr && pasosR(core, dr).find(x => x.t === s); if (pr) return m.items.filter(x => pr.ids.includes(x.id)); const t = sinAcento(s); return m.items.filter(x => { const f = buscaId(core, x.id); return f && (t.includes(sinAcento(corto(f))) || (f.u && t.includes(sinAcento(f.un)))); }); };
function pintaPaso() {
  const S = Z.S, i = Z.i, fin = i >= S.length, mm = fin ? null : /(\d+)(?: a \d+)? min/.exec(S[i]); clearInterval(tT); Z.seg = Z.tot = mm ? +mm[1] * 60 : 0; Z.va = false;
  abre(Z.m.n, `<div class="pro">${S.map((_, j) => `<i class="${j <= i ? 'y' : ''}"></i>`).join('')}</div>${fin ? `<div class="paso" data-k="fin"><div class="brinca" style="width:150px">${numiYo(G().etapa, { gesto: 'amor' })}</div><h2>Listo, a comer</h2><p style="font-size:17px">Regístralo y tu plato del día se llena solo.</p></div>` : `<div class="paso" data-k="p${i}" style="--dir:${Z.dir}">${(l => `${acto(S[i], tipoPaso(S[i]) === 'servir' ? [...Z.m.items.filter(x => !l.includes(x) && (buscaId(core, x.id) || {}).k < 800), ...l] : l)}${l.length < Z.m.items.length || l.length < 4 ? `<div class="chips" style="justify-content:center">${l.map(x => `<span class="et"><b>${N(x.g)} g</b> ${esc(corto(buscaId(core, x.id)))}</span>`).join('')}</div>` : ''}`)(enPaso(Z.m, S[i]).length ? enPaso(Z.m, S[i]).slice(0, 5) : Z.m.items.slice(0, 4))}<p>${esc(S[i])}</p>${mm ? `<div class="reloj" id="reloj" style="--q:100"><span class="num" id="rel">${mmss(Z.seg)}</span></div>${btn('reloj', 'Iniciar temporizador', 'b o', 'id="brel"')}` : ''}</div>`}`,
    (i ? btn('pasoA', 'Atrás', 'b o') : btn('verDe', 'Ver receta', 'b o')) + (fin ? (Z.m === P.m && (fRef(P.ref) > hoy || P.ref.includes('|') && anotado(P.ref, P.m).length) ? btn('cierra', 'Listo', 'b m') : btn('pComi', 'Lo comí', 'b m')) : btn('pasoS', i === S.length - 1 ? 'Terminar' : 'Siguiente', 'b')));
  if (fin) setTimeout(fiesta, 150);
}
const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

async function recetaIA() {
  K.ia = true; K.paso = 3; mantiene(); vista.scrollTop = 0; const T = objetivo(K.slot), ids = core.casa.map(i => buscaId(core, i)).filter(f => f && permitido(core, f));
  try {
    const r = await sample.json(`Eres cocinero y nutriólogo, y dominas cocinas de todo el mundo. Crea UNA receta para ${SLOTS[K.slot].toLowerCase()}, 1 porción, sabrosa y realista, usando ÚNICAMENTE estos ingredientes, que son los que la persona tiene en casa (id: nombre, kcal/proteína/carbos/grasa por 100 g):\n${ids.map(f => `${f.id}: ${f.n}, ${f.k}/${f.p}/${f.h}/${f.f}`).join('\n')}\nNo agregues ni menciones ningún otro alimento, tampoco en los pasos. Solo se permiten además agua, sal y pimienta.\nMeta: ${N(T.k)} kcal, ${N(T.p)} g proteína, ${N(T.h)} g carbos, ${N(T.f)} g grasa. Preparación preferida: ${K.prep.map(p => COCCION[p]).join(' o ') || 'cualquiera'}. ${restrIA()}.\nUsa de ${Math.min(ids.length, 2)} a ${Math.min(ids.length, 8)} ingredientes. No repitas estas: ${K.platos.map(p => p.n).join('; ') || 'ninguna'}.\nResponde solo JSON: {"nombre":"","items":[{"id":"","gramos":0}],"pasos":[""]}. Gramos exactos, ya cocidos cuando el nombre lo diga. De 4 a 7 pasos cortos con tiempos y temperatura interna segura si hay carne.`, { cache: false });
    const items = (r.items || []).map(x => ({ id: String(x.id), g: lim(Math.round(num(x.gramos)), 0, 600), rol: '' })).filter(x => x.g && ids.some(f => f.id === x.id)); if (!items.length) throw 0;
    const pasosR = (r.pasos || []).map(s => String(s).slice(0, 400)).slice(0, 10), todo = sinAcento([r.nombre, ...pasosR].join(' ')), sab = f => f.t.includes('y') && (f.c === 'ver' || f.id === 'vinagre'), otro = FOODS.some(f => !f.img && !items.some(x => x.id === f.id) && (sab(f) ? !(core.casa.includes(f.id) && permitido(core, f)) : corto(f).length > 3) && !(f.id === 'pan-tostado' && items.some(x => /^pan-|^bolillo|^bagel/.test(x.id))) && new RegExp('\\b' + sinAcento(corto(f)).replace(/[^a-z0-9 ]/g, '.') + '\\b').test(todo) && !items.some(x => sinAcento((buscaId(core, x.id) || {}).n || '').includes(sinAcento(corto(f)))));
    K.platos.unshift(completa(core, otro ? { slot: K.slot, items: items.map(x => ({ ...x, rol: ROLCAT[buscaId(core, x.id).c] || '' })) } : { slot: K.slot, items, n: String(r.nombre || 'Receta de Numi').slice(0, 80), pasos: pasosR })); K.falta = [];
  } catch (e) { errIA(e); }
  K.ia = false; if (tab === 'cocina' && !hoja.open) { mantiene(); }
}
const NOREC = 'Es una IA que <b>no recopila tu información</b>.';
const avisoIA = () => MOV.google.lista ? '<p>Se envía tu foto o mensaje a <b>Google</b>, con la cuenta que conectaste. En su plan gratis, Google puede guardarlo, revisarlo y usarlo para mejorar sus productos.</p>' : `<p>${NOREC} Tu foto o mensaje se envía solo para contestarte y no se guarda.</p>`;
function abreIA(modo, s) {
  const c = MOV.google, sv = MOV.servidor, form = modo === 'conecta' || modo === 'google' || (!sv && !c.lista), basico = 'Mientras, sigo contestando lo básico: qué cenar, cuánto te falta, calorías y cambios.', nota = modo && !['conecta', 'limite', 'sin', 'google'].includes(modo) ? `<p role="alert"><b>${esc(modo)}</b></p>` : '';
  const lleno = modo === 'limite' ? `<p>${c.lista ? 'Google puso una pausa a tu cuenta. Se libera' : s > 5400 ? 'Ya se usó la de hoy. Regresa' : 'Van muchas preguntas seguidas. Intenta otra vez'} en ${cuanto(s)}.</p><p>${basico}</p>` : '';
  if (!form && c.lista) return abre('Cámara e IA', `${nota}${lleno}<p>Usas tu cuenta de Google.</p>`, btn('iaQuita', 'Desconectar', 'b o') + btn('cierra', 'Listo'));
  if (!form) return abre(modo === 'limite' ? s > 5400 ? 'Se acabó la IA de hoy' : 'Dame un momento' : 'Cámara e IA', `${nota}${lleno || `<p>${NOREC}</p><p>Ya está lista para tus fotos, el chat y las recetas.</p>`}<button class="liga" data-a="iaGoogle">Usar mi cuenta de Google</button>`, btn('cierra', 'Listo', 'b t'));
  abre(modo === 'conecta' ? 'Vuelve a conectar Google' : 'Conecta tu cuenta de Google', `${nota}${modo === 'conecta' ? '<p>Google ya no acepta la clave que tenías. Crea otra y pégala aquí.</p>' : '<p>Así tienes tu propia cuota. Es gratis y sin tarjeta.</p>'}<ol class="pasosIA"><li>Toca <b>Abrir Google</b> y entra con tu cuenta.</li><li>Toca <b>Crear clave de API</b> y luego <b>Copiar</b>.</li><li>Regresa a Numi, pégala aquí y toca <b>Conectar</b>.</li></ol><label>Tu clave<input id="iak" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Pégala aquí"></label><p class="s">La clave se queda en este teléfono. No la compartas. A diferencia de la IA de Numi, Google sí puede guardar en su plan gratis lo que envías (fotos, mensajes, tu meta, alergias y lo que comes), revisarlo y usarlo para mejorar sus productos.</p><button class="liga" data-a="cierra">Ahora no</button>`, btn('iaPega', 'Conectar', 'b o') + btn('iaAbre', 'Abrir Google'));
}
function topeIA(k) {
  const n = MOV.google.tope[k];
  abre(k === 'f' ? 'Ya usaste tus fotos de hoy' : 'Ya usaste tus mensajes de hoy', k === 'f' ? `<p>Son ${n} al día, para que alcancen para todos. Mañana tienes otras ${n}.</p><p>Mientras, busca tu comida por nombre.</p>` : `<p>Son ${n} al día, para que alcancen para todos. Mañana tienes otros ${n}.</p><p>Mientras, sigo contestando lo básico: qué cenar, cuánto te falta, calorías y cambios.</p>`, k === 'f' ? btn('cierra', 'Cerrar', 'b o') + btn('busca', 'Buscar mi comida') : btn('cierra', 'Listo', 'b t'));
}
let pendQ = ''; // pregunta que se quedó a medias por el tope
const cuanto = s => s < 100 ? 'un minuto' : s < 5400 ? `unos ${Math.ceil(s / 60)} minutos` : s < 129600 ? `unas ${Math.ceil(s / 3600)} horas` : `unos ${Math.ceil(s / 86400)} días`;
const errIA = e => { const c = (e && e.code) || ''; if (c === 'rate_limited') return abreIA('limite', e.espera || 60); if (c === 'tope_f' || c === 'tope_m') return topeIA(c.slice(5)); if (c === 'sin_ia') return abreIA('sin'); if (c === 'clave') return abreIA('conecta'); aviso(c === 'red' ? 'No pude conectarme. Revisa tu internet e intenta otra vez.' : c === 'not_granted' ? 'Para esto hay que permitir que Numi use la IA.' : 'La IA no contestó. Intenta otra vez.'); };
const alerTxt = () => [...(core.perfil.alerG || []).map(g => ALERGENOS[g] && ALERGENOS[g][0]), ...(core.perfil.alerF || []).map(i => (buscaId(core, i) || {}).n)].filter(Boolean).join(', ');
const restrIA = () => `${alerTxt() ? `ALIMENTOS PROHIBIDOS (ni trazas ni derivados): ${alerTxt()}. ` : ''}Restricciones: ${restr()}`;
const restr = () => [...(core.perfil.dieta || []).map(d => DIETAS[d] || d), core.perfil.dietaOtra, ...(core.perfil.evita || []).map(i => 'no le gusta ' + (buscaId(core, i) || {}).n)].filter(Boolean).join(', ') || 'ninguna';

/* ---------- Plan ---------- */
let PD = 0, VP = 'menu';
function vPlan() {
  const c = core.pres, p = core.plan, sem = c.per === 'mes' ? c.monto / 4.33 : c.monto, nc = core.casa.length, fu = nc ? c.fuente || 'casa' : 'libre';
  const conf = `<section class="tarj pila g"><div class="pila"><h3>¿Con qué armo tu semana?</h3>${nc ? `<div class="pila" style="gap:8px">${[['casa', 'Solo con lo que tengo', `Tus ${nc} ingredientes de Cocina, nada más`], ['mixto', 'Lo que tengo y compro poco', 'Uso lo tuyo primero y completo con el súper'], ['libre', 'Todo nuevo', 'Ideas libres dentro de tu presupuesto']].map(([v, t, s]) => `<button class="opc" data-a="fuente" data-v="${v}" aria-pressed="${fu === v}"><b>${t}</b><small>${s}</small></button>`).join('')}</div>${fu === 'casa' && nc < 8 ? `<p class="s">Con ${nc} ${nc === 1 ? 'ingrediente' : 'ingredientes'} los platos se van a repetir. Con 10 o más queda variado.</p>` : ''}` : `<p class="s">Todavía no marcas lo que tienes en casa. Si lo haces, puedo armar el plan solo con eso.</p>`}${btn('tab', nc ? 'Editar lo que tengo' : 'Marcar lo que tengo', 'b o', 'data-v="cocina"')}</div>
  ${fu === 'casa' ? '' : `<div class="pila"><label for="monto">¿Cuánto quieres gastar en comida?</label><div class="fila"><span class="num" style="font-size:28px">$</span><input id="monto" data-i="monto" type="number" inputmode="numeric" min="0" step="50" value="${esc(c.monto)}"><div style="flex:0 0 172px">${seg('per', [['semana', 'Semana'], ['mes', 'Mes']], c.per)}</div></div></div>`}
  <div class="fila entre"><b>¿Para cuántas personas?</b><div class="fila"><button class="x r" data-a="pers" data-v="-1" aria-label="Menos personas">${ic('menos')}</button><b class="num" style="font-size:24px">${c.personas}</b><button class="x r" data-a="pers" data-v="1" aria-label="Más personas">${ic('mas')}</button></div></div>
  ${fu === 'casa' ? '' : seg('rep', [['', 'Más variado'], ['1', 'Comprar menos']], c.repetir ? '1' : '')}${btn('creaPlan', p ? 'Crear otro plan' : 'Crear mi plan de 7 días', 'b t')}</section>`;
  if (!p) return `<section class="hero"><h1>Tu semana, lista en segundos</h1><p style="margin-top:6px">Siete días de platos con gramos, con lo que ya tienes o dentro de tu presupuesto.</p></section><div class="cont">${conf}</div>`;
  const d = p.dias[PD] || p.dias[0], T = meta(core, d.f, dia(d.f)), t = suma(d.comidas.map(m => m.tot)), L = compras(core, p), tot = L.reduce((s, x) => s + x.$, 0), casa = L.filter(x => x.casa).reduce((s, x) => s + x.$, 0), falta = L.filter(x => !core.compra[x.f.id] && !x.casa).length, ajenos = L.filter(x => !x.casa).length, pasado = p.dias[6].f < hoy, nada = !ajenos, cob = p.dias.reduce((s, x) => s + suma(x.comidas.map(m => m.tot)).k / meta(core, x.f, dia(x.f)).k, 0) / 7, faltan = [...new Set(p.dias.flatMap(x => x.comidas.flatMap(m => m.falta || [])))];
  let cat = '';
  return `<section class="hero"><div class="fila entre"><div>${nada ? `<h1>Con lo que ya tienes</h1><p>No tienes que comprar nada. Vale unos ${din(tot)}.</p>` : `<h1>$${cu('costo', tot - casa)}</h1><p>${tot - casa <= sem * 1.001 || p.fuente === 'casa' ? `por comprar para 7 días, dentro de tus ${din(sem)}` : `Lo más bajo para tu meta. Tu tope: ${din(sem)}`}${casa > 0 ? `. Ya tienes ${din(casa)} en casa` : ''}</p>`}</div>${btn('vp', ic('ajustes'), 'x r', `data-v="${VP === 'ajustes' ? 'menu' : 'ajustes'}" data-k="aj" aria-label="Ajustes del plan" aria-pressed="${VP === 'ajustes'}" style="flex:none;background:#ffffff26;color:#fff"`)}</div>${nada ? '<div style="height:12px"></div>' : `<div style="margin:12px 0 10px">${barra(tot - casa, Math.max(sem, 1), 'pres')}</div>`}
  ${VP === 'menu' ? `<div class="dias">${p.dias.map((x, i) => `<button data-a="pd" data-v="${i}" aria-pressed="${i === PD}" aria-label="${nomDia(x.f)}${esLibre(x.f) ? ', día libre' : ''}">${esLibre(x.f) ? 'Libre' : DIAS[aFecha(x.f).getDay()].slice(0, 3)}<b>${aFecha(x.f).getDate()}</b></button>`).join('')}</div>` : ''}</section>
  <div class="cont"><div class="fijas" data-k="seg">${seg('vp', [['menu', 'Menú'], ['compras', nada ? 'Compras' : `Compras, faltan ${falta}`]], VP)}</div>
  ${!pasado && VP === 'menu' && !p.dias.some(x => x.comidas.some(m => m.rc)) ? `<div class="tarj pila" data-k="rnv"><h3>Hay ${RECETAS.length} recetas nuevas</h3><p>Tu plan se armó antes de que llegaran. ¿Lo rehago con platillos de verdad?</p>${btn('planNv', 'Rehacer mi plan', 'b')}</div>` : ''}
  ${pasado ? `<div class="tarj" data-k="pas"><h3>Este plan ya terminó</h3>${btn('creaPlan', 'Crear el de esta semana')}</div>` : ''}
  ${nc && ajenos && !pasado && VP === 'menu' && p.fuente !== 'mixto' && p.fuente !== 'libre' ? `<div class="tarj" data-k="aje"><h3>Este plan trae ${ajenos} ${ajenos === 1 ? 'ingrediente' : 'ingredientes'} que no tienes</h3>${btn('planCasa', 'Rehacer solo con lo que tengo', 'b')}</div>` : ''}
  ${VP === 'ajustes' ? conf : VP === 'menu' ? `${esLibre(d.f) ? `<div class="alerta sua" data-k="plib">${ic('vida')}<div class="crece"><b>Marcaste este día como libre.</b><br>Tus platos siguen aquí por si los quieres.</div></div>` : ''}<div data-k="tit"><h2>${nomDia(d.f)}, ${T.ses.length ? 'día de ' + esc([...new Set(T.ses.map(s => s.t.toLowerCase()))].join(' y ')) : 'descanso'}</h2><p class="s">${N(t.k)} kcal para una meta de ${N(T.k)}. Proteína ${N(t.p)} de ${T.p} g.</p>${p.fuente === 'casa' && (cob < .9 || faltan.length) ? `<p class="s" style="margin-top:6px"><b>Con lo que tienes cubres ${Math.min(100, Math.round(cob * 100))}% de tu meta.</b>${faltan.length ? ` Lo que más ayudaría: ${esc(faltan.slice(0, 2).join(' y '))}.` : ''}</p>` : ''}</div>${d.comidas.map((m, i) => `<div class="pila" data-k="s${i}" style="gap:8px"><div class="fila entre"><h3>${SLOTS[m.slot]}</h3>${hecha(m, d.f) ? '<b style="color:var(--nopal)">Ya la comiste</b>' : ''}</div>${tarjeta(m, `${d.f}|${i}`)}</div>`).join('')}`
  : `<section class="tarj lt" data-k="lt">${nada ? `<div class="fila"><span style="width:76px;flex:none">${numiC(G().etapa)}</span><div><h2>Ya tienes todo</h2><p class="s">Este plan usa solo tu cocina. Esto es lo que vas a gastar de cada cosa.</p></div></div>` : `<div class="fila entre"><h2>Lista de compras</h2>${btn('copiaLista', 'Copiar', 'b o')}</div>${barra(L.length - falta, L.length, 'comp')}`}<p class="s">Cantidades en crudo, con cáscara y hueso${p.personas > 1 ? `, para ${p.personas} personas` : ''}. Toca un precio para poner el de tu tienda.</p><ul class="lista">${L.map(x => { const h = x.f.c !== cat ? (cat = x.f.c, `<li data-k="c${cat}" style="border:0;padding-top:18px"><h3>${CATS[cat] || 'Míos'}</h3></li>`) : '', on = core.compra[x.f.id] || x.casa; return h + `<li class="fila" data-k="l${esc(x.f.id)}" style="padding:6px 0"><button class="fila crece" data-a="compra" data-v="${esc(x.f.id)}" aria-pressed="${!!on}" style="text-align:start;min-height:48px"><span class="cu"></span>${dib(x.f)}<span class="crece no"><b style="font-weight:600">${esc(corto(x.f))}</b><br><small>${x.g >= 1000 ? (x.g / 1000).toFixed(2) + ' kg' : x.g + ' g'}${x.casa ? ', ya tienes' : ''}</small></span></button>${btn('precio', din(x.$), 'x', `data-v="${esc(x.f.id)}" style="padding:0 6px" aria-label="Cambiar precio de ${esc(x.f.n)}"`)}</li>`; }).join('')}</ul></section>`}</div>`;
}

// adelanta los dibujos que probablemente vas a ver
function tibia() { if (core.plan) for (const f of [mas(hoy, 1), hoy, (core.plan.dias[PD + 1] || {}).f, (core.plan.dias[PD] || {}).f]) { const d = core.plan.dias.find(x => x.f === f); if (d) DIB.calientaPlatos(core, d.comidas); } }
async function creaPlan(fuente) {
  const c = core.pres, fu = fuente || (core.casa.length ? c.fuente || 'casa' : 'libre'), sem = c.per === 'mes' ? c.monto / 4.33 : c.monto; if (fu !== 'casa' && !(c.monto > 0)) return aviso('Escribe tu presupuesto primero.');
  const p = planSemana(core, hoy, { seed: Date.now() % 1e9, tope: fu === 'casa' ? 0 : sem, personas: c.personas, repetir: c.repetir, fuente: fu }); if (!p.dias.every(d => d.comidas.length)) return aviso('Con esos ingredientes no puedo armar comidas. Marca al menos una proteína y un cereal, pan o tubérculo.');
  const va = planDe(hoy), nv = p.dias.find(d => d.f === hoy); if (va && nv) va.comidas.forEach((m, i) => { if (hecha(m, hoy) && nv.comidas[i] && nv.comidas[i].slot === m.slot) nv.comidas[i] = m; });
  core.plan = { ...p, fuente: fu }; core.vp = 1; delete core.vpn; c.fuente = fu; core.compra = {}; PD = 0; VP = 'menu'; guarda(); tibia(); await cocinando(core.casa.length ? core.casa : p.dias[0].comidas.flatMap(m => m.items.map(x => x.id)), 'Armando tus 7 días…'); if (tab !== 'plan') return; pinta('cambia'); vista.scrollTop = 0; aviso('Tu plan está listo');
}

/* ---------- Comunidad ---------- */
let SO = { on: false, amigos: [], recetas: [], retos: [], avances: [], err: false }, VC = 'amigos';
const TIPOS = { reg: ['Días con registro', 'días'], ver: ['Verdura y fruta', 'g'], ent: ['Entrenamientos', 'veces'], agu: ['Días llegando a la meta de agua', 'días'], pro: ['Días llegando a la proteína', 'días'] };
const txt = (s, n = 60) => String(s ?? '').slice(0, n);
function escucha() {
  if (SO.on || !db || !uid) return; SO.on = true;
  for (const c of ['amigos', 'recetas', 'retos', 'avances']) db.collection(c).onSnapshot(s => { SO[c] = s.docs.map(d => ({ id: d.id, ...d.data() })); if (tab === 'gente' && !hoja.open) pinta(); }, () => { SO.err = true; });
}
const recSoc = id => { const r = SO.recetas.find(x => x.id === id); return r && { slot: SLOTS[r.slot] ? r.slot : 'comida', n: txt(r.n, 80), prep: COCCION[r.prep] ? r.prep : '', ...(typeof r.foto === 'string' && /^[\w-]{4,120}$/.test(r.foto) ? { foto: r.foto } : {}), items: (Array.isArray(r.items) ? r.items : []).map(x => ({ id: String(x.id), g: lim(num(x.g), 0, 1000), rol: String(x.rol || '') })).filter(x => buscaId(null, x.id)), ...(Array.isArray(r.pasos) && r.pasos.length ? { pasos: r.pasos.map(s => txt(s, 400)).slice(0, 12) } : {}) }; };
const vigente = r => typeof r.ini === 'string' && /^\d{4}-\d\d-\d\d$/.test(r.ini);
function avance(r) {
  let v = 0; for (let i = 0; i < lim(num(r.dias), 1, 60); i++) { const f = mas(r.ini, i); if (f > hoy) break; const d = days[f]; if (!d) continue; v += r.tipo === 'reg' ? ((d.e || []).length ? 1 : 0) : r.tipo === 'ver' ? gCat(core, d, 'ver', 'fru') : r.tipo === 'ent' ? (d.hecho ? 1 : 0) : r.tipo === 'agu' ? ((d.agua || 0) >= vM() ? 1 : 0) : (totDia(d).p >= meta(core, f, d).p * .9 && totDia(d).p > 0 ? 1 : 0); }
  return Math.round(v);
}
let tP, ultP = '';
function publica() {
  clearTimeout(tP); tP = setTimeout(async () => {
    if (!db || !uid || !core.social || !listo) return; const g = G(), s = core.social;
    const a = { apodo: s.apodo, etapa: g.etapa, ...(core.ropa ? { ropa: core.ropa } : {}), ...(s.racha ? { racha: g.racha.n } : {}), ...(s.logros ? { nivel: g.niv, insignias: g.insignias.filter(x => x.ok).map(x => x.n) } : {}) };
    const r = {}; for (const id of s.retos || []) { const x = SO.retos.find(y => y.id === id); if (x && vigente(x)) r[id] = avance(x); else { const v = (SO.avances.find(y => y.id === uid) || {}).r; if (v && v[id] != null) r[id] = v[id]; } }
    const k = JSON.stringify([a, r]); if (k === ultP) return;
    try { await db.doc('amigos/' + uid).set(a); await db.doc('avances/' + uid).set({ apodo: s.apodo, etapa: g.etapa, r }); ultP = k; } catch { aviso('No pude compartir tu avance. Pide permiso de Editor a quien te invitó.'); }
  }, 1200);
}
function vGente() {
  const cab = `<section class="hero"><div class="fila entre"><h1>Comunidad</h1><claude-share style="--claude-color:#fff;--claude-background:#ffffff26"></claude-share></div><p style="margin-top:6px">Rachas, recetas y retos con tu gente. Tu peso y tus calorías nunca se comparten.</p></section><div class="cont">`;
  if (!db || !uid) return cab + `<section class="tarj"><h2>Entra con tu cuenta</h2><p>La comunidad funciona cuando abres Numi con tu sesión de Claude iniciada. Lo demás sigue disponible aquí.</p></section></div>`;
  const s = core.social;
  if (!s) return cab + `<section class="tarj pila g"><h2>Elige cómo te ven</h2><label for="apodo">Tu apodo<input id="apodo" maxlength="24" value="${esc(core.perfil.nombre || '')}"></label><div class="pila"><b>¿Qué quieres mostrar?</b><div class="chips">${chip('socOp', 'racha', 'Mi racha', SOp.racha)}${chip('socOp', 'logros', 'Mi nivel e insignias', SOp.logros)}</div></div>${btn('socEntra', 'Entrar a la comunidad', 'b t')}</section></div>`;
  const mia = SO.amigos.filter(a => a.id !== uid), yo = G();
  const A = [{ id: uid, apodo: s.apodo + ' (tú)', etapa: yo.etapa, ropa: core.ropa, racha: yo.racha.n, nivel: yo.niv, insignias: yo.insignias.filter(x => x.ok) }, ...mia].sort((a, b) => num(b.racha) - num(a.racha));
  const am = `<section class="tarj"><ul class="lista">${A.map(a => `<li class="fila"><span style="width:58px;flex:none">${semilla(0, '', { ropa: a.ropa })}</span><div class="crece"><h3>${esc(txt(a.apodo, 30))}</h3><small>${a.nivel != null ? `Nivel ${N(num(a.nivel))} · ${(n => n + (n === 1 ? ' insignia' : ' insignias'))(Array.isArray(a.insignias) ? a.insignias.length : 0)}` : 'Prefiere no mostrar su nivel'}</small></div>${a.racha != null ? `<span class="luz-a">${luzR(etapa(Math.max(0, Math.round(num(a.racha)))))}</span><div style="text-align:end"><b class="num" style="font-size:26px">${N(num(a.racha))}</b><br><small>días</small></div>` : ''}</li>`).join('')}</ul></section>${mia.length ? '' : `<section class="tarj"><h3>Invita a tus amigos</h3><p>Usa Compartir e invítalos con permiso de Editor, para que puedan guardar sus datos y aparecer aquí.</p></section>`}${btn('socEdita', 'Cambiar lo que comparto', 'b o')}`;
  const re = SO.recetas.length ? SO.recetas.slice().sort((a, b) => num(b.u) - num(a.u)).map(r => { const m = recSoc(r.id); return m && m.items.length ? `<div class="pila" style="gap:6px"><div class="fila entre"><b>De ${esc(txt(r.apodo, 30))}</b>${r.autor === uid ? btn('recBorra', 'Dejar de compartir', 'x', `data-v="${esc(r.id)}"`) : ''}</div>${tarjeta(completa(core, m), 'c' + r.id)}</div>` : ''; }).join('') : `<section class="tarj"><h3>Todavía no hay recetas</h3><p>Abre un plato en Cocina o en tu Plan y toca Compartir.</p></section>`;
  const rt = `${btn('retoNuevo', 'Crear un reto', 'b t')}${SO.retos.filter(vigente).sort((a, b) => num(b.u) - num(a.u)).map(r => {
    const [nom, un] = TIPOS[r.tipo] || TIPOS.reg, fin = mas(r.ini, lim(num(r.dias), 1, 60) - 1), q = entre(hoy, fin) + 1, m = Math.max(1, num(r.meta)), dentro = (s.retos || []).includes(r.id);
    const L = SO.avances.filter(a => a.r && a.r[r.id] != null).map(a => ({ n: a.id === uid ? 'Tú' : txt(a.apodo, 30), v: a.id === uid ? avance(r) : num(a.r[r.id]) })).sort((a, b) => b.v - a.v); if (dentro && !L.some(x => x.n === 'Tú')) L.push({ n: 'Tú', v: avance(r) }); const S = L.reduce((x, y) => x + y.v, 0);
    return `<article class="tarj"><div><h3>${esc(txt(r.n))}</h3><small>${nom}. ${r.modo === 'grupo' ? 'Meta del grupo' : 'Cada quien'}: ${N(m)} ${un}. ${q > 0 ? (q === 1 ? 'Termina hoy' : `Quedan ${q} días`) : 'Terminado'}</small></div>${r.modo === 'grupo' ? `<div class="pila" style="gap:6px"><div class="fila entre"><b>Entre todos</b><b>${N(S)} ${un}</b></div>${barra(S, m)}</div>` : ''}${L.map(x => `<div class="pila" style="gap:6px"><div class="fila entre"><span>${esc(x.n)}</span><b>${N(x.v)}</b></div>${barra(x.v, r.modo === 'grupo' ? Math.max(S, 1) : m)}</div>`).join('')}<div class="fila">${q > 0 ? btn('retoEntra', dentro ? 'Salir del reto' : 'Entrar', dentro ? 'b o' : 'b', `data-v="${esc(r.id)}"`) : ''}${r.por === uid ? btn('retoBorra', 'Borrar', 'x', `data-v="${esc(r.id)}"`) : ''}</div></article>`;
  }).join('') || '<p>Aún no hay retos. Crea el primero.</p>'}`;
  return cab + `<div class="fijas">${seg('vc', [['amigos', 'Amigos'], ['recetas', 'Recetas'], ['retos', 'Retos']], VC)}</div>${SO.err ? '<p>No pude conectar con la comunidad. Puede que falten datos recientes.</p>' : ''}${VC === 'amigos' ? am : VC === 'recetas' ? re : rt}</div>`;
}

let SOp = { racha: true, logros: true }, RT = { tipo: 'reg', dias: 7, modo: 'cada' };
const RMETA = { reg: 1, ver: 400, ent: .5, agu: 1, pro: .8 };
// salir del tutorial pide dos toques separados, para no quitarlo por accidente
function saleTour(b) {
  if (!b.classList.contains('sal')) return finTour(1); const t = Date.now();
  if (b._t && t - b._t < 700) return; if (b._t && t - b._t < 4500) return finTour(1);
  b._t = t; b.textContent = '¿Salir del tutorial? Toca otra vez'; b.classList.add('seg2'); setTimeout(() => { b._t = 0; b.textContent = 'Salir'; b.classList.remove('seg2'); }, 4500);
}
function pintaReto() { abre('Nuevo reto', `<label for="rn">Nombre<input id="rn" data-i="rn" maxlength="50" placeholder="Semana sin saltarnos el desayuno" value="${esc(RT.n || '')}"></label><div class="pila"><b>¿Qué se cuenta?</b><div class="chips">${Object.entries(TIPOS).map(([t, [n]]) => chip('rTipo', t, n, RT.tipo === t)).join('')}</div></div><div class="pila"><b>Duración</b>${seg('rDias', [[7, '7 días'], [14, '14 días'], [21, '21 días']], RT.dias)}</div><div class="pila"><b>Meta</b>${seg('rModo', [['cada', 'Cada quien'], ['grupo', 'Entre todos']], RT.modo)}<div class="fila"><input id="rm" type="number" inputmode="numeric" min="1" value="${Math.round(RMETA[RT.tipo] * RT.dias * (RT.modo === 'grupo' ? 3 : 1))}" aria-label="Meta"><span>${TIPOS[RT.tipo][1]}</span></div></div>`, btn('rOk', 'Crear reto')); }

/* ---------- Yo ---------- */
let VY = 'perfil';
const METAS = { musculo: 'Ganar músculo', grasa: 'Bajar grasa', mantener: 'Mantener mi peso', energia: 'Tener más energía', rendir: 'Rendir mejor al entrenar', sano: 'Comer más sano', ahorrar: 'Gastar menos en comida' };
const ACT = { sentado: 'Casi todo el día sentado', mixto: 'Entre sentado y de pie', fisico: 'Trabajo físico o camino mucho' };
/* ---------- estadísticas ---------- */
let ER = 30, EJ = false, ejD = null; const GD = {}, vistas = new Set();
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const fL = f => `${aFecha(f).getDate()} de ${MES[aFecha(f).getMonth()]}`, fM = f => `${aFecha(f).getDate()} ${MES[aFecha(f).getMonth()].slice(0, 3)}`, fD = f => `${DIAS[aFecha(f).getDay()].toLowerCase()} ${fM(f)}`;
const kilos = g => g >= 1000 ? `${(g / 1000).toLocaleString('es-MX', { maximumFractionDigits: g < 1e5 ? 1 : 0 })} kg` : `${N(g)} g`, deci = x => x.toLocaleString('es-MX', { maximumFractionDigits: 1 }), litros = l => `${deci(l)} L`, vasos = n => `${deci(n)} ${n === 1 ? 'vaso' : 'vasos'}`;
const datosE = () => EJ ? (ejD || (ejD = ejemplo(core, hoy))) : { core, days };
const comiste = x => { const f = x.id && buscaId(core, x.id); return f && f.u && x.g / f.u >= 1.5 ? piezas(f, x.g) : kilos(x.g); }, dibE = x => DIB.comida(x.id && buscaId(core, x.id) || { id: 'mio-x', c: x.c || 'mex' });
const HAB = {
  vf: ['Verdura y fruta', 'Cuida tu corazón', v => `${N(v)} g`], fib: ['Fibra', 'Ayuda a tu intestino y a tu azúcar en sangre', v => `${N(v)} g`],
  pro: ['Proteína', 'Forma y mantiene tu músculo', v => `${N(v)} g`], agua: ['Agua', 'Sostiene tu atención y tu rendimiento', v => `${(v / 1000).toLocaleString('es-MX', { maximumFractionDigits: 2 })} L`]
}, ESTADO = [['Te falta', 'menos'], ['Casi', 'reloj'], ['Cumples', 'ok']];
const influye = (h, t = 'Cómo influye en tu salud') => `<div class="infl"><b>${t}</b>${h}</div>`;
function monte(l, e) { // la montaña de todo lo que has comido, con Numi arriba
  const a = l.filter(cuentaPlato).slice(0, 12); if (!a.length) return `<div class="monte solo" aria-hidden="true"><span class="cima">${numiYo(e, { vivo: 1 })}</span></div>`;
  const n = a.length < 3 ? 6 : 15, filas = n === 15 ? [6, 5, 4] : [3, 2, 1]; let i = 0;
  return `<div class="monte" aria-hidden="true">${filas.map((q, y) => Array.from({ length: q }, (_, x) => `<i style="right:${(6 - q) * 21 + x * 42}px;bottom:${y * 31}px;--d:${(i * .045).toFixed(3)}s;--r:${(i * 47) % 40 - 20}deg" data-a="mon" data-n="${esc(a[i % a.length].n)}: ${comiste(a[i % a.length])}">${dibE(a[i++ % a.length])}</i>`).join('')).join('')}<span class="cima" style="bottom:${filas.length * 31 + 10}px">${numiYo(e, { vivo: 1 })}</span></div>`;
}
function efectoFav(x, c) {
  const T = meta(c, hoy, {}), g = x.g / x.dias, p = x.p / x.dias, fi = x.fi / x.dias, o = [], f = x.id && buscaId(core, x.id);
  if (f && PROCESADA.test(f.id)) return `<p>Es carne procesada. Comer 50 g diarios sube 18% el riesgo de cáncer de colon. Para cada persona el riesgo sigue siendo pequeño, pero conviene dejarla para de vez en cuando.</p>`;
  if (p >= T.p * .1) o.push(`<b>${N(p)} g de proteína</b>, ${N(p / T.p * 100)}% de tu meta`); if (fi >= 2) o.push(`<b>${deci(fi)} g de fibra</b>, ${N(fi / 25 * 100)}% de lo recomendado al día`); if (f && ['ver', 'fru'].includes(f.c)) o.push(`<b>${N(g)} g</b> de tus 400 g de verdura y fruta`);
  if (!o.length) o.push(`<b>${N(x.kc / x.dias)} kcal</b>, ${N(x.kc / x.dias / T.k * 100)}% de tu día`);
  return `<p>Cada día que la comes te da ${o.join(' y ')}.</p>`;
}
const BTNEJ = '<div class="tarj fila" data-k="ejb"><div class="crece"><b>¿Quieres ver cómo se verá con más días?</b><p class="s">Te enseño un ejemplo. Tus datos no se tocan.</p></div>' + btn('ejOn', 'Ver ejemplo', 'b m', 'style="flex:none"') + '</div>';
function vStats(tabs) {
  const { core: c, days: ds } = datosE(), E = estadisticas(c, ds, hoy, ER), V = E.V, t = tendencia(c, hoy), g = G(), per = ER === 7 ? 'los últimos 7 días' : ER ? 'los últimos 30 días' : 'todo tu tiempo con Numi', P = E.peso, difs = V.lista.length;
  const cab = `<section class="hero hs">${EJ ? `<button class="ejp" data-a="ejOff">Ejemplo con datos inventados. <b>Salir</b></button>` : ''}<div class="hsd"><div class="hst"><h1>${V.g ? kilos(V.g) : 'Aún sin platos'}</h1><p>${V.g ? `has comido desde el ${fL(V.desde)}` : 'Registra una comida y aquí verás todo lo que has comido.'}</p></div>${monte(V.lista, EJ ? 4 : g.etapa)}</div></section><div class="cont">${tabs}`;
  if (!V.g && !V.agua) return cab + `${BTNEJ}<section class="tarj"><h2>Tu peso</h2><p>Hoy: <b>${pesoHoy(c)} kg</b>. Anótalo en ayunas dos o tres veces por semana y aquí verás cómo cambia.</p>${btn('peso', 'Anotar peso', 'b o')}</section></div>`;
  const tot = `<section class="tarj" data-k="tot"><h2>Desde que empezaste</h2><div class="datos dt">${[[litros(V.agua), 'de agua'], [kilos(V.vf), 'de verdura y fruta'], [difs, difs === 1 ? 'alimento' : 'alimentos distintos']].map(([a, b]) => `<div><span class="num">${a}</span><small>${b}</small></div>`).join('')}</div>${difs ? `<ul class="fichas">${V.lista.filter(cuentaPlato).slice(0, 6).map(x => `<li>${dibE(x)}<b>${comiste(x)}</b>${/^\d+ /.test(comiste(x)) && !/ k?g$/.test(comiste(x)) ? '' : `<span>${esc(x.id && buscaId(core, x.id) ? corto(buscaId(core, x.id)) : x.n)}</span>`}</li>`).join('')}</ul>` : ''}${V.dias >= 14 ? `<p>A este ritmo, en un año serían <b>${kilos(V.vf / V.dias * 365)}</b> de verdura y fruta y <b>${litros(Math.round(V.agua / Math.max(1, V.fs.length) * 365))}</b> de agua.</p>` : ''}${difs > 6 ? btn('vidaT', `Ver los ${difs} alimentos`, 'b o') : ''}<p class="s">Numi solo cuenta lo que anotas.</p></section>`;
  // cómo vas en general
  const ok = E.hechos.filter(h => h.est === 2).length, peor = E.hechos.filter(h => h.est < 2).sort((a, b) => a.q - b.q)[0], hueco = peor && peor.id !== 'agua' ? tapaHueco(c, peor.id, peor.ref - peor.v) : null;
  const gen = `<section class="tarj" data-k="gen"><div><h2>${!E.hechos.length ? 'Cómo vas en general' : ok === E.hechos.length ? 'Vas muy bien en todo' : ok ? `Vas bien en ${ok} de ${E.hechos.length}` : 'Hay por dónde mejorar'}</h2><p class="s">${E.hechos.length ? `Promedio por día en ${per}, sin contar hoy ni los días libres.` : `Necesito 3 días completos para darte un promedio. Llevas ${E.m.n}.`}</p></div>
  ${E.hechos.length ? `<div class="habs">${E.hechos.map(h => `<button data-a="hab" data-v="${h.id}" data-k="h${h.id}"><span class="fila entre"><b>${HAB[h.id][0]}</b><span class="est e${h.est}">${ic(ESTADO[h.est][1])}${ESTADO[h.est][0]}</span></span>${barra(h.v, h.ref, 'hb' + h.id)}<span class="fila entre"><small>${HAB[h.id][1]}</small><small class="nw"><b>${HAB[h.id][2](h.v)}</b> de ${HAB[h.id][2](h.ref)}</small></span></button>`).join('')}</div>
  ${peor ? influye(`<p>Lo que más te ayudaría es ${peor.id === 'agua' ? `tomar <b>${vasos(Math.ceil((peor.ref - peor.v) / 250))} más</b> al día.` : `sumar <b>${N(peor.ref - peor.v)} g de ${HAB[peor.id][0].toLowerCase()}</b> al día.${hueco && hueco.l.length ? ` ${hueco.casa ? 'Con lo que tienes en casa' : 'Por ejemplo'}:` : ''}`}</p>${hueco && hueco.l.length ? fichas(hueco.l) : ''}`, 'Tu siguiente paso') : ''}<p class="s">Toca un renglón para ver cómo influye en tu salud.</p>` : barra(E.m.n, 3, 'h3d')}</section>`;
  // peso
  const dp = P.length > 1 ? P[P.length - 1].k - P[0].k : 0; if (P.length > 1) GD.peso = { P, t, no: E.comido, m: /bajar|subir/.test(c.perfil.obj || '') && !c.perfil.emb ? c.perfil.pmeta : 0 };
  const pes = `<section class="tarj" data-k="pes"><div class="fila entre"><h2>Tu peso</h2>${EJ ? '' : btn('peso', 'Anotar', 'b')}</div>${P.length > 1 ? `<div><span class="num gran">${dp > 0 ? '+' : dp < 0 ? '−' : ''}${deci(Math.abs(dp))} kg</span><p class="s">De ${deci(P[0].k)} a ${deci(P[P.length - 1].k)} kg, del ${fM(P[0].d)} al ${fM(P[P.length - 1].d)}</p></div>${lienzo('peso', 210, `Gráfica de tu peso, de ${P[0].k} a ${P[P.length - 1].k} kilos`)}${t.listo || E.comido.length ? `<p class="ley"><span class="l1">Peso</span>${t.listo ? '<span class="l2">Tendencia</span>' : ''}${E.comido.length ? '<span class="l4">Ya habías comido</span>' : ''}</p>` : ''}` : `<p>${P.length ? `En este periodo tienes un registro: <b>${deci(P[0].k)} kg</b>. Con dos aparece la gráfica.` : 'No hay registros de peso en este periodo.'}</p>`}
  ${influye(t.listo ? `<p><b>${t.sem > 0 ? '+' : t.sem < 0 ? '−' : ''}${Math.abs(t.sem).toFixed(2)} kg por semana.</b> ${t.msg}</p>${EJ ? '' : aprende() ? btn('aprende', 'Ver qué aprendí de ti', 'b o') : t.espera ? `<p class="s">Ajustaste hace poco. Espera ${nd(t.espera)} para ver si funciona.</p>` : t.delta ? btn('ajusta', `${t.delta > 0 ? 'Subir' : 'Bajar'} ${Math.abs(t.delta)} kcal al día`, 'b', `data-v="${t.delta}"`) : ''}` : `<p>Un cambio de 1 o 2 kg entre días suele ser agua y sal. Con 4 registros en 14 días te digo tu ritmo real. Llevas ${t.n}.</p>`, 'Qué significa')}${!EJ && core.adj && !aprende() ? btn('ajusta0', 'Quitar mis ajustes', 'x', 'style="justify-self:start"') : ''}</section>`;
  // comida favorita
  const R = E.rank, fv = R[0], fav = `<section class="tarj" data-k="fav"><h2>Tu comida favorita</h2>${fv && fv.dias >= 2 ? `<div class="fav"><span>${dibE(fv)}</span><div><b class="num">${esc(fv.n)}</b><p>${fv.dias === 1 ? 'La comiste 1 día' : `La comiste ${fv.dias} de ${nd(E.conC)}`}. En total, ${comiste(fv)}.</p></div></div>
  ${R.length > 1 ? `<ol class="rank">${R.slice(1, 5).map((x, i) => `<li><span class="dib">${dibE(x)}</span><div class="crece"><span class="fila entre"><b>${esc(x.n)}</b><small class="nw">${nd(x.dias)}</small></span>${barra(x.dias, E.conC, 'rk' + i)}</div></li>`).join('')}</ol>` : ''}
  ${Object.keys(E.slots).length > 1 ? `<div class="sls">${Object.entries(E.slots).map(([s, x]) => `<div><span>${dibE(x)}</span><small>${SLOTS[s]}</small><b>${esc(x.id && buscaId(core, x.id) ? corto(buscaId(core, x.id)) : x.n)}</b></div>`).join('')}</div>` : ''}${influye(efectoFav(fv, c))}` : '<p>En cuanto repitas un alimento en 2 días, aquí te digo cuál es tu favorito y qué te aporta.</p>'}</section>`;
  // agua
  const W = E.agua, w1 = W.top[0]; if (w1) GD.agua = { cols: E.cols, key: 'a', ref: vM(), u: `Meta: ${vM()} vasos`, col: 'var(--g-agua)', pasos: 4, dice: x => vasos(x.a), mejor: E.largo ? '' : w1.f };
  const agu = `<section class="tarj" data-k="agu"><h2>Los días que más agua tomaste</h2>${w1 ? `<ol class="podio">${W.top.map((x, i) => `<li class="p${i}"><b class="num">${x.v}</b><small>${x.v === 1 ? 'vaso' : 'vasos'}</small><span>${DIAS[aFecha(x.f).getDay()].slice(0, 3).toLowerCase()} ${fM(x.f)}</span></li>`).join('')}</ol>${lienzo('agua', 180, `Vasos de agua por ${E.largo ? 'semana, en promedio' : 'día'}`)}${E.largo ? '<p class="s">Cada columna es el promedio de una semana.</p>' : ''}<p>Llegaste a la meta <b>${W.meta} de ${nd(W.l.length)}</b> con agua anotada.${W.dow ? ` Sueles tomar más los <b>${DIAS[W.dow[0]].toLowerCase()}${/s$/.test(DIAS[W.dow[0]]) ? '' : 's'}</b>.` : ''}</p>
  ${influye(`<p>Perder cerca del 2% de tu peso en agua ya afecta la atención y la memoria inmediata. En tu caso serían unos ${deci(pesoHoy(c) * .02)} litros.</p><p class="s">Un día por debajo de la meta no significa que estés deshidratado.</p>`)}` : '<p>Anota tus vasos en Hoy y aquí verás tus mejores días.</p>'}</section>`;
  // calorías
  GD.kcal = { cols: E.cols, key: 'k', ref: Math.round(E.m.mk) || meta(c, hoy, {}).k, u: 'Meta', col: 'var(--g-kcal)', pasos: 1000, dice: x => x.l ? 'Día libre' : `${N(x.k)} kcal` };
  const kca = `<section class="tarj" data-k="kca"><h2>Calorías</h2>${E.m.n ? `<div><span class="num gran">${N(E.m.k)}</span><p class="s">kcal al día en promedio. Tu meta fue de ${N(E.m.mk)}.</p></div>${E.m.n >= 3 && E.m.k < E.m.mk * .75 ? '<p>Quedas bastante por debajo de tu meta. Puede que falte anotar algo; si no, a tu cuerpo le conviene comer un poco más.</p>' : ''}` : ''}${lienzo('kcal', 180, `Calorías por ${E.largo ? 'semana, en promedio' : 'día'}`)}${E.libres && !E.largo ? '<p class="ley"><span class="l3">Día libre, no se mide</span></p>' : ''}${(n => n && !EJ ? `<p>${n >= 3 ? `<b>${n} días libres en 7 días.</b> ` : ''}${dichoLibre(n)}</p>${btn('comoAfecta', '¿Cómo afecta a mi meta?', 'b o')}` : '')(libresEn(hoy, 7))}</section>`;
  return cab + `${!EJ && V.dias < 7 ? BTNEJ : ''}${tot}<div class="rango" data-k="rgo">${seg('er', [[7, '7 días'], [30, '30 días'], [0, 'Todo']], ER)}</div>${gen}${pes}${fav}${agu}${kca}${btn('tablaE', 'Ver los números día por día', 'b o t')}<p class="s">Estos datos describen lo que pasa en grupos grandes de personas; no predicen lo que te pasará a ti. Si tienes una enfermedad, sigue el plan de tu médico o nutriólogo.</p></div>`;
}
const lienzo = (id, h, alt) => `<div class="lz" data-k="lz${id}"><svg data-g="${id}" data-fijo id="g-${id}" role="img" tabindex="0" aria-label="${esc(alt)}" height="${h}"></svg><output class="tip" data-fijo id="t-${id}" hidden></output></div>`;
const TXT = 'font-size="13" fill="var(--sub)"';
function dibujaG(s) {
  const id = s.dataset.g, d = GD[id], w = s.clientWidth, h = +s.getAttribute('height'); if (!d || !w) return; const nueva = !vistas.has(id) && !quieto; vistas.add(id); let o = '', X, L, n;
  if (id === 'peso' || id === 'pesoA') {
    L = d.P; n = L.length; const a = L[0].d, sin = (d.no || []).filter(x => x.d >= a), fin = sin.length && sin[sin.length - 1].d > L[n - 1].d ? sin[sin.length - 1].d : L[n - 1].d, D = Math.max(1, entre(a, fin)), kr = L.concat(sin).map(x => x.k), mt = d.m && d.m > Math.min(...kr) - 5 && d.m < Math.max(...kr) + 5 ? d.m : 0, ks = mt ? kr.concat(mt) : kr, lo = Math.floor(Math.min(...ks) - .3), hi = Math.ceil(Math.max(...ks) + .3), pa = hi - lo > 6 ? Math.ceil((hi - lo) / 4) : hi - lo > 3 ? 1 : hi - lo > 1 ? 1 : .5, Y = k => 14 + (hi - k) / (hi - lo) * (h - 46); X = i => 38 + entre(a, L[i].d) / D * (w - 52);
    for (let k = lo; k <= hi + .01; k += pa) o += `<path d="M38 ${Y(k)}H${w - 4}" stroke="var(--line)"/><text x="30" y="${Y(k) + 4}" text-anchor="end" ${TXT}>${deci(k)}</text>`;
    if (mt) o += `<path d="M38 ${Y(mt)}H${w - 4}" stroke="var(--ok)" stroke-width="2" stroke-dasharray="6 4"/><rect x="${w - 4 - 66}" y="${Y(mt) - 21}" width="66" height="17" rx="6" fill="var(--bg)"/><text x="${w - 10}" y="${Y(mt) - 8}" text-anchor="end" font-size="13" font-weight="700" fill="var(--ink)">Meta ${deci(mt)}</text>`;
    const t = d.t; if (t.listo) { const i0 = t.desde < a ? a : t.desde, y = f => Y(t.a + t.b * entre(t.desde, f)), x = f => 38 + entre(a, f) / D * (w - 52); if (entre(i0, L[n - 1].d) > 3) o += `<path d="M${x(i0)} ${y(i0)}L${x(L[n - 1].d)} ${y(L[n - 1].d)}" stroke="var(--maiz)" stroke-width="8" stroke-linecap="round" opacity=".75"/>`; }
    o += `<path ${nueva ? 'class="traza"' : ''} pathLength="1" d="${L.map((x, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(x.k).toFixed(1)).join('')}" fill="none" stroke="var(--g-peso)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>` + L.map((x, i) => n < 16 || i === n - 1 || !i ? `<circle cx="${X(i)}" cy="${Y(x.k)}" r="4.500" fill="var(--g-peso)" stroke="var(--bg)" stroke-width="2"/>` : '').join('') + sin.map(x => `<circle cx="${38 + entre(a, x.d) / D * (w - 52)}" cy="${Y(x.k)}" r="4" fill="var(--bg)" stroke="var(--g-peso)" stroke-width="2"/>`).join('') + `<g class="cur" hidden><path stroke="var(--sub)" d="M0 10V${h - 32}"/><circle r="6" fill="var(--g-peso)" stroke="var(--bg)" stroke-width="2"/></g><text x="38" y="${h - 8}" ${TXT}>${fM(a)}</text><text x="${w - 4}" y="${h - 8}" text-anchor="end" ${TXT}>${fM(fin)}</text>`;
    s._g = { n, X, y: i => Y(L[i].k), txt: i => [`${deci(L[i].k)} kg`, fD(L[i].d)] };
  } else {
    L = d.cols; n = L.length; const mx = Math.max(d.ref * 1.12, ...L.map(x => x[d.key])), pa = d.pasos, top = Math.ceil(mx / pa) * pa, x0 = id === 'kcal' ? 46 : 26, B = (w - x0 - 4) / n, an = Math.min(24, Math.max(3, B - 2)), Y = v => 16 + (1 - v / top) * (h - 46), y0 = Y(0); X = i => x0 + B * (i + .5);
    for (let v = 0; v <= top; v += pa) o += `<path d="M${x0} ${Y(v)}H${w - 4}" stroke="var(--line)"/><text x="${x0 - 8}" y="${Y(v) + 4}" text-anchor="end" ${TXT}>${N(v)}</text>`;
    L.forEach((x, i) => { const v = x[d.key], c = X(i), r = Math.min(4, an / 2); if (x.l && id === 'kcal') o += `<circle data-i="${i}" cx="${c}" cy="${y0 - 7}" r="${Math.min(5, an / 2 + 1)}" fill="var(--maiz)"/>`; else if (v > 0) { const y = Math.min(Y(v), y0 - r); o += `<path data-i="${i}" class="cl${nueva ? ' nva' : ''}" style="--d:${(i / n * .45).toFixed(2)}s;transform-origin:0 ${y0}px" d="M${c - an / 2} ${y0}V${y + r}q0-${r} ${r}-${r}h${an - 2 * r}q${r} 0 ${r} ${r}V${y0}Z" fill="${d.col}"/>`; } });
    const yr = Y(d.ref), et = id === 'kcal' ? `${d.u}: ${N(d.ref)}` : d.u, lw = et.length * 6.9 + 12; o += `<path d="M${x0} ${yr}H${w - 4}" stroke="var(--sub)" stroke-width="1.500" stroke-dasharray="6 4"/><rect x="${w - 4 - lw}" y="${yr - 20}" width="${lw}" height="17" rx="6" fill="var(--bg)"/><text x="${w - 10}" y="${yr - 7}" text-anchor="end" font-size="13" font-weight="600" fill="var(--ink)">${et}</text>`;
    const m = L.findIndex(x => x.f === d.mejor); if (m >= 0) { const v = L[m][d.key]; o += `<text x="${lim(X(m), x0 + 8, w - 14)}" y="${Y(v) - 5}" text-anchor="middle" font-size="14" font-weight="700" fill="var(--ink)" paint-order="stroke" stroke="var(--bg)" stroke-width="4">${v}</text>`; }
    if (n <= 7) L.forEach((x, i) => { o += `<text x="${X(i)}" y="${h - 8}" text-anchor="middle" ${TXT}>${DIAS[aFecha(x.f).getDay()].slice(0, 3)}</text>`; }); else { const q = Math.floor(n / 2); [[0, 'start', x0], [q, 'middle', X(q)], [n - 1, 'end', w - 4]].forEach(([i, a, x]) => { o += `<text x="${x}" y="${h - 8}" text-anchor="${a}" ${TXT}>${fM(L[i].f)}</text>`; }); }
    s._g = { n, X, y: i => L[i][d.key] ? Y(L[i][d.key]) : y0, txt: i => [L[i][d.key] || L[i].l ? d.dice(L[i]) : 'Sin datos', (L[i].sem ? 'semana del ' : '') + (L[i].sem ? fM(L[i].f) : fD(L[i].f))] };
  }
  s.innerHTML = o; s._i = -1; $('#t-' + id).hidden = true;
}
function senala(s, i) {
  const g = s._g, tp = $('#t-' + s.dataset.g); if (!g || !tp) return; s._i = i; s.querySelectorAll('.act').forEach(e => e.classList.remove('act')); const cur = s.querySelector('.cur'); s.classList.toggle('ap', i >= 0);
  if (i < 0) { tp.hidden = true; if (cur) cur.setAttribute('hidden', ''); return; } const [a, b] = g.txt(i), x = g.X(i), e = s.querySelector(`[data-i="${i}"]`); if (e) e.classList.add('act');
  if (cur) { cur.removeAttribute('hidden'); cur.setAttribute('transform', `translate(${x} 0)`); cur.querySelector('circle').setAttribute('cy', g.y(i)); }
  tp.hidden = false; tp.replaceChildren(Object.assign(document.createElement('b'), { textContent: a }), Object.assign(document.createElement('span'), { textContent: b })); tp.style.left = lim(x - tp.offsetWidth / 2, 0, s.clientWidth - tp.offsetWidth) + 'px'; tp.style.top = Math.max(-14, g.y(i) - tp.offsetHeight - 12) + 'px';
}
const apunta = e => { const s = e.target.closest && e.target.closest('.lz svg'); if (!s || !s._g) return s; const x = e.clientX - s.getBoundingClientRect().left, g = s._g; let m = 0; for (let i = 1; i < g.n; i++) if (Math.abs(g.X(i) - x) < Math.abs(g.X(m) - x)) m = i; if (m !== s._i) senala(s, m); return s; };
vista.addEventListener('pointermove', apunta); vista.addEventListener('pointerdown', e => { const s = apunta(e); vista.querySelectorAll('.lz svg').forEach(o => o !== s && o._i >= 0 && senala(o, -1)); });
vista.addEventListener('pointerout', e => { const s = e.target.closest && e.target.closest('.lz svg'); if (s && e.pointerType === 'mouse' && !s.contains(e.relatedTarget)) senala(s, -1); });
vista.addEventListener('keydown', e => { const s = e.target.closest && e.target.closest('.lz svg'); if (!s || !s._g || !/^Arrow(Left|Right)$/.test(e.key)) return; e.preventDefault(); senala(s, lim(s._i < 0 ? s._g.n - 1 : s._i + (e.key === 'ArrowRight' ? 1 : -1), 0, s._g.n - 1)); });
vista.addEventListener('focusout', e => { const s = e.target.closest && e.target.closest('.lz svg'); if (s) senala(s, -1); });
function abreHab(id) {
  const { core: c, days: ds } = datosE(), h = estadisticas(c, ds, hoy, ER).H.find(x => x.id === id), [n, , u] = HAB[id], falta = h.ref - h.v, m = falta > h.ref * .05 && id !== 'agua' ? tapaHueco(c, id, falta) : null, musc = /musculo|recomp/.test(rumbo(c, hoy).r);
  const T = {
    vf: `<p>Lo recomendado es <b>al menos 400 g al día</b>.</p><p>Cada 200 g más al día se relacionan con cerca de 8% menos riesgo de enfermedades del corazón y los vasos. El beneficio sigue hasta unos 800 g.</p><p class="s">La papa y otros tubérculos no cuentan.</p>`,
    fib: `<p>Lo recomendado son <b>al menos 25 g al día</b>.</p><p>Quienes comen más fibra tienen entre 15 y 30% menos muertes, infartos, derrames, diabetes tipo 2 y cáncer de colon que quienes comen menos. El mayor beneficio aparece entre 25 y 29 g.</p><p class="s">Súbela poco a poco y con agua para evitar molestias. Solo cuento la fibra de los alimentos de la lista, no la de tus fotos.</p>`,
    pro: `<p>Tu meta promedio es de <b>${N(h.ref)} g al día</b>, calculada con tu peso y tu objetivo.</p><p>${musc ? 'Con entrenamiento de fuerza' : 'Si haces ejercicio de fuerza'}, comer suficiente proteína suma músculo. El beneficio llega hasta unos 1.6 g por kilo de peso, que en tu caso son ${N(pesoHoy(c) * 1.6)} g; pasar de ahí casi no agrega.</p>`,
    agua: `<p>Tu meta son <b>${litM()} litros al día</b>, o ${vM()} vasos.</p><p>Perder cerca del 2% de tu peso en agua ya afecta la atención y la memoria inmediata.</p><p class="s">Si tienes una enfermedad del riñón o del corazón, sigue la cantidad que te dio tu médico.</p>`
  }[id];
  abre(n, `<div class="pila" style="gap:8px"><div><span class="num gran">${u(h.v)}</span> <span>al día, de ${u(h.ref)}</span></div>${barra(h.v, h.ref, 'hs' + id)}${h.cam != null && Math.abs(h.cam) > h.ref * .02 ? `<p>${h.cam > 0 ? 'Subiste' : 'Bajaste'} <b>${u(Math.abs(h.cam))}</b> frente a los ${ER} días anteriores.</p>` : ''}</div><div class="pila"><h3>Cómo influye en tu salud</h3>${T}</div>${id === 'agua' && falta > 100 ? `<div class="pila"><h3>Cómo llegar</h3><p>Te faltan <b>${vasos(Math.ceil(falta / 250))}</b> al día. Prueba con uno al despertar y uno antes de cada comida.</p></div>` : ''}${m && m.l && m.l.length ? `<div class="pila"><h3>${m.casa ? 'Con lo que tienes en casa' : 'Cómo llegar'}</h3><p>Te faltan ${u(falta)} al día. Esto ayuda:</p>${fichas(m.l)}</div>` : ''}`, btn('cierra', 'Entendido'));
}
function abreVida() { const V = vida(datosE().core, datosE().days, hoy); abre('Todo lo que has comido', `<p class="s">Desde el ${fL(V.desde)}, de más a menos cantidad.</p><ul class="lista">${V.lista.map(x => `<li class="fila"><span class="dib">${dibE(x)}</span><span class="crece dl2"><b>${esc(x.n)}</b><small>${nd(x.dias)}${comiste(x) !== kilos(x.g) ? `, ${comiste(x)}` : ''}</small></span><b class="nw">${kilos(x.g)}</b></li>`).join('')}</ul>`, btn('cierra', 'Listo')); }
function abreTabla() {
  const { core: c, days: ds } = datosE(), E = estadisticas(c, ds, hoy, ER), P = new Map(c.pesos.map(x => [x.d, x.k])), v = x => x ? x : '–';
  abre('Día por día', `<div class="tab-c"><table><thead><tr><th>Día</th><th>kcal</th><th>Agua</th><th>Verdura y fruta</th><th>Peso</th></tr></thead><tbody>${E.fs.slice().reverse().filter(f => ds[f] || P.has(f)).slice(0, 180).map(f => { const d = ds[f] || {}; return `<tr><th>${f === hoy ? 'Hoy' : fM(f)}</th><td>${esLibreD(d) ? 'Libre' : v(totDia(d).k && N(totDia(d).k))}</td><td>${d.agua ? litros(d.agua / 4) : '–'}</td><td>${v(gCat(c, d, 'ver', 'fru') && N(gCat(c, d, 'ver', 'fru')) + ' g')}</td><td>${P.has(f) ? deci(P.get(f)) + ' kg' : '–'}</td></tr>`; }).join('')}</tbody></table></div>`, btn('cierra', 'Listo'));
}
const esLibreD = diaLibre;
const resumenE = () => { const E = estadisticas(core, days, hoy, 30); if (E.conC < 3) return ''; return ` Últimos 30 días: ${E.hechos.map(h => `${HAB[h.id][0]} ${HAB[h.id][2](h.v)} al día (referencia ${HAB[h.id][2](h.ref)})`).join('; ')}. Lo que más come: ${E.rank.slice(0, 3).map(x => x.n).join(', ')}.${E.agua.top[0] ? ` Su mejor día de agua: ${fL(E.agua.top[0].f)}, ${vasos(E.agua.top[0].v)}.` : ''} Total registrado: ${kilos(E.V.g)} de comida.`; };

function vYo() {
  const p = core.perfil, g = G(), T = meta(core, hoy, dia(hoy)), kg = pesoHoy(core);
  const tabs = `<div class="fijas">${seg('vy', [['perfil', 'Perfil'], ['progreso', 'Estadísticas'], ['logros', 'Logros']], VY)}</div>`;
  if (VY === 'progreso') return vStats(tabs);
  const cab = `<section class="hero"><div class="fila"><div class="crece"><h1>${esc(p.nombre || 'Tu perfil')}</h1><p style="margin:4px 0 8px">Nivel ${g.niv}, ${N(g.xp)} puntos</p>${barra((g.xp - g.base) / (g.sig - g.base), 1, 'niv')}<p class="s" style="margin-top:6px">Faltan ${N(g.sig - g.xp)} puntos para el nivel ${g.niv + 1}</p></div><button data-a="mimo" data-fijo data-k="np${g.etapa}${kRopa()}" class="np" aria-label="Numi">${numiYo(g.etapa, { vivo: 1 })}</button></div></section><div class="cont">${tabs}`;
  if (VY === 'perfil') {
    const f = (i, t, v, s) => `<li style="padding:4px 0"><button class="fila" data-a="edita" data-v="${s}" style="width:100%;min-height:58px;text-align:start"><span class="dib" style="display:grid;place-items:center;color:var(--jt);flex:none">${ic(i).replace('<svg', '<svg style="width:23px;height:23px"')}</span><span class="crece"><b>${t}</b><small class="una-linea">${v}</small></span>${ic('der').replace('<svg', '<svg style="width:20px;flex:none"')}</button></li>`;
    const dd = [1, 2, 3, 4, 5, 6, 0].filter(d => (p.semana[d] || []).length), nota = rumbo(core, hoy).nota;
    return cab + `<section class="tarj"><div class="datos">${[[kg, 'kg', 'Peso'], [p.alt, 'cm', 'Estatura'], [edadHoy(p, hoy), 'años', 'Edad']].map(([v, u, n]) => `<button data-a="edita" data-v="cuerpo"><span class="num">${v}<span style="font-size:15px"> ${u}</span></span><small>${n}</small></button>`).join('')}</div></section>${tarjObj()}${(e => e ? `<section class="tarj" data-k="estr">${e}</section>` : '')(estrategia(core))}
    <section class="tarj"><h3>Tu meta de hoy: ${N(T.k)} kcal</h3><p class="mac"><span style="--c:var(--prot)">${T.p} g proteína</span><span style="--c:var(--carb)">${T.h} g carbos</span><span style="--c:var(--gra)">${T.f} g grasa</span></p><p class="s">${T.ses.length ? `Incluye ${N(T.gasto)} kcal por tu entrenamiento.` : 'Los días de entreno suben los carbohidratos.'}${core.adj && !aprende() ? ` Tu ajuste acumulado es de ${core.adj > 0 ? '+' : ''}${core.adj} kcal.` : ''}</p>${nota ? `<p><b>${nota}</b></p>` : ''}${btn('comoC', 'Cómo lo calculo', 'b o')}</section>
    <section class="tarj" data-k="modo"><h2>¿De dónde sale tu meta?</h2><div class="pila" style="gap:8px">${[['formula', 'Con la fórmula', 'Cálculo general con tu peso, estatura, edad y entrenamiento'], ['aprende', 'Aprende de mí', 'Tu peso en ayunas y lo que comes dicen cuánto gastas tú']].map(([v, t, s]) => `<button class="opc" data-a="modo" data-v="${v}" aria-pressed="${(core.modo || 'formula') === v}"><b>${t}</b><small>${s}</small></button>`).join('')}</div>${aprende() ? `<p class="s">${esc(estadoA())}.</p>${btn('aprende', 'Ver qué aprendí de ti', 'b o')}` : ''}</section>
    <section class="tarj" data-k="look"><h2>Apariencia</h2>${looks()}</section>
    <section class="tarj" style="padding-block:8px"><ul class="lista">${f('percha', 'Tu Numi', 'Ropa, forma de hablar y silencio', 'numi')}${pesoSano(p, hoy) ? f('bascula', 'Objetivo de peso', p.emb ? 'Embarazo o lactancia' : !p.obj ? 'Sin elegir' : p.obj === 'mantener' ? 'Mantenerme' : `${p.obj === 'bajar' ? 'Bajar' : 'Subir'} a ${deci(p.pmeta)} kg`, 'objetivo') : ''}${f('meta', 'Otros objetivos', esc([...p.metas.map(m => METAS[m]), p.metaOtra].filter(Boolean).join(', ') || 'Sin elegir'), 'metas')}${f('pesa', 'Tus rutinas', dd.length ? [...new Set(Object.values(p.semana).flat().map(x => x.t))].map(t => `${esc(t)}: ${diasT(p.semana, t).map(d => DIAS[d].slice(0, 3).toLowerCase()).join(', ')}`).join('<br>') : 'Sin entrenamientos', 'entreno')}${f('plan', 'Semana al detalle', 'Por si un día es distinto', 'semana')}${f('escudo', 'Alergias', esc(alerTxt() || 'Sin alergias registradas'), 'alergias')}${f('cocina', 'Alimentación', `${p.comidas} comidas al día. ${esc(restr() === 'ninguna' ? 'Sin restricciones' : restr())}`, 'dieta')}</ul></section>
    <p class="s">Numi orienta, no diagnostica. Los valores de cada alimento son promedios: la marca y la receta los cambian un poco. Si tienes una enfermedad, estás embarazada o lactando, o la comida te genera angustia, sigue el plan de tu médico o nutriólogo.</p>

    <section class="tarj" style="padding-block:8px"><ul class="lista">${MOV && MOV.abierta ? renglon('ia', 'foto', 'Cámara e IA', MOV.google.lista ? 'Con tu cuenta de Google' : MOV.servidor ? 'Lista, sin cuenta' : 'Conéctala una vez para usarla') : ''}${renglon('respalda', 'plan', 'Guardar un respaldo', 'Un archivo con todo, por si cambias de teléfono')}${renglon('restaura', 'cambia', 'Restaurar un respaldo', 'Reemplaza lo que hay en este teléfono')}${renglon('privado', 'escudo', 'Aviso de privacidad', 'Qué se guarda y dónde')}</ul><input id="rfile" data-i="rfile" type="file" accept="application/json,.json" hidden></section>
    <div class="fila wrap">${btn('descubre', 'Descubrir a Numi', 'b o')}${core.iaOk ? btn('iaNo', 'Quitar permiso de IA', 'b o') : ''}${btn('borra', 'Borrar todo', 'x', 'style="padding:0 12px"')}</div></div>`;
  }
  return cab + `<section class="tarj"><div><h2>${g.racha.n ? `${g.racha.n} ${g.racha.n === 1 ? 'día seguido' : 'días seguidos'}` : 'Tu racha empieza hoy'}</h2><p class="s">Tu mejor racha: ${g.racha.max}. Un día libre también cuenta.</p></div>${camino(g)}${btn('racha', 'Ver mi bonsái', 'b o')}</section>
  <section class="tarj"><h2>Misiones de la semana</h2>${mis(g)}</section><section class="tarj"><h2>Insignias</h2><div class="ins">${g.insignias.map(x => `<div class="${x.ok ? 'ok' : ''}"><h3>${x.n}</h3><small>${x.d}</small></div>`).join('')}</div></section></div>`;
}

const vigila = new ResizeObserver(l => l.forEach(x => dibujaG(x.target)));

/* ---------- teléfono: recordatorios, respaldo y privacidad ---------- */
let resD = null;
const RECS = { peso: ['bascula', 'Pesarte en ayunas', 'Lunes, miércoles y viernes', '07:30', [2, 4, 6]], comida: ['cocina', 'Anotar tu cena', 'Todos los días', '21:00', null], agua: ['gota', 'Tomar agua', 'Todos los días', '13:00', null] };
const RECT = { peso: ['Antes de desayunar, pésate', 'En ayunas y después de ir al baño. Te toma 10 segundos.'], comida: ['¿Qué cenaste?', 'Anótalo en un toque y tu racha sigue.'], agua: ['Un vaso de agua', 'Tómatelo ahora y regístralo.'] };
const listaRec = () => Object.entries(core.rec || {}).filter(([k, r]) => r.on && RECS[k]).map(([k, r]) => ({ k, h: r.h || RECS[k][3], dias: RECS[k][4], t: RECT[k][0], s: RECT[k][1] }));
const pintaRec = () => MOV.recordatorios(listaRec()).catch(() => { });
const tarjRec = () => `<section class="tarj"><h2>Recordatorios</h2><p class="s">Los manda tu teléfono. No necesitan internet.</p>${Object.entries(RECS).map(([k, [i, t, s, h]]) => { const r = (core.rec || {})[k] || {}; return `<div class="rec" data-k="rec${k}"><button class="fila sw" data-a="rec" data-v="${k}" role="switch" aria-checked="${!!r.on}"><span class="ico">${ic(i)}</span><span class="crece"><b>${t}</b><small>${s}</small></span><i></i></button>${r.on ? `<label class="fila entre">Hora<input type="time" data-i="rech" data-v="${k}" value="${r.h || h}" aria-label="Hora para ${t.toLowerCase()}"></label>` : ''}</div>`; }).join('')}</section>`;
async function cambiaRec(k) {
  const r = (core.rec || {})[k] || {}, on = !r.on; if (on && !(await MOV.permisoAvisos())) return aviso('Activa las notificaciones de la app en los ajustes de tu teléfono');
  core.rec = { ...core.rec, [k]: { h: r.h || RECS[k][3], on } }; guarda(); await pintaRec(); mantiene(); aviso(on ? `Te aviso a las ${core.rec[k].h}` : 'Recordatorio apagado');
}
function horaRec(k, h) { if (!/^\d\d:\d\d$/.test(h)) return; core.rec = { ...core.rec, [k]: { ...(core.rec || {})[k], on: true, h } }; guarda(); pintaRec(); }
const abrePriv = async () => { const t = await fetch('privacidad.html').then(r => r.text()).catch(() => ''); abre('Aviso de privacidad', `<div class="pila priv">${(t.match(/<main>([\s\S]*)<\/main>/) || [])[1] || '<p>No se pudo abrir.</p>'}</div>`, btn('cierra', 'Listo')); };

/* ---------- formularios del perfil: bienvenida y edición ---------- */
let D = null, ob = 0;
const nuevoPerfil = () => ({ nombre: '', sexo: 'x', edad: 25, alt: 168, peso: 68, act: 'sentado', metas: [], metaOtra: '', tipos: [], dias: [], veces: 1, min: 60, dieta: [], dietaOtra: '', evita: [], alerG: [], alerF: [], comidas: 4, semana: {}, obj: null, pmeta: null, emb: 0 });
const regla = (k, t, a, b, s, u) => `<div><div class="fila entre"><label for="d${k}">${t}</label><div class="fila"><input class="gr" id="d${k}" data-i="dnum" data-v="${k}" type="number" inputmode="decimal" min="${a}" max="${b}" step="${s}" value="${esc(D[k])}"><span style="width:38px">${u}</span></div></div><input type="range" data-i="dnum" data-v="${k}" min="${a}" max="${b}" step="${s}" value="${esc(D[k])}" aria-label="${t}"></div>`;
const multi = (k, ops) => `<div class="chips">${ops.map(([v, t]) => chip('dm', k + ':' + v, t, D[k].includes(v))).join('')}</div>`;
const SEC = {
  cuerpo: () => `<label for="dnombre">¿Cómo te llamas?<input id="dnombre" data-i="dtxt" data-v="nombre" maxlength="24" autocomplete="given-name" value="${esc(D.nombre)}"></label>${regla('alt', 'Estatura', 120, 215, 1, 'cm')}${regla('peso', 'Peso, de preferencia en ayunas', 30, 200, .5, 'kg')}${regla('edad', 'Edad', 18, 95, 1, 'años')}<div class="pila"><b>Fórmula para tu gasto y tu meta de agua</b>${seg('d1', [['sexo:h', 'Hombre'], ['sexo:m', 'Mujer'], ['sexo:x', 'Promedio']], 'sexo:' + D.sexo)}</div>`,
  objetivo: () => {
    const p = DD(), S = pesoSano(p, hoy), kg = D.peso;
    if (!S) return `<div class="alerta sua">${ic('brote')}<div>Tu cuerpo todavía está creciendo, así que no te pongo un peso meta. Calculo lo que necesitas para crecer, estudiar y entrenar.</div></div><p>Si te preocupa tu peso, platícalo con tu familia y con un médico o nutriólogo.</p>`;
    const mv = D.obj && D.obj !== 'mantener' && !D.emb && sugiere(p, kg, hoy) != null, [mi, mx] = D.obj === 'bajar' ? [Math.min(S.lo, kg - 1), kg - .5] : [kg + .5, Math.min(250, Math.max(S.tope + 5, Math.ceil(kg * 1.2)))];
    const emb = D.sexo !== 'h' && D.edad < 56 ? `<div class="chips">${chip('dEmb', '', 'Estoy embarazada o lactando', D.emb)}</div>` : ''; return `${D.emb ? emb : ''}${D.emb ? `<div class="alerta sua">${ic('escudo')}<div>Ahora no es momento de cambiar tu peso. Te ayudo a comer bien, y la cantidad te la da tu médico o nutriólogo.</div></div>`
      : `<div class="pila" style="gap:8px">${Object.entries(OBJ).map(([k, [t, s]]) => `<button class="opc" data-a="dObj" data-v="${k}" aria-pressed="${D.obj === k}"><b>${t}</b><small>${s}</small></button>`).join('')}</div>${emb}${D.obj === 'subir' ? `<div class="pila" style="gap:8px"><b>¿Qué quieres subir?</b>${seg('dMus', [['1', 'Más músculo'], ['0', 'Peso en general']], D.metas.includes('musculo') ? '1' : '0')}</div>` : ''}<div id="vesc">${escalaP(p, kg, S)}</div>${mv ? regla('pmeta', 'Peso al que quieres llegar', mi, mx, .5, 'kg') : ''}<div id="vmet">${veredicto(p, kg)}</div><div id="vtie">${mv ? tiempo(p, kg) : ''}</div><div id="vrit">${mv ? ritmoV(p, kg) : ''}</div><div id="vest">${D.obj ? estrategia(deD()) : ''}</div>`}`;
  },
  metas: () => `<p class="s">Elige todos los que quieras.</p>${multi('metas', Object.entries(METAS).filter(([k]) => D.edad < 18 ? k !== 'grasa' : !['grasa', 'mantener', D.obj === 'subir' ? 'musculo' : ''].includes(k)))}<label for="dmo">¿Otro objetivo?<input id="dmo" data-i="dtxt" data-v="metaOtra" maxlength="80" value="${esc(D.metaOtra)}" placeholder="Escríbelo con tus palabras"></label>${D.metas.length ? estrategia(deD()) : ''}`,
  entreno: () => `<div class="pila"><b>Tu día sin contar el ejercicio</b><div class="chips">${Object.entries(ACT).map(([v, t]) => chip('d1', 'act:' + v, t, D.act === v)).join('')}</div></div><div class="pila"><b>¿Qué entrenas?</b><p class="s">Marca todas las que haces, o ninguna. Cada una lleva sus días y sus minutos. Cuenta solo el tiempo activo, sin pausas largas.</p>${multi('tipos', [...new Set([...Object.keys(ENTRENOS), ...D.tipos])].map(x => [x, x]))}<div class="fila"><input id="dotro" placeholder="Otro entrenamiento" maxlength="24" aria-label="Otro entrenamiento">${btn('dOtro', 'Agregar', 'b o')}</div></div>
    ${D.tipos.map(rutina).join('')}${D.tipos.length ? `<div id="rsem">${semanaK()}</div>` : ''}`,
  dieta: () => `<div class="pila"><b>¿Cómo comes?</b><p class="s">Marca todo lo que aplique.</p>${multi('dieta', Object.entries(DIETAS))}<input id="ddo" data-i="dtxt" data-v="dietaOtra" maxlength="100" placeholder="Algo más, como kosher o bajo en sal" aria-label="Otra restricción" value="${esc(D.dietaOtra)}"></div>${core.perfil ? '' : `<div class="pila"><b>¿Alergias?</b>${btn('alergias', ic('escudo') + ((D.alerG || []).length + (D.alerF || []).length ? 'Alergias marcadas: ' + ((D.alerG || []).length + (D.alerF || []).length) : 'Tengo alergias'), 'b o t')}</div>`}<div class="pila"><b>Lo que no te gusta</b><div class="chips">${D.evita.map(i => buscaId(core, i)).filter(Boolean).map(f => chip('dEvita', f.id, f.n + '  ×', true)).join('')}</div><input id="dev" data-i="dev" type="search" placeholder="Busca lo que quieras evitar" aria-label="Buscar alimento que no te gusta" autocomplete="off"><div class="chips" id="devl"></div></div><div class="pila"><b>¿Cuántas comidas al día?</b>${seg('d1', [['comidas:3', '3'], ['comidas:4', '4'], ['comidas:5', '5']], 'comidas:' + D.comidas)}</div>`,
  semana: () => [1, 2, 3, 4, 5, 6, 0].map(d => { const s = D.semana[d] || [], T = [...new Set([...D.tipos, ...Object.keys(ENTRENOS), ...s.map(x => x.t)])]; return `<div class="pila" style="gap:8px"><h3>${DIAS[d]}</h3>${seg('dSes', [[d + ':0', 'Descanso'], [d + ':1', '1'], [d + ':2', '2'], [d + ':3', '3']], d + ':' + s.length)}${s.map((x, i) => `<div class="fila"><select id="st${d}${i}" data-i="dst" data-v="${d}:${i}" aria-label="Entrenamiento ${i + 1} del ${DIAS[d]}">${T.map(t => `<option ${t === x.t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select><input class="gr" id="sm${d}${i}" data-i="dsm" data-v="${d}:${i}" type="number" inputmode="numeric" min="5" max="300" value="${esc(x.min)}" aria-label="Minutos"><span>min</span></div>`).join('')}</div>`; }).join('')
};
const TSEC = { cuerpo: 'Tus medidas', objetivo: 'Tu objetivo', metas: '¿Qué más quieres lograr?', entreno: 'Tus rutinas', dieta: 'Tu alimentación', semana: 'Tu semana de entrenamiento' }, PASOS = ['cuerpo', 'objetivo', 'metas', 'entreno', 'dieta'];
let sec = null;
const ORDS = [1, 2, 3, 4, 5, 6, 0], diasT = (sem, t) => ORDS.filter(d => (sem[d] || []).some(x => x.t === t)), minT = t => (D.mins || {})[t] || minDe(D.semana, t);
const cuentaT = t => { const n = Object.values(D.semana).flat().filter(x => x.t === t).length, k = kcSes({ t, min: minT(t) }, D.peso); return n ? `Unas ${N(k)} kcal cada vez, ${n} ${n === 1 ? 'vez' : 'veces'} por semana.` : 'Elige los días para que la cuente.'; };
// una rutina por actividad
const rutina = t => { const l = diasT(D.semana, t), m = minT(t); return `<div class="opcr pila" data-k="rt-${esc(t)}"><h3>${esc(t)}</h3><div class="pila" style="gap:6px"><span class="s">¿Qué días?</span><div class="sem7">${ORDS.map(d => `<button data-a="rDia" data-v="${d}:${esc(t)}" aria-pressed="${l.includes(d)}" aria-label="${esc(t)}, ${DIAS[d]}">${DIAS[d].slice(0, 2)}</button>`).join('')}</div></div><div class="pila" style="gap:6px"><span class="s">¿Cuánto dura?</span><div class="fila dura"><button class="x r" data-a="rMin" data-v="-15:${esc(t)}" aria-label="15 minutos menos de ${esc(t)}">${ic('menos')}</button><input class="gr" data-i="rmin" data-v="${esc(t)}" type="number" inputmode="numeric" min="5" max="300" value="${m}" aria-label="Minutos de ${esc(t)}"><span>min</span><button class="x r" data-a="rMin" data-v="15:${esc(t)}" aria-label="15 minutos más de ${esc(t)}">${ic('mas')}</button></div></div><p class="s" data-ct="${esc(t)}">${cuentaT(t)}</p></div>`; };
// cómo queda la meta de cada día, ya con el objetivo
const semanaK = () => { const c = JSON.parse(JSON.stringify({ ...core, perfil: { ...DD(), semana: D.semana }, pesos: core.perfil ? core.pesos : [{ d: hoy, k: D.peso }] })); ponRitmo(c, hoy); const f0 = lunesDe(hoy), o = c.perfil.obj, sm = seMueve(c, hoy); return `<div class="pila" style="gap:6px"><h3>Así queda tu semana</h3><p class="s">${sm ? `Ya cuenta tu objetivo de ${o === 'bajar' ? 'bajar' : 'subir'} de peso. ` : ''}Los días que entrenas más, comes más.</p><ul class="lista">${ORDS.map((d, i) => { const S = D.semana[d] || [], T = meta(c, mas(f0, i), null); return `<li class="fila entre" style="padding:7px 0"><span class="crece"><b style="font-weight:600">${DIAS[d]}</b><br><small>${S.length ? S.map(x => `${esc(x.t)} ${N(x.min)} min`).join(' y aparte ') : 'Descanso'}</small></span><b class="num" style="flex:none">${N(T.k)} kcal</b></li>`; }).join('')}</ul></div>`; };
const ponMin = (t, m) => { m = lim(Math.round(m), 5, 300); D.mins = { ...D.mins, [t]: m }; Object.values(D.semana).flat().forEach(x => { if (x.t === t) x.min = m; }); };
function vBienvenida() {
  const s = PASOS[ob];
  return `<section class="hero" style="padding-top:22px"><div class="fila"><div class="crece"><h1>${ob ? TSEC[s] : 'Hola, soy Numi'}</h1><p style="margin-top:6px">${['Cinco pasos y te digo cuánto comer, con gramos.', D.edad < 18 ? 'Primero lo que tu cuerpo necesita.' : 'Dime a qué peso quieres llegar y en cuánto tiempo. Vemos juntos qué es viable.', 'Puedes combinar varios.', 'Los días que entrenas comes más. Aquí lo calculo.', 'Para no sugerirte nada que no puedas o no quieras comer.'][ob]}</p></div><div style="width:112px;flex:none">${semilla(ob)}</div></div><div style="margin-top:12px">${barra(ob + 1, PASOS.length, 'ob')}</div></section><div class="cont" style="min-height:calc(100dvh - 150px);align-content:start"><section class="tarj pila g" style="width:min(640px,100%);justify-self:center">${SEC[s]()}<div class="fila">${ob ? btn('obAtras', 'Atrás', 'b o') : ''}${btn('obSig', ob === PASOS.length - 1 ? 'Ver mi meta' : 'Siguiente', 'b crece')}</div></section></div>`;
}

// siempre con la edad ya calculada, para no sumarla dos veces
const DD = () => ({ ...D, edadF: hoy });
const rit = r => r < .95 ? `${Math.max(50, Math.round(r * 20) * 50)} g` : `${(Math.round(r * 10) / 10).toLocaleString('es-MX')} kg`; // kilos por semana, en gramos si es menos de uno
const tieTxt = s => { if (s < 9) return `${s} ${s === 1 ? 'semana' : 'semanas'}`; const m = Math.round(s / 4.345 * 2) / 2, e = Math.floor(m), a = Math.floor(e / 12), r = e % 12; return a && m >= 24 ? `${a} años${r ? ` y ${r} ${r === 1 ? 'mes' : 'meses'}` : ''}` : `${e} ${e === 1 ? 'mes' : 'meses'}${m > e ? ' y medio' : ''}`; };
const fechaL = f => { const d = aFecha(f); return `${d.getDate()} de ${MES[d.getMonth()]}${f.slice(0, 4) !== hoy.slice(0, 4) ? ' de ' + f.slice(0, 4) : ''}`; };
const mesL = f => `${MES[aFecha(f).getMonth()]}${f.slice(0, 4) !== hoy.slice(0, 4) ? ' de ' + f.slice(0, 4) : ''}`;
const plazoTxt = z => !z ? '' : z.lento ? 'Con tus datos el cambio sería muy lento. Moverte más ayuda.' : `Vas a unos ${rit(z.ritmo)} por semana. Llegas en unos ${tieTxt(z.sem)}, hacia ${mesL(mas(hoy, z.sem * 7))}, si sigues tu meta casi todos los días.`;
function escalaP(p, kg, S) {
  const x = p.obj && p.obj !== 'mantener' && !p.emb ? p.pmeta : null, L = [S.lo, S.hi, kg, x].filter(Boolean), a = Math.min(...L) - 4, b = Math.max(...L) + 4, q = v => ((v - a) / (b - a) * 100).toFixed(1) + '%';
  return `<div class="esp" role="img" aria-label="Lo saludable va de ${S.lo} a ${S.hi} kilos. Hoy pesas ${kg}.${x ? ` Tu meta es ${x}.` : ''}"><span class="hy" style="left:${q(kg)}">Hoy <b>${deci(kg)}</b></span><i class="ba"><i class="zs" style="left:${q(S.lo)};right:calc(100% - ${q(S.hi)})"></i><i class="ph" style="left:${q(kg)}"></i>${x ? `<i class="pm" style="left:${q(x)}"></i>` : ''}</i>${x ? `<span class="mt2" style="left:${q(x)}">Meta <b>${deci(x)}</b></span>` : ''}</div><p>Para tu estatura y tu edad, lo saludable va de <b>${deci(S.lo)} a ${deci(S.hi)} kg</b>, y tu peso ideal aproximado es de <b>${S.ideal} kg</b>. Es una guía, no una calificación.</p>`;
}
const caja = (c, i, h, t, x = '') => `<div class="ver ${c}" role="status">${ic(i)}<div class="crece"><b>${h}</b><p>${t}</p>${x}</div></div>`;
function veredicto(p, kg) {
  const v = revisaMeta(p, kg, hoy); if (v.c === 'nada') return '';
  return caja(v.c, { ok: 'ok', ojo: 'info', cui: 'amor', num: 'info' }[v.c], v.h, v.t, v.usa && /cui|num/.test(v.c) ? btn('dUsa', `Usar ${deci(v.usa)} kg`, 'b m', `data-v="${v.usa}" style="margin-top:8px"`) : v.otra ? `<div class="fila wrap" style="margin-top:8px">${btn('dObj', 'Mantenerme', 'b m', 'data-v="mantener"')}${btn('dObj', 'Subir poco a poco', 'b m o', 'data-v="subir"')}</div>` : '');
}
/* en cuánto tiempo: lo que quiere la persona contra lo que su cuerpo puede */
const conD = (p, kg) => ({ ...core, perfil: { ...p, semana: p.semana || {}, ritmo: undefined }, pesos: [{ d: hoy, k: kg }] });
const topeT = R => Math.min(260, Math.max(16, Math.ceil(R.rec * 1.7))), semD = R => D.sem || R.rec, tieS = s => `<b class="num">${tieTxt(s)}</b><small>${fechaL(mas(hoy, s * 7))}</small>`;
function tiempo(p, kg) {
  const c = conD(p, kg); if (!seMueve(c, hoy)) return ''; const R = revisaTiempo(c, hoy, D.sem || 999); if (R.lento) return caja('ojo', 'reloj', 'Va a ser despacio', 'Con tus datos no conviene recortar más tu comida. Moverte un poco más cada día te va a ayudar.');
  const t = topeT(R), s = Math.min(t, semD(R)); return `<div class="tie"><label for="dsem">¿En cuánto tiempo quieres llegar?</label><div class="fila entre" id="tval" style="align-items:baseline">${tieS(s)}</div><i class="tz" style="--v:${((R.min - 1) / (t - 1) * 100).toFixed(1)}%"></i><input type="range" id="dsem" data-i="dsem" min="1" max="${t}" step="1" value="${s}" aria-valuetext="${tieTxt(s)}"><div class="fila entre"><small>Muy rápido</small><small>Con calma</small></div></div>`;
}
function ritmoV(p, kg) {
  const c = conD(p, kg); if (!seMueve(c, hoy)) return ''; const baja = p.obj === 'bajar', mus = p.metas.includes('musculo'), R0 = revisaTiempo(c, hoy, 999); if (R0.lento) return ''; const s = semD(R0), R = revisaTiempo(c, hoy, s), v = Math.round(Math.abs(R.viable - kg) * 10) / 10, m = medioKg(kg * (baja ? .95 : 1.05)), pasos = Math.abs(p.pmeta - kg) > kg * .08 ? `<p>Vamos por partes. Primera parada: <b>${deci(m)} kg</b>.</p>` : '', x = `Serían unos ${rit(R.pide)} por semana. `;
  if (R.rap) { const z = plazo({ ...c, perfil: { ...c.perfil, ritmo: baja ? 'max' : R.pide } }, hoy);
    return caja('ojo', 'reloj', 'Es muy poco tiempo', x + (baja ? 'Tan rápido también se pierde músculo y agua, da mucha hambre y el peso suele regresar.' : 'El músculo crece despacio, así que buena parte de ese peso sería grasa.'), `<p>${v < .5 ? `En ${tieTxt(s)} lo viable es un cambio de menos de medio kilo.` : `En ${tieTxt(s)}, lo viable es alrededor de <b>${deci(v)} kg</b>: llegarías a <b>${deci(R.viable)} kg</b>.`}</p><div class="fila wrap" style="margin-top:8px">${btn('dSem', `Darme ${tieTxt(R.rec)}`, 'b m')}${v >= .5 ? btn('dVia', `Meta de ${deci(R.viable)} kg`, 'b m o', `data-v="${R.viable}"`) : ''}</div><p class="s">Si dejas tu fecha, ${baja ? 'voy lo más rápido que tu cuerpo aguanta bien' : 'te sumo hasta donde es razonable'}: unos ${tieTxt(z.sem)}.</p>`); }
  if (s === R.rec) return caja('ok', 'ok', 'Este es el ritmo que te recomiendo', `Unos ${rit(R.pide)} por semana. ${baja ? 'Te deja comer bien, tener energía y conservar tu músculo.' : mus ? 'Le da tiempo a tu músculo de crecer y sube menos grasa.' : 'Subir poco a poco junta menos grasa.'}`, pasos);
  if (s < R.rec) return caja('ok', 'ok', 'Se puede, con constancia', `${x}${baja ? 'Es de lo más rápido que te conviene. Si un día te cuesta, baja el ritmo sin culpa.' : 'Es de lo más rápido que conviene: una parte puede ser grasa.'}`, pasos);
  return caja('ok', 'ok', 'Con calma también se llega', `${x}${baja ? 'Es más fácil de sostener, y eso es lo que cuenta.' : 'Es el paso con menos grasa.'}`, pasos);
}
// deja listo el objetivo o dice qué falta
function cierraObj() {
  const S = pesoSano(DD(), hoy); if (!S || D.emb) { D.obj = null; D.pmeta = null; delete D.pini; delete D.sem; delete D.fin; delete D.ritmo; return true; }
  if (!D.obj) return aviso('Elige qué quieres hacer con tu peso.'), false; const v = revisaMeta(DD(), D.peso, hoy);
  if (/cui|num/.test(v.c)) { if (v.usa) { D.pmeta = v.usa; D.sem = null; } refrescaD(); const e = $('#vmet'); if (e && !v.usa) e.scrollIntoView({ block: 'center', behavior: quieto ? 'auto' : 'smooth' }); return aviso(v.usa ? `Dejé tu meta en ${deci(v.usa)} kg. Revísala y sigue.` : 'Elige una de las opciones para seguir.'), false; }
  D.metas = D.metas.filter(m => m !== 'grasa' && m !== 'mantener'); if (D.obj === 'mantener') { D.pmeta = null; D.sem = null; } const y = core.perfil; if (!y || y.obj !== D.obj || y.pmeta !== D.pmeta || !D.pini) D.pini = { k: D.peso, d: hoy }; if (D.sem) D.fin = mas(hoy, D.sem * 7); return true;
}
// tarjeta con el avance hacia la meta
/* ---------- ¿y si no hago ejercicio? ---------- */
const entrena = () => Object.values((core.perfil || {}).semana || {}).some(x => x && x.length);
const puedeSin = () => { const p = core.perfil; return !!p && p.obj === 'bajar' && !p.emb && !!p.pmeta && !!pesoSano(p, hoy) && !llego(core); };
// los números de la persona como si ningún día entrenara
function sinMov() { const c = { ...core, perfil: { ...core.perfil, semana: {} } }, T = meta(c, hoy, null), z = plazo(c, hoy), dif = Math.round((T.usa - T.k) / 10) * 10; return { k: T.k, usa: Math.round(T.usa / 10) * 10, dif, z: z && !z.lento && dif >= 60 ? z : null }; }
// una balanza: lo que comes contra lo que gasta tu cuerpo aunque descanse
const balanza = x => { const im = (n, a, b, w) => `<image href="img/${n}.webp" x="${a}" y="${b}" width="${w}" height="${w}"/>`, pz = (cx, c, d) => `<g class="pz ${c}"><path class="hilo" d="M${cx} 40 ${cx - 46} 112M${cx} 40 ${cx + 46} 112"/>${d}<path class="charola" d="M${cx - 54} 112h108c-4 19-24 27-54 27s-50-8-54-27Z"/><circle class="perno" cx="${cx}" cy="40" r="5"/></g>`;
  return `<svg class="balz" viewBox="0 0 340 206" role="img" aria-label="Comes ${N(x.k)} calorías y tu cuerpo gasta ${N(x.usa)}"><path class="poste" d="M170 40v136"/><path class="pie-b" d="M126 184c0-10 20-14 44-14s44 4 44 14Z"/><g class="viga"><path d="M66 40h208"/></g>${pz(70, 'sube', im('brocoli', 22, 66, 44) + im('huevo', 74, 68, 42) + im('manzana', 47, 62, 50))}${pz(270, 'baja', semilla(0, '', { gesto: 'feliz', ropa: core.ropa }).replace('<svg ', '<svg x="228" y="34" width="84" height="84" '))}<circle class="tapa" cx="170" cy="40" r="10"/><g class="rot"><text x="70" y="180">${N(x.k)}</text><text class="c" x="70" y="198">comes</text><text x="270" y="180">${N(x.usa)}</text><text class="c" x="270" y="198">gastas</text></g></svg>`; };
function abreSinEj() {
  if (!puedeSin()) return; const x = sinMov(), en = entrena(); core.tips = { ...core.tips, sinej: 1 }; guarda();
  const li = (i, t, d) => `<li>${ic(i)}<span><b>${t}</b><br>${d}</span></li>`;
  abre('¿Y si no hago ejercicio?', `${x.z ? balanza(x) : ''}<div class="pila" style="gap:8px"><h3>${x.z ? 'También puedes bajar' : 'Se puede, pero irías muy lento'}</h3><p>${x.z ? `Tu cuerpo gasta energía aunque descanses. Si comes unas <b>${N(x.dif)} kcal menos</b> de las que gastas, bajarías cerca de <b>${rit(x.z.ritmo)} por semana</b>.` : 'Tu meta ya está cerca de lo mínimo que te cuida, y no voy a pedirte comer menos que eso. Aquí moverte un poco más sí hace la diferencia.'}</p>${x.z ? `<p class="s">Así llegarías a ${deci(core.perfil.pmeta)} kg en unos ${tieTxt(x.z.sem)}. Es una estimación: habrá semanas mejores que otras.</p>` : ''}</div>
  <div class="pila"><h3>Lo que más ayuda</h3><ul class="fun">${li('ok', 'Anota todo', 'El aceite, los refrescos y las probadas también cuentan.')}${li('bascula', 'Pesa tu comida', 'Al menos las primeras semanas. A ojo es fácil quedarse corto.')}${li('plan', 'Date tiempo', 'Cuenta el promedio de tus semanas, no un día suelto.')}</ul></div>
  <div class="caso"><b>${en ? 'Tú ya entrenas, y eso suma' : 'Y si un día te animas, suma'}</b><p>Al año, quienes cuidan su comida y además se mueven bajan en promedio 1.7 kg más. La fuerza también cuida tu músculo.</p>${en ? '' : `<p>Para empezar basta con caminar, y 2 días de fuerza en casa.</p>${btn('edita', 'Agregar una rutina', 'b o', 'data-v="entreno"')}`}</div>
  <p class="s">Si tienes diabetes u otra enfermedad, o tomas medicamentos, consulta a tu médico antes de empezar.</p>`, btn('cierra', 'Entendido'));
}
// invitación discreta en Hoy: sale una vez, solo a quien quiere bajar y no entrena
const tarjSin = () => F === hoy && core.tour && puedeSin() && !entrena() && !(core.tips || {}).sinej ? `<div class="tipn sinej" data-k="tipsinej"><button class="crece fila" data-a="sinEj"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 9v29M15 40h18"/><path d="M8 13 40 19"/><path class="p" d="M1 27h14c-1 5-4 6-7 6s-6-1-7-6ZM33 33h14c-1 5-4 6-7 6s-6-1-7-6Z"/><path class="h" d="M8 13 2 27M8 13l6 14M40 19l-6 14M40 19l6 14"/></svg><span class="crece"><b>¿Y si no hago ejercicio?</b><small>También se puede bajar. Te cuento con tus números.</small></span></button><button class="x r" data-a="tipOk" data-v="sinej" aria-label="Quitar">${ic('cerrar')}</button></div>` : '';
function tarjObj() {
  const p = core.perfil, S = pesoSano(p, hoy); if (!S || p.emb) return ''; const kg = pesoHoy(core), cam = t => btn('edita', t, 'b o', 'data-v="objetivo"');
  if (!p.obj) return `<section class="tarj" data-k="obj"><h2>¿A qué peso quieres llegar?</h2><p>Para tu estatura y tu edad, lo saludable va de <b>${deci(S.lo)} a ${deci(S.hi)} kg</b>.</p>${btn('edita', 'Poner mi meta', 'b', 'data-v="objetivo"')}</section>`;
  if (p.obj === 'mantener') return `<section class="tarj" data-k="obj"><h2>Mantenerte en tu peso</h2>${escalaP(p, kg, S)}${cam('Cambiar mi objetivo')}</section>`;
  const k0 = (p.pini || {}).k || kg, s = p.obj === 'bajar' ? -1 : 1, va = (kg - k0) * s, fa = (p.pmeta - kg) * s, ya = llego(core), zz = ya ? null : plazo(core, hoy), tar = p.sem && zz && !zz.lento && mas(hoy, zz.sem * 7) > mas(p.fin, 13);
  return `<section class="tarj" data-k="obj"><h2>${ya ? `Llegaste a ${deci(p.pmeta)} kg` : `${p.obj === 'bajar' ? 'Bajar' : 'Subir'} a ${deci(p.pmeta)} kg`}</h2><div>${barra(Math.max(0, va), Math.abs(p.pmeta - k0) || 1, 'obj')}<div class="fila entre" style="margin-top:6px"><small>Empezaste en ${deci(k0)} kg</small><small>Hoy <b>${deci(kg)}</b></small></div></div><p>${ya ? 'Ya no recorto ni sumo calorías: ahora te ayudo a quedarte aquí.' : `${va > .04 ? `Llevas <b>${deci(va)} kg</b>. ` : ''}Te faltan <b>${deci(Math.max(.1, fa))} kg</b>. ${plazoTxt(zz)}${tar ? ` Es un poco después del ${fechaL(p.fin)}, y está bien: cuenta más que lo puedas sostener.` : ''}`}</p>${cam(ya ? 'Poner otra meta' : 'Cambiar mi objetivo')}${puedeSin() ? `<button class="suave" data-a="sinEj">¿Y si no hago ejercicio?${ic('der')}</button>` : ''}</section>`;
}
const refrescaD = () => hoja.open ? pon($('.cuerpo'), SEC[sec]()) : pinta();
const revisaCuerpo = () => { D.edad = lim(Math.round(num(D.edad)), 18, 95); D.alt = lim(num(D.alt), 120, 215); D.peso = lim(num(D.peso), 30, 250); };

/* ---------- foto ---------- */
let FO = null, ctrl = null;
function conIA(f, luego) { if (!MOV.servidor && !MOV.google.lista) return abreIA('sin'); if (core.iaOk === 5 || (core.iaOk === 4 && !MOV.google.lista)) return f(); abre('Antes de usar la IA', `${avisoIA()}<button class="liga" data-a="privado">Ver aviso de privacidad</button>`, btn('cierra', 'No, gracias', 'b o') + btn('iaOk', 'Permitir')); iaSig = luego || f; }
let iaSig = null;
function abreFoto() {
  FO = { slot: slotAhora(), items: [] }; const nF = MOV.google.quedan('f'); if (!nF) return topeIA('f');
  if (!sample) return abre('Foto del plato', '<p>Por ahora no puedo leer fotos. Agrega tu comida desde el buscador.</p>', btn('busca', 'Buscar alimento'));
  abre('Foto del plato', `<p>Toma la foto desde arriba, con buena luz y todo el plato visible. Algo de referencia, como un tenedor, ayuda a calcular los gramos.</p>${nF < 99 ? `<p class="s">${nF === 1 ? 'Te queda 1 foto' : `Te quedan ${nF} fotos`} hoy.</p>` : ''}<label for="fpista">¿Algo que no se ve?<input id="fpista" placeholder="Lleva crema, es arroz integral…" maxlength="160"></label><div class="pila" style="gap:8px"><label class="b" for="ffile" style="display:flex">${ic('foto')}Tomar foto<input id="ffile" data-i="ffile" type="file" accept="image/*" capture="environment" style="position:absolute;opacity:0;width:1px!important;min-height:1px!important;padding:0"></label><label class="b o" for="ffile2" style="display:flex">Elegir de mi galería<input id="ffile2" data-i="ffile" type="file" accept="image/*" style="position:absolute;opacity:0;width:1px!important;min-height:1px!important;padding:0"></label></div>`);
}
async function achica(file) {
  const u = URL.createObjectURL(file), im = new Image(); im.src = u; await im.decode(); const e = Math.min(1, 1100 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = im.width * e; c.height = im.height * e; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
  return new Promise(r => c.toBlob(r, 'image/jpeg', .85));
}
async function lee(file) {
  const pista = $('#fpista').value; let blob; try { blob = await achica(file); } catch { return aviso('No pude abrir esa imagen. Prueba con otra.'); }
  FO.url = URL.createObjectURL(blob); ctrl = new AbortController(); const T = meta(core, F, dia(F)), t = totDia(dia(F));
  abre('Leyendo tu plato', `<div class="scan"><img src="${FO.url}" alt="Tu plato"></div><div class="fila"><span class="brinca" style="width:64px;flex:none;animation-iteration-count:infinite;animation-duration:.9s">${semilla(G().etapa)}</span><p>Reconociendo alimentos y calculando gramos. Tarda unos segundos.</p></div>`);
  try {
    const r = await sample.json(`Analiza esta foto de comida. Puede ser de cualquier cocina del mundo.${pista ? ' La persona aclara: ' + pista + '.' : ''} Identifica cada alimento visible y estima sus gramos ya servidos y su aporte TOTAL para esos gramos. Incluye aceite o grasa de cocción si es probable. Si no hay comida, devuelve items vacío.\nSi un alimento está en esta lista, usa su nombre EXACTO y concéntrate en acertar los gramos, porque sus valores ya los tengo: ${FOODS.filter(f => !f.img).map(f => f.n).join('; ')}.\nObjetivos de la persona: ${objs()}. ${restrIA()}. Le faltan hoy unas ${N(Math.max(0, T.k - t.k))} kcal y ${N(Math.max(0, T.p - t.p))} g de proteína.\nResponde solo JSON: {"platillo":"","confianza":"alta|media|baja","duda":"lo que más podría cambiar el cálculo, en una frase","alerta":"${alerTxt() ? 'si algo del plato contiene o suele contener ' + alerTxt() + ', dilo en una frase; si no, vacío' : ''}","items":[{"nombre":"","gramos":0,"kcal":0,"proteina":0,"carbos":0,"grasa":0,"categoria":"una de: ${Object.keys(CATS).join(',')} (ver=verdura, fru=fruta, leg=leguminosa)"}],"mejoras":["2 o 3 sugerencias concretas con gramos, amables y sin culpa, para acercar este plato a sus objetivos"]}`, { images: [blob], signal: ctrl.signal, cache: false });
    FO.r = r; FO.items = (Array.isArray(r.items) ? r.items : []).slice(0, 14).map(x => { const g = lim(Math.round(num(x.gramos)), 1, 1500), id = idDe(String(x.nombre || '')); return { n: txt(x.nombre, 60) || 'Alimento', g, b: g, k: lim(num(x.kcal), 0, 4000), p: lim(num(x.proteina), 0, 300), h: lim(num(x.carbos), 0, 600), f: lim(num(x.grasa), 0, 300), c: CATS[x.categoria] ? x.categoria : '', ...(y => y ? { id, n: y.n, c: y.c, ...nutr(y, g) } : {})(buscaId(core, id)) }; });
    pintaFoto();
  } catch (e) { if (e && e.name === 'AbortError' || !hoja.open) return; abreFoto(); errIA(e); }
}
const OBJ = { bajar: ['Bajar de peso', 'Pierdes grasa y cuidas tu músculo'], mantener: ['Mantenerme', 'Te quedas cerca de tu peso'], subir: ['Subir de peso', 'Ganas peso y músculo poco a poco'] };
const txtObj = (p = core.perfil) => !pesoSano(p, hoy) || !p.obj || p.emb ? '' : p.obj === 'mantener' ? 'mantener su peso' : `${p.obj} de peso`;
const objs = () => [txtObj(), ...core.perfil.metas.map(m => METAS[m]), core.perfil.metaOtra].filter(Boolean).join(', ') || 'comer bien';
const esc2 = x => ({ k: x.k * x.g / x.b, p: x.p * x.g / x.b, h: x.h * x.g / x.b, f: x.f * x.g / x.b });
function pintaFoto() {
  const r = FO.r, I = FO.items; if (!I.length) return abre('No vi comida en la foto', '<p>Prueba con otra foto más cerca y con más luz, o agrega tus alimentos desde el buscador.</p>', btn('foto', 'Otra foto') + btn('busca', 'Buscar', 'b o'));
  abre(txt(r.platillo, 60) || 'Tu plato', `<img src="${FO.url}" alt="Tu plato" style="width:100%;max-height:220px;object-fit:cover;border-radius:18px"><div class="chips una">${Object.entries(SLOTS).map(([s, n]) => chip('fSlot', s, n, FO.slot === s)).join('')}</div><div><p id="ftot">${totF()}</p><p class="s">Confianza ${esc(txt(r.confianza, 10))}. ${esc(txt(r.duda, 200))} Corrige los gramos si algo no cuadra.</p></div>${(l => l.length || r.alerta && alerTxt() ? `<div class="alerta">${ic('escudo')}<div><b>Cuidado con tu alergia${l.length ? ': ' + esc(l.join(', ')) : ''}</b><br>${esc(txt(r.alerta, 220)) || 'Revisa este plato antes de comerlo.'} Una foto no detecta todos los ingredientes.</div></div>` : alerTxt() ? '<p class="s">Una foto no puede confirmar que un plato esté libre de tus alergias.</p>' : '')([...new Set(I.flatMap(x => { const f = x.id && buscaId(core, x.id), a = f && alergia(core, f); return a ? [a.q] : alergiaNombre(core, x.n); }))])}<ul class="lista">${I.map((x, i) => `<li class="fila">${dib(deE(x))}<span class="crece">${esc(x.n)}<br><small id="fk${i}">${N(esc2(x).k)} kcal · P ${N(esc2(x).p)}</small></span><input class="gr" id="fg${i}" data-i="fg" data-v="${i}" type="number" inputmode="decimal" min="1" value="${x.g}" aria-label="Gramos de ${esc(x.n)}"><span>g</span><button class="x" data-a="fQuita" data-v="${i}" aria-label="Quitar ${esc(x.n)}">${ic('cerrar')}</button></li>`).join('')}</ul>${Array.isArray(r.mejoras) && r.mejoras.length ? `<div class="pl"><h3>Para tu objetivo</h3><ul style="margin:0;padding-inline-start:20px;display:grid;gap:6px">${r.mejoras.slice(0, 3).map(m => `<li>${esc(txt(m, 240))}</li>`).join('')}</ul></div>` : ''}`, btn('fOk', 'Agregar a mi día'));
}
const totF = () => { const t = suma(FO.items.map(esc2)); return `<b class="num" style="font-size:28px">${N(t.k)} kcal</b> P ${N(t.p)} g · C ${N(t.h)} g · G ${N(t.f)} g`; };

/* Respuestas al instante: lo más común del chat se calcula en el teléfono, sin internet ni IA.
   Si la pregunta trae algo que no entiende por completo, devuelve null y la contesta la IA. */
const rapida = (() => {
const GRAVE = /vomit|atracon|purg|laxante|\bayun|suicid|matar|hacerme dan|culpa|\bodio|\basco|embaraz|lactan|amamant|diabet|medic|pastilla|insulina|enferm|dolor|duele|presion alta|hipertens|colesterol|rinon|higado graso|gastri|colitis|reflujo|doctor|sintoma|mareo|desmay|ansiedad|bebe\b|hij[oa]|nin[oa]/;
const PALABRAS = new Set('a al algo ahi ahora ahorita aun ay bien bueno buenas casa cena cenar ceno colacion com come comer comida comido como con cual cuales cuanta cuantas cuanto cuantos dame de debo del desayunar desayuno desayune dia dias dime el en entonces es esta estas este esto facil faciles falta faltan faltaba favor gramos haz hazme hacer hago hay hoy idea ideas la las le lleva llevo lo los manana me meta mi minuto minutos mis momento necesito noche numi o oye opcion opciones para pa pero pieza piezas plato por porfa porfavor porfis pues puede puedo podria preparar preparo que queda quedan quiero rapida rapidas rapido rapidos rato receta recomienda recomiendas recomiendame restan se si sobra snack su sugiere sugieres sugiereme tarde te tengo tiene tienen todavia tomar total trae traen un una unas uno unos voy y ya yo'.split(' '));
const limpia = q => sinAcento(q).replace(/[^a-z0-9ñ%/ ]+/g, ' ').replace(/\s+/g, ' ').trim();
const sobra = (s, ...quita) => quita.reduce((t, r) => t.replace(new RegExp(`\\b(?:${r.source})\\b`, 'g'), ' '), s).split(' ').filter(w => w && !PALABRAS.has(w) && !/^\d+$/.test(w));
const raizP = w => w.length > 4 ? w.replace(/ces$/, 'z').replace(/s$/, '').replace(/e$/, '') : w.replace(/(?<=[aeiou])s$/, '');
const RARO = /jaiba|quelite|cuscus|bruselas|bulgur|borrego|castilla|tortilla-de-nopal|aceite-de-(aguacate|canola)|seitan|pulpo|calamar|higado|tempeh|texturizad|polvo|esparrago|germen|pozolero|alcachofa|ostion|huitlacoche|atun-fresco|cambray/;
const COMUN = { pollo: 'pechuga-de-pollo-cocida', pechuga: 'pechuga-de-pollo-cocida',  res: 'bistec-de-res-cocido', carne: 'bistec-de-res-cocido', huevo: 'huevo-entero', arroz: 'arroz-blanco-cocido', frijol: 'frijol-negro-cocido', atun: 'atun-en-agua-drenado', lech: 'leche-semidescremada', pizza: 'pizza-de-queso', sushi: 'rollo-de-sushi', chilaquil: 'chilaquiles-con-pollo', refresco: 'refresco-de-cola', coca: 'refresco-de-cola', pan: 'pan-integral', tortilla: 'tortilla-de-maiz', salmon: 'salmon-cocido', camaron: 'camaron-cocido', avena: 'avena-en-hojuelas', papa: 'papa-cocida', yogur: 'yogur-griego-natural' };
let NOMF = null;
/** Alimento que menciona la frase: gana el nombre más completo. Devuelve también las palabras que usó. */
function alimentoEn(s) {
  const W = s.split(' ').map(raizP), hay = new Set(W), L = todos(core).filter(f => !f.t.includes('w') || /crud[oa]|en seco/.test(s));
  if (!NOMF || NOMF.n !== L.length) NOMF = { n: L.length, l: L.filter(f => !/^te-sin-azucar$|^sal$/.test(f.id)).map(f => ({ f, y: f.t.includes('y'), w: limpia(corto(f)).split(' ').filter(w => !/^(de|con|en|la|el|sin|al|a|y)$/.test(w)).map(raizP) })) };
  let m = null; for (const { f, w, y } of NOMF.l) if (!y && w.length && w.every(x => hay.has(x)) && (!m || w.length > m.w.length)) m = { f, w };
  if (!m || m.w.length === 1) { const c = W.find(x => COMUN[x]), f = c && buscaId(core, COMUN[c]); if (f && (!m || m.w[0] === c)) m = { f, w: [c] }; }
  if (!m) for (const { f, w, y } of NOMF.l) if (y && w.length && w.every(x => hay.has(x)) && (!m || w.length > m.w.length)) m = { f, w };
  if (!m) return null; const u = new Set(m.w); return { f: m.f, resto: s.split(' ').filter(w => !u.has(raizP(w))).join(' ') };
}
const g0 = x => N(x), linea = (f, g) => { const n = nutr(f, g), z = f.u ? Math.round(g / f.u * 2) / 2 : 0; return `- **${N(g)} g de ${corto(f).toLowerCase()}**${z >= 1 && Math.abs(z * f.u - g) < 2 ? ` (${piezas(f, g)})` : ''}`; };
const pintaPlato = m => `**${m.n}** · ${N(m.tot.k)} kcal, ${N(m.tot.p)} g de proteína\n${m.items.map(x => linea(buscaId(core, x.id), x.g) + (core.casa.length >= 3 && !tengo(x.id) ? NOLO : '')).join('\n')}`;
const RAPIDOS = f => ['lac', 'fru', 'pan', 'hue', 'gra', 'beb'].includes(f.c) || (f.c === 'cer' && f.t.includes('d')) || /atun|jamon/.test(f.id);
const meHace = T => { const t = totDia(dia(F)); return { k: T.k - t.k, p: T.p - t.p, h: T.h - t.h, f: T.f - t.f, ya: t }; };

function queComo(s) {
  const slot = /\bcen/.test(s) ? 'cena' : /desayun/.test(s) ? 'desayuno' : /colacion|snack|antojo|merienda|botana/.test(s) ? 'colacion' : /comida|almuer/.test(s) ? 'comida' : (h => h < 11 ? 'desayuno' : h < 17 ? 'comida' : h < 19 ? 'colacion' : 'cena')(new Date().getHours());
  const T = meta(core, F, dia(F)), r = meHace(T), ob = parte(T, ((REPARTO[core.perfil.comidas] || REPARTO[4]).find(y => y[0] === slot) || [0, .12])[1]), rapido = /rapid|facil|minuto/.test(s), libre = esLibre(F);
  let M = ob, intro = ''; const poco = !libre && r.k < Math.min(180, ob.k * .5);
  if (poco) { M = parte(T, Math.max(.08, 170 / T.k)); intro = 'Ya estás muy cerca de tu meta de hoy. Si tienes hambre, come algo ligero, no pasa nada.\n\n'; }
  else if (!libre && slot === 'cena' && r.k < ob.k * 1.5) { M = { k: r.k, p: Math.max(10, r.p), h: Math.max(10, r.h), f: Math.max(5, r.f) }; intro = `Te quedan **${N(r.k)} kcal** y ${N(Math.max(0, r.p))} g de proteína.\n\n`; }
  const sl = poco ? 'colacion' : slot, casa = core.casa.length >= 3, solo = pideRefri(s) === 'solo'; if (solo && !casa) return 'Para hacerlo solo con tu refri necesito saber qué tienes. Marca al menos 3 cosas en **Cocina** y te lo armo con eso.'; let pool = casa ? despensa(core, core.casa) : despensa(core).filter(f => !RARO.test(f.id)); if (rapido) { const z = pool.filter(RAPIDOS); if (z.length >= 3) pool = z; }
  const rng = azar(Date.now() % 1e9), us = {}, vis = new Set(), L = [];
  for (let i = 0; i < 30 && L.length < 2; i++) { const m = armar(core, sl, M, { pool, rng, usados: us, repite: .1, solo: true, prep: '' }); if (!m) break; const k = firma(m); if (vis.has(k) || casa && m.items.some(x => !tengo(x.id)) || m.items.some(x => { const f = buscaId(core, x.id); return !f || !permitido(core, f); })) continue; vis.add(k); L.push(m); }
  if (!L.length) return null;
  const pd = core.plan && core.plan.dias.find(x => x.f === F), pl = !poco && !rapido && pd && pd.comidas.find(m => m.slot === slot && !conAlergia(m).length && !(solo && meFalta(m).length)), fuera = pl ? meFalta(pl) : [];
  return `${intro}${pl ? `En tu plan hoy toca ${pintaPlato(pl)}\n\n${fuera.length ? 'O esta, solo con lo que tienes en tu refri:' : 'O si prefieres otra cosa:'}\n\n${pintaPlato(L[0])}` : L.map(pintaPlato).join('\n\n')}${casa ? pl ? '' : '\n\nTodo está en tu refri.' : '\n\nMarca en Cocina lo que tienes en casa y te lo armo con eso.'}`;
}

function comoVoy(s) {
  if (esLibre(F)) return 'Hoy es tu día libre, así que no hay números que cumplir. Come con calma y mañana sigues normal.';
  const T = meta(core, F, dia(F)), r = meHace(T), q = /proteina/.test(s) ? ['p', 'proteína', ' g'] : /carbo/.test(s) ? ['h', 'carbohidratos', ' g'] : /grasa/.test(s) ? ['f', 'grasa', ' g'] : /caloria|kcal/.test(s) ? ['k', 'calorías', ' kcal'] : null;
  const dice = ([k, n, u]) => `${N(r.ya[k])} de ${N(T[k])}${u}` + (r[k] > 0 ? `, faltan **${N(r[k])}${u}**` : ', ya llegaste');
  if (q) return `Llevas de ${q[1]}: ${dice(q)}.`;
  return `${r.ya.k ? 'Así vas hoy:' : 'Todavía no anotas nada hoy. Esta es tu meta:'}\n- **Calorías:** ${dice(['k', '', ' kcal'])}\n- **Proteína:** ${dice(['p', '', ' g'])}\n- **Carbohidratos:** ${dice(['h', '', ' g'])}\n- **Grasa:** ${dice(['f', '', ' g'])}`;
}

function cambiar(f) {
  const base = 100, rol = ROLCAT[f.c]; if (!rol) return null; const clave = rol === 'P' ? 'p' : rol === 'V' ? 0 : 'k';
  const lejos = x => Math.abs(nutr(x.y, x.g).k - f.k) / Math.max(f.k, 1) + precio(core, x.y) * x.y.fa / 900 + (RARO.test(x.y.id) ? 9 : 0) + (x.y.c === f.c ? -.15 : 0); // parecido en calorías, fácil de conseguir
  const LE = /leche|kefir|yogur|bebida/, bebe = LE.test(f.id); // la leche se cambia por otra leche o bebida, no por huevo
  const saca = P => P.filter(y => y.id !== f.id && bebe === LE.test(y.id) && ROLCAT[y.c] === rol && corto(y) !== corto(f) && (f.c !== 'ave' || y.c !== 'ave' || !/pollo/.test(f.id) || !/pollo/.test(y.id))).map(y => { const [a, b, paso] = rango(y), g = Math.round((clave ? base * f[clave] / Math.max(y[clave], .5) : base) / paso) * paso; return { y, g: Math.max(paso, g), mal: g > b * 1.5 || g < a * .4 }; }).filter(x => !x.mal && (rol !== 'P' || bebe || x.y.p >= 9)).sort((a, b) => lejos(a) - lejos(b));
  const deCasa = saca(despensa(core, core.casa)), otros = saca(despensa(core)).filter(x => !deCasa.some(z => z.y.id === x.y.id)), vis = new Set(), toma = (l, n) => l.filter(x => { const k = corto(x.y).split(' ')[0]; if (vis.has(k)) return false; vis.add(k); return true; }).slice(0, n);
  const A = toma(deCasa, 3), B = A.length < 3 ? toma(otros, 3 - A.length) : []; if (!A.length && !B.length) return null; const una = x => { const n = nutr(x.y, x.g); return `${linea(x.y, x.g)}: ${N(n.k)} kcal, ${N(n.p)} g de proteína`; }, o = nutr(f, base);
  return `En lugar de **100 g de ${corto(f).toLowerCase()}** (${N(o.k)} kcal, ${N(o.p)} g de proteína):\n${A.map(una).join('\n')}${A.length && B.length ? '\n\nNo lo tienes marcado en casa:\n' : ''}${B.map(una).join('\n')}`;
}

function valores(s, f) {
  const m = s.match(/(\d+(?: \d+)?) ?(g|gr|gramos)\b/), n = s.match(/\b(\d+|un|una|dos|tres|cuatro|media|medio)\b/), num = n && ({ un: 1, una: 1, dos: 2, tres: 3, cuatro: 4, media: .5, medio: .5 }[n[1]] || +n[1]), g = m ? +m[1].replace(' ', '') : num && f.u ? num * f.u : 100; if (!(g > 0 && g <= 2000)) return null;
  const v = nutr(f, g), al = alergia(core, f);
  return `**${N(g)} g de ${corto(f).toLowerCase()}**${!m && num && f.u ? ` (${piezas(f, g)})` : ''}: ${N(v.k)} kcal, ${N(v.p)} g de proteína, ${N(v.h)} g de carbohidratos y ${N(v.f)} g de grasa.${g === 100 && f.u && !m ? ` Cada ${f.un} pesa unos ${f.u} g y tiene ${N(f.k * f.u / 100)} kcal.` : ''}${al ? `\n\nOjo: lo tienes bloqueado por alergia.` : ''}`;
}

function puedoComer(f) {
  const a = alergia(core, f); if (a) return `**Mejor no.** ${porque(a)}.`;
  if (!permitido(core, f)) return `${f.n} no va con la dieta o los gustos que marcaste en tu perfil. Si cambiaste de idea, puedes editarlo ahí.`;
  if (esLibre(F)) return `**Sí.** Hoy es tu día libre, disfrútalo.`;
  const [x, y, p] = rango(f), g = HECHOS[f.c] ? (f.po || f.u || 200) : Math.round((x + Math.min(y, x * 2.2)) / 2 / p) * p, v = nutr(f, g), r = meHace(meta(core, F, dia(F)));
  return `**Sí.** ${N(g)} g de ${corto(f).toLowerCase()}${f.u && g % f.u === 0 ? ` (${piezas(f, g)})` : ''} son ${N(v.k)} kcal y ${N(v.p)} g de proteína. ${r.k > v.k ? `Hoy te quedan ${N(r.k)} kcal, así que cabe bien.` : 'Hoy ya estás cerca de tu meta. Un día un poco arriba no cambia nada.'}${(core.perfil.alerG || []).length && HECHOS[f.c] ? ' Si lo compras hecho, pregunta los ingredientes por tus alergias.' : ''}`;
}

function entreno(s) {
  const P = core.casa.length >= 3 ? despensa(core, core.casa) : despensa(core).filter(f => !RARO.test(f.id)), kg = pesoHoy(core), una = (l, c, o) => { const f = l[0]; if (!f) return ''; const [a, b, p] = rango(f); return linea(f, Math.min(b, Math.max(a, Math.round(o * 100 / Math.max(f[c], 1) / p) * p))); };
  const L = P.slice().sort(() => Math.random() - .5), fru = L.filter(f => f.c === 'fru'), pan = L.filter(f => f.c === 'pan' || (f.c === 'cer' && f.t.includes('d'))), pro = L.filter(f => ROLCAT[f.c] === 'P' && f.p >= 9 && f.f < 13);
  if (/despues/.test(s)) { const g = Math.min(40, Math.max(20, Math.round(kg * .3 / 5) * 5)), l = [una(pro, 'p', g), una(pan.concat(fru), 'k', 160)].filter(Boolean); return `Después de entrenar busca unos **${g} g de proteína** y algo de carbohidrato en las siguientes 2 horas. No tiene que ser de inmediato.${l.length ? '\n' + l.join('\n') : ''}`; }
  const l = [una(fru, 'k', 90), una(pan, 'k', 130)].filter(Boolean); return `De 1 a 2 horas antes, come algo con carbohidratos y poca grasa, para que no te caiga pesado:${l.length ? '\n' + l.join('\n') : ' fruta, pan o avena.'}\n\nSi falta menos de una hora, solo la fruta. Y llega con agua tomada.`;
}

/** Devuelve { t, b } o null si le toca a la IA. */
function rapida(q) {
  const s = limpia(q); if (!core.perfil || !s || s.length > 95 || GRAVE.test(s)) return null; let a;
  if (/^(hola|buenas|buenos|hey|que onda|que tal|holi)\b/.test(s) && !sobra(s, /hola|buenas|buenos|dias|tardes|noches|hey|onda|tal|holi/g).length && s.length < 26) return { t: '¡Hola! Pregúntame qué cenar, cuánto te falta hoy o con qué cambiar un ingrediente.' };
  if (/^(muchas )?gracias/.test(s) && s.length < 24) return { t: '¡De nada! Aquí ando.' };
  if (/peso ideal|peso saludable|peso meta|meta de peso|cuanto (debo|deberia|tengo que|tendria que) pesar|cuanto me falta para mi peso|(estoy|voy) (bien|mal) de peso/.test(s)) {
    const p = core.perfil, S = pesoSano(p, hoy), kg = pesoHoy(core); if (p.emb) return null; if (!S) return { t: 'Tu cuerpo todavía está creciendo, así que no te pongo un peso meta. Si te preocupa tu peso, platícalo con tu familia y con un médico o nutriólogo.' };
    return { t: `Para tu estatura y tu edad, lo saludable va de **${deci(S.lo)} a ${deci(S.hi)} kg**, y tu peso ideal aproximado es de **${S.ideal} kg**. Hoy pesas ${deci(kg)} kg.${/bajar|subir/.test(p.obj || '') ? llego(core) ? ` Ya llegaste a tu meta de ${deci(p.pmeta)} kg.` : ` Tu meta es ${deci(p.pmeta)} kg: te faltan ${deci(Math.abs(p.pmeta - kg))}.` : ''} Es una guía general: si tienes mucho músculo puedes pesar más y estar sano.`, b: [p.obj ? 'Cambiar mi meta' : 'Poner mi meta', 'objetivo'] };
  }
  if (/(sin|no) (hacer |hago |hice )?(nada de )?(ejercicio|entrenar|entreno|gym|gimnasio|moverme)/.test(s) && /baj|adelgaz|peso|kilo|flac/.test(s) && puedeSin()) { const x = sinMov(); return { t: x.z ? `Sí se puede. Sin entrenar gastas unas **${N(x.usa)} kcal** al día y tu meta sería de **${N(x.k)}**. Con esa diferencia bajarías cerca de ${rit(x.z.ritmo)} por semana. Moverte suma y la fuerza cuida tu músculo, pero lo que más pesa es la comida.` : 'Se puede, pero irías muy lento: tu meta ya está cerca de lo mínimo que te cuida. Aquí caminar o entrenar un poco sí hace la diferencia.', b: ['Ver con mis números', 'sinej'] }; }
  if (/semana/.test(s) && /organiz|arma|planea|plan\b|menu/.test(s) && !sobra(s, /semana|semanal|organizar?|organizame|arma(me)?|armar|planear?|plan|menu|ayudame|ayuda|comidas/g).length) return { t: 'Te armo la semana completa en la pestaña **Plan**, con gramos, costos y lista del súper. Puedes cambiar cualquier plato que no te guste.', b: ['Abrir mi plan', 'plan'] };
  if (/\bagua\b|vasos/.test(s) && /cuant|falta|llevo|meta|debo/.test(s) && !sobra(s, /agua|vasos?|litros?|tomo|tomado|beber|bebo/g).length) { const d = dia(F).agua || 0, m = vM(); return { t: d >= m ? `Ya llegaste: llevas ${d} vasos de ${m}. Muy bien.` : `Llevas **${d} de ${m} vasos** de 250 ml. Te ${m - d === 1 ? 'falta 1' : 'faltan ' + (m - d)}, unos ${((m - d) / 4).toLocaleString('es-MX')} litros.` }; }
  if (/(antes|despues) de(l)? (entrenar|entreno|ejercicio|hacer ejercicio|gym|gimnasio|correr|pesas|ir al gym)/.test(s) && /que|como|comer/.test(s) && !sobra(s, /antes|despues|entrenar|entreno|ejercicio|gym|gimnasio|correr|pesas|\bir\b/g).length) return { t: entreno(s) };
  if (/(que|cuanto) (tanto|tan) (voy|llevo)|cuant\w* .*(falta|llevo|queda|restan|voy)|^(y )?como voy|^que me falta|^cuanto llevo/.test(s) && !sobra(s, /proteinas?|carbohidratos?|carbos|grasas?|calorias?|kcal|macros?|tanto|tan|comido|consumido|comer/g).length) return { t: comoVoy(s) };
  a = /cambi|sustitu|reempla|en lugar de|en vez de|remplaz/.test(s) && alimentoEn(s);
  if (a && !sobra(a.resto, /cambio|cambiar|cambiarlo|sustituyo|sustituir|sustituto|sustitutos|reemplazo|reemplazar|remplazo|remplazar|lugar|vez|usar|uso|pongo/g).length) { const t = cambiar(a.f); return t && { t }; }
  a = /(calorias|kcal|proteina|carbo|grasa|macros)/.test(s) && /cuant|que tant|tiene|\bde\b/.test(s) && alimentoEn(s.replace(/\b(calorias|kcal|proteinas?|carbos|carbohidratos|grasas?|macros)\b/g, ' ').replace(/\s+/g, ' ').trim());
  if (a && !sobra(a.resto, /tantas?|tantos?|aportan?|son|\bg\b|\bgr\b|\bdos\b|\btres\b|\bcuatro\b|media|medio/g).length) { const t = valores(a.resto, a.f); return t && { t }; }
  a = /^(si )?(puedo|podria|se puede|esta bien|es malo) (comer|cenar|desayunar|tomar)(me)?\b/.test(s) && alimentoEn(s);
  if (a && !/cervez|vino|tequila|mezcal|alcohol|energ|cafe/.test(s) && !sobra(a.resto, /malo|podria|comerme|cenarme/g).length) return { t: puedoComer(a.f) };
  if (pideRefri(s) === 'solo' && /^(y |oye |numi )*(que|dame|hazme|sugiere\w*|recomiend\w*|algo|ideas?|quiero)\b/.test(s) && !/cuant|por que|porque|cuando|semana/.test(s) && !sobra(s, /solo|solamente|nada|unicamente|refri|refrigerador|nevera|despensa|cocina|cocino|cocinar|ingredientes|cosas|tenga|haya|usa|usando|mas|almuerzo|almorzar|merienda|botana|cenas|desayunos|comidas/g).length) { const t = queComo(s); if (t) return { t, ...(core.casa.length >= 3 ? {} : { b: ['Marcar lo que tengo', 'cocina'] }) }; }
  if (/^(y |oye |numi |dame |hazme |sugiere\w* |recomiend\w* |quiero |una? |algo )*(que|algo|idea|ideas|opciones|receta|un desayuno|una cena|una comida|una colacion|desayuno|cena|colacion|snack)\b/.test(s) && /\b(cen\w*|com(o|er|ida)|desayun\w*|almuerzo|almorzar|colacion|snack|botana|merienda|antojo)\b/.test(s) && !/cuant|por que|porque|cuando|\bno\b|\bsin\b/.test(s) && !sobra(s, /almuerzo|almorzar|botana|merienda|ligero|ligera/g).length) { const t = queComo(s); return t && { t }; }
  return null;
}
return rapida;
})();

/* ---------- lo que propone el chat contra lo que hay en el refri ---------- */
const NOLO = ' (no lo tienes)';
// 'solo': pidió usar nada más lo que tiene. 'libre': dijo que sí puede comprar
function pideRefri(t) {
  const s = sinAcento(t);
  if (/\b(solo|solamente|nada mas|unicamente|puras?|puros?)\b[^.?!]{0,40}\b(tengo|hay|haya|refri\w*|nevera|casa|despensa)\b|\b(con|de) (lo|las cosas|los ingredientes|eso|esto) (que )?(ya )?(tengo|hay|haya|tenga)\b|\b(con|de|en) (mi|el|la|lo de mi|lo del) ?(refri\w*|nevera|despensa)\b|\bsin (tener que )?(comprar|salir|ir (al super|a la tienda))|\bno (quiero|puedo|voy a|tengo (dinero )?para) (comprar|salir|ir al super)|lo que (haya|hay|tengo|tenga) en (mi |el |la )?(refri|casa|cocina|despensa)/.test(s)) return 'solo';
  return /\b(si )?(puedo|voy a|quiero) (comprar|ir al super)|aunque no l[oa]s? tenga|no importa si (no )?(l[oa]s? )?(tengo|compro)|que (compro|me falta comprar)|lista del super/.test(s) ? 'libre' : '';
}
const modoRefri = h => { for (let i = h.length - 1; i >= 0; i--) if (h[i].r === 'user') { const m = pideRefri(h[i].t); if (m) return m; } return ''; };
const PROPON = /\b(que|algo|ideas?|opciones|receta|hazme|dame|sugier\w*|recomiend\w*|propon\w*|arma\w*|prepar\w*|cocin\w*)\b[^?.]*\b(cen\w*|com(o|er|ida|idas)|desayun\w*|almuerzo|almorzar|colacion\w*|snack|botana|merienda|antojo|preparo|preparar|cocin\w*|hago|hacer|receta|menu|platillo|refri|lonche?|licuado|ensalada|sopa)\b/;
const RAIZ = w => w.length > 4 ? w.replace(/ces$/, 'z').replace(/s$/, '').replace(/e$/, '') : w;
const VACIAS = /^(caja|molde|morron|de|del|con|en|la|el|los|las|al|a|y|o|un|una|unos|unas|cocid[oa]|natural|fresc[oa]|picad[oa]|rallad[oa]|entero|entera)$/, BASICO = /^(sal|agua|pimienta|ajo|limon|especia|hielo|vinagre)$/;
const suelta1 = t => sinAcento(t).replace(/[^a-z0-9ñ ]+/g, ' ').split(/\s+/).filter(Boolean), partes = t => suelta1(t).map(RAIZ);
let IDX = null;
function indiceF() {
  const L = todos(core).filter(f => !(f.img && HECHOS[f.c]) && !f.t.includes('w')); if (IDX && IDX.n === L.length) return IDX; const pri = new Set(), l = L.map(f => ({ f, w: partes(corto(f)).filter(w => !VACIAS.test(w)) })).filter(x => x.w.length);
  l.forEach(x => { if (!HECHOS[x.f.c] && x.w[0].length > 3 && !/^(proteina|grasa|fibra|bebida|salsa|agua|crema|molida|filet)$/.test(x.w[0])) pri.add(x.w[0]); }); pri.add('pan'); return IDX = { n: L.length, l: l.sort((a, b) => b.w.length - a.w.length), pri };
}
// alimentos que nombra un texto: el nombre más completo gana; si solo dice "queso" o "pollo", cuenta cualquiera que tengas
function alimentosDe(t, desde) {
  const { l, pri } = indiceF(), R = suelta1(t), T = R.map(RAIZ), out = [];
  for (let i = desde || 0; i < T.length; i++) {
    if (VACIAS.test(T[i])) continue; let m = null, fin = i;
    for (const x of l) { if (x.w[0] !== T[i]) continue; let k = i, z = 0; while (z < x.w.length && k < T.length) { if (T[k] === x.w[z]) z++; else if (!VACIAS.test(T[k])) break; k++; } if (z === x.w.length) { m = x; fin = k - 1; break; } }
    if (m) out.push({ f: m.f, w: m.w }); else if (pri.has(T[i])) out.push({ w: [T[i]], n: R[i] }); i = Math.max(i, fin);
  }
  return out;
}
// "lechuga romana" cuenta como tuya si marcaste lechuga
const enCasa = x => BASICO.test(x.w[0]) && x.w.length === 1 || !!x.f && (tengo(x.f.id) || /ver|fru|leg/.test(x.f.c) && core.casa.some(i => { const f = buscaId(core, i), w = f && f.c === x.f.c && partes(corto(f)).filter(z => !VACIAS.test(z)); return w && w.length && w.length < x.w.length && w.every(z => x.w.includes(z)); })) || x.w.length === 1 && core.casa.some(i => { const f = buscaId(core, i); return f && partes(f.n).includes(x.w[0]); });
const CANT = /\d+(?:[.,]\d+)?\s?(?:g|gr|gramos|ml|mililitros|piezas?|tazas?|cucharad\w*|cdas?|cditas?|rebanadas?|latas?)\b/i;
/** Revisa la respuesta de la IA contra el refri: marca cada ingrediente que falta y quita marcas equivocadas. */
function revisaRefri(txt0, q) {
  const limpio = txt0.replace(/ ?[*_]*\((?:no (?:l[oa]s? )?tienes?|no est[aá]n? en tu refri|te falta|te faltar[ií]an?)[^)]*\)[*_]*/gi, ''); if (!core.casa.length) return { t: limpio, l: [], n: 0 };
  const suyos = PROPON.test(sinAcento(q)) ? [] : alimentosDe(q).map(x => x.w.join(' ')), vis = new Map(); let n = 0;
  const t = limpio.split('\n').map(r => {
    const m = CANT.exec(r); if (!m) return r; const lista = /^\s*([-*•]|\d+[.)])\s/.test(r); let L;
    if (lista) L = alimentosDe(r.replace(/\((?!no)[^)]*\)/g, ' ').split(/\b(?:en lugar de|en vez de|sin)\b/)[0]).slice(0, 4);
    else { L = []; for (const c of r.matchAll(new RegExp(CANT.source, 'gi'))) { const z = r.slice(c.index + c[0].length, c.index + c[0].length + 46).split(/[,.;:(]/)[0], a = alimentosDe(z); if (a[0] && partes(z).slice(0, 4).includes(a[0].w[0])) L.push(a[0]); } }
    L = L.filter(x => !suyos.includes(x.w.join(' '))); if (!L.length) return r; n += L.length; const no = L.filter(x => !enCasa(x)); no.forEach(x => vis.set(x.w.join(' '), x)); if (!no.length) return r;
    return lista ? r.replace(/\s*$/, '') + (L.length > 1 ? ` (no tienes ${no.map(x => nomX(x)).join(' ni ')})` : NOLO) : r;
  }).join('\n');
  return { t, l: [...vis.values()], n };
}
const nomX = x => x.f ? corto(x.f).toLowerCase() : x.n;
/** Datos de la guía que tocan esta pregunta, para que la IA no conteste de oídas. */
const TCA = /atracon|vomit(o|ar|e) (lo que|despues|la comida|para)|provoc\w* el vomito|laxante|purga|odio mi cuerpo|dejar de comer|no comer nada|suicid|hacerme dan/;
function saberDe(q, antes = '') {
  const s = sinAcento(q), p = core.perfil, sinPeso = p.emb || !pesoSano(p, hoy); if (TCA.test(s)) return '';
  const pun = t => SABER.map(([r, d, x], i) => ({ i, d, x, n: [...t.matchAll(new RegExp(r.source, 'g'))].reduce((a, m) => a + m[0].length, 0) })).filter(y => y.n && !(y.x && sinPeso)).sort((a, b) => b.n - a.n || a.i - b.i);
  let l = pun(s); if (!l.length && s.length < 60) l = pun(sinAcento(antes)); return l.slice(0, PROPON.test(s) ? 2 : 3).map(y => '- ' + y.d).join('\n');
}

/* ---------- asistente ---------- */
let CH = [], escribe = false; const PUNTOS = '<span class="puntos"><i></i><i></i><i></i></span>';
const PRE = ['¿Qué ceno con lo que me falta hoy?', 'Hazme algo solo con lo que tengo en mi refri', '¿Con qué cambio el pollo?', 'Hazme un desayuno de 5 minutos', '¿Me sirve la creatina?', '¿Cómo llego a mi proteína sin gastar tanto?'];
const md = s => esc(s).replace(/ ?\((no lo tienes|no tienes [^)]{2,80})\)/g, ' <i class="nolo">$1</i>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[\s(])[*_](?![\s*_])([^*_\n]+)[*_](?=[\s.,;)]|$)/gm, '$1<i class="nota">$2</i>').replace(/^#+\s*(.+)$/gm, '<b>$1</b>').replace(/^[-*] /gm, '• ');
const reglaRefri = m => !core.casa.length ? 'REFRI: no ha marcado lo que tiene en casa. No supongas que tiene algo. Si propones comida, dile en una frase que marque su refri en Cocina para usar lo suyo.' : m === 'solo' ? 'REFRI: pidió usar SOLO lo que tiene. Usa únicamente alimentos de la lista "En casa", más agua, sal y pimienta. No menciones ningún otro ingrediente, ni como opcional. Si con eso no alcanza para lo que pide, dilo claro y da la mejor opción con lo que hay.' : `REFRI: ${m === 'libre' ? 'dijo que sí puede comprar. Puedes usar otros alimentos,' : 'propón primero con lo que está en "En casa". Usa otro alimento solo si de verdad mejora la respuesta,'} y escribe "(no lo tienes)" junto a cada ingrediente que no esté en esa lista. Nunca digas que tiene algo que no está en la lista.`;
function ctx(modo, sabe) {
  const d = dia(F), T = meta(core, F, d), t = totDia(d), pd = core.plan && core.plan.dias.find(x => x.f === F), w = tendencia(core, hoy), p = core.perfil;
  return `Eres Numi, asistente de nutrición dentro de una app. Hablas español de México, ${{ t: 'con un tono tierno y paciente', b: 'con humor ligero y juguetón', c: 'como un entrenador motivador' }[TONO()]}, directo y breve (máximo 130 palabras salvo que pidan un plan). Da siempre gramos exactos de cada ingrediente, nunca solo "una porción" o "1 tortilla". Usa listas con "- " y negritas con ** cuando ayuden.
${alerTxt() ? 'Si hay ALIMENTOS PROHIBIDOS, nunca sugieras esos alimentos ni sus derivados y recuerda leer la etiqueta cuando sea un producto empaquetado.' : 'No tiene alergias registradas: no hace falta que se lo recuerdes.'}
Ve al grano: no saludes, no te disculpes ni cierres con frases de relleno. Primero contesta lo que preguntó y después, en una frase, el porqué. Si propones un plato: su nombre en negritas, la lista con gramos y cómo se prepara en 1 o 2 frases. Sugiere comida variada de cualquier cocina: platos caseros de diario, pasta, arroz, ensaladas, sopas, sándwiches, mediterránea, asiática, latina, mexicana. No te vayas siempre por tacos, tortilla ni platillos mexicanos, salvo que los pida o que solo tenga eso en casa. Explica con palabras sencillas y adapta el consejo a su objetivo, a lo que ya comió hoy y a sus gustos. Si no estás seguro de un dato o depende de la persona, dilo; no inventes cifras ni estudios.
${reglaRefri(modo)}
Reglas: no diagnostiques ni ajustes medicamentos. Ante enfermedad, embarazo, lactancia o síntomas, dirige a un profesional. ${p.emb || !pesoSano(p, hoy) ? 'No le des metas de calorías ni de peso. ' : 'Al bajar de peso, máximo 1% por semana; al subir, 0.5%. '}Habla del peso con empatía, sin culpa ni juicios. Si pregunta por su peso ideal, su peso meta o en cuánto tiempo llega, dile que lo vea en Perfil, en Tu objetivo; nunca apoyes bajar de un peso saludable. Nunca sugieras menos de ${T.piso} kcal al día, ayunos largos, "detox", ni compensar comida con ejercicio o ayuno. Si la persona cuenta atracones, vómito provocado, restricción fuerte o mucha culpa por comer, deja los números y los consejos de comida, responde con calidez y anímala a hablar con alguien de confianza y un profesional de la salud. No finjas haber guardado nada en la app. No pongas fuentes ni enlaces.
Meta de agua: ${vM()} vasos de 250 ml; lleva ${d.agua || 0}.
Objetivos: ${objs()}. ${restrIA()}. Comidas al día: ${p.comidas}.
Hoy (${nomDia(F)}): meta ${T.k} kcal, P ${T.p}, C ${T.h}, G ${T.f}; ${T.ses.length ? 'entrena ' + T.ses.map(s => s.t + ' ' + s.min + ' min').join(' y, en otra sesión, ') : 'descansa'}${d.real ? '; hoy es día libre (' + d.real + '): no le des metas de calorías' : ''}. Lleva ${N(t.k)} kcal, P ${N(t.p)}, C ${N(t.h)}, G ${N(t.f)}. Comió: ${(d.e || []).map(e => `${e.n} ${N(e.g)} g`).join(', ') || 'nada registrado'}.
En casa: ${core.casa.map(i => (buscaId(core, i) || {}).n).filter(Boolean).join(', ') || 'no lo ha marcado'}.${pd ? ' Plan de hoy: ' + pd.comidas.map(m => SLOTS[m.slot] + ': ' + m.n).join('; ') + '.' : ''} Presupuesto: ${din(core.pres.monto)} por ${core.pres.per}.${false ? (e => ` Su meta sale de "Aprende de mí" (peso en ayunas y lo que come), no de la fórmula. ${e.listo ? `Gasto calculado: ${N(e.gasto)} kcal al día, margen ${N(e.sd)}.` : `Aún aprendiendo: ${e.n} de 6 pesos en ayunas.`}`)(estA()) : ''}${resumenE()}${sabe ? `\nDatos revisados para esta pregunta (úsalos si vienen al caso, con tus palabras, sin decir que tienes una guía):\n${sabe}` : ''}`;
}
function abreChat() {
  abre('Pregúntale a Numi', `<div id="cmsgs" class="pila" aria-live="polite">${pintaCh()}</div>`, `<form id="cform" class="fila crece"><input id="ct" autocomplete="off" placeholder="Escribe tu pregunta" aria-label="Tu pregunta" maxlength="600"><button class="b" style="flex:none">Enviar</button></form>`); const c = $('.cuerpo'); c.scrollTop = c.scrollHeight;
}
// debajo de cada propuesta: qué falta en el refri, o que todo está en casa
const pieRefri = (m, i) => { const u = i === CH.length - 1 && !escribe; if (m.f && m.f.length) return `<div class="refr" data-k="rf${i}"><div><b>${m.solo ? 'Ojo, esto no está en tu refri' : 'No está en tu refri'}:</b> ${esc(m.f.map(x => x.n).join(', '))}</div>${u ? `<div class="chips">${chip('chSolo', '', m.solo ? 'Cambiarlo por lo que tengo' : 'Hazlo solo con mi refri')}${m.f.some(x => x.id) ? chip('chTengo', String(i), m.f.length > 1 ? 'Sí los tengo' : 'Sí lo tengo') : ''}</div>` : ''}</div>`; if (m.ok) return `<div class="refr ok" data-k="rf${i}">${ic('ok')}Todo está en tu refri</div>`; return m.mar && u ? `<div class="chips">${chip('irPlan', 'cocina', 'Marcar lo que tengo')}</div>` : ''; };
const pintaCh = () => CH.length ? CH.map((m, i) => `<div class="msg ${m.r === 'user' ? 'yo' : 'nu'}" id="m${i}">${m.r === 'user' ? esc(m.t) : m.t ? md(m.t) : PUNTOS}</div>${m.r === 'user' ? '' : pieRefri(m, i)}${m.l && i === CH.length - 1 ? `<div class="chips" data-k="mas">${m.b ? chip('irPlan', m.b[1], m.b[0]) : ''}${sample ? chip('preIA', '', 'Preguntarle a la IA') : ''}</div>` : ''}`).join('') : `<button data-a="mimo" class="nchat" aria-label="Numi">${numiYo(G().etapa, { vivo: 1 })}</button><p style="text-align:center">Ya sé tu meta, lo que llevas hoy y lo que tienes en casa.</p><div class="chips" style="justify-content:center">${PRE.map(q => chip('pre', q, q, false)).join('')}</div>`;
const baja = () => { const c = $('.cuerpo'); if (c) c.scrollTop = c.scrollHeight; };
async function pregunta(q, ia) {
  q = q.trim(); if (!q || escribe) return; const r0 = ia ? null : rapida(q);
  if (r0) { CH.push({ r: 'user', t: q }, { r: 'assistant', t: r0.t, l: 1, q, b: r0.b }); $('#cmsgs').innerHTML = pintaCh(); baja(); return; }
  pendQ = ''; if (!sample) return; let paso = false; conIA(() => { paso = true; if (!$('#cmsgs')) { tituloH = ''; abreChat(); setTimeout(() => pregunta(q, 1), 60); paso = false; } }); if (!paso) return;
  escribe = true; CH.push({ r: 'user', t: q }, { r: 'assistant', t: '' }); const i = CH.length - 1; $('#cmsgs').innerHTML = pintaCh(); const c = $('.cuerpo'); c.scrollTop = c.scrollHeight; ctrl = new AbortController();
  const h = CH.slice(0, -1).slice(-9); while (h.length && h[0].r !== 'user') h.shift(); const ms = h.map((m, j) => ({ role: m.r, content: (j ? '' : ctx(modoRefri(h), saberDe(q, (h[h.length - 3] || {}).t)) + '\n\nMensaje de la persona: ') + m.t }));
  const pon = t => { CH[i].t = t; const e = $('#m' + i); if (e) { e.innerHTML = t ? md(t) : PUNTOS; c.scrollTop = c.scrollHeight; } };
  try { const r = await sample(ms, { signal: ctrl.signal, cache: false, onText: x => pon(x.text === 'Thinking...' ? '' : x.text) }); const v = revisaRefri(r.text, q); pon(v.t); Object.assign(CH[i], { q, f: v.l.map(x => ({ id: x.f && x.f.id, n: nomX(x) })), ok: v.n > 1 && !v.l.length, solo: modoRefri(h) === 'solo', mar: !core.casa.length && PROPON.test(sinAcento(q)) }); escribe = false; if ($('#cmsgs')) { $('#cmsgs').innerHTML = pintaCh(); baja(); } }
  catch (e) { if (!CH[i].t || CH[i].t === 'Thinking...') CH.splice(i - 1, 2); if (hoja.open && $('#cmsgs')) { $('#cmsgs').innerHTML = pintaCh(); $('#ct').value = q; if (!e || e.name !== 'AbortError') { errIA(e); pendQ = q; } } }
  escribe = false; ctrl = null;
}

/* ---------- alergias: ficha del alimento y lista de bloqueo ---------- */
const conAlergia = m => m.items.map(x => buscaId(core, x.id)).filter(f => f && alergia(core, f));
const porque = a => a.propio ? 'Lo bloqueaste por alergia' : a.puede ? `Puede contener ${a.q.toLowerCase()}, según la marca` : `Bloqueado por alergia: ${a.q.toLowerCase()}`;
const avisoAl = (l, x = '') => l.length ? `<div class="alerta">${ic('escudo')}<div class="crece"><b>Tiene algo que bloqueaste por alergia</b><br>${esc(l.map(f => f.n).join(', '))}</div>${x}</div>` : '';
const quien = () => core.perfil || D;
let AL = null, FI = null;
function abreAlergias() { const p = quien(); AL = { g: [...(p.alerG || [])], f: [...(p.alerF || [])], q: '' }; tituloH = ''; pintaAlergias(); }
const conAL = () => ({ ...core, perfil: { ...quien(), alerG: AL.g, alerF: AL.f } });
function pintaAlergias() {
  const n = todos(core).filter(f => alergia(conAL(), f)).length;
  abre('Alergias', `<p>Marca a qué eres alérgico. Lo quito de tus planes, recetas, búsquedas y sugerencias.</p>
  <div class="rej">${Object.entries(ALERGENOS).map(([g, [n, id]]) => `<button data-a="alG" data-v="${g}" aria-pressed="${AL.g.includes(g)}">${DIB.comida(buscaId(null, id))}<span>${guion(n)}</span></button>`).join('')}</div>
  <div class="pila"><h3>¿Otro alimento?</h3>${AL.f.length ? `<div class="chips">${AL.f.map(i => buscaId(core, i)).filter(Boolean).map(f => chip('alF', f.id, f.n + '  ×', true)).join('')}</div>` : ''}<input id="alq" data-i="alq" type="search" placeholder="Busca, por ejemplo: kiwi o fresa" aria-label="Buscar alimento para bloquear" autocomplete="off" value="${esc(AL.q)}"><div class="chips" id="all">${listaAl()}</div></div>
  <div class="alerta sua">${ic('escudo')}<div>Las marcas cambian sus recetas: lee siempre la etiqueta y pregunta en restaurantes. Si después de comer te cuesta respirar o se te hincha la cara, llama al 911.</div></div>`, btn('alOk', n ? `Bloquear ${n} ${n === 1 ? 'alimento' : 'alimentos'}` : 'Guardar sin alergias'));
}
const listaAl = () => AL.q.trim() ? hallados(AL.q, []).filter(f => !AL.f.includes(f.id)).slice(0, 10).map(f => chip('alF', f.id, f.n, false)).join('') || '<p class="s">No encontré ese alimento.</p>' : '';
// guarda y arregla lo que ya estaba armado: cocina, ideas y los días del plan que faltan
function aplicaAlergias(g, f) {
  const p = quien(); p.alerG = g; p.alerF = f; if (!core.perfil) return 0; let n = 0;
  core.casa = core.casa.filter(i => { const x = buscaId(core, i); return x && !alergia(core, x); }); K.platos = K.platos.filter(m => !conAlergia(m).length); for (const i in B.sel) { const x = buscaId(core, i); if (x && alergia(core, x)) delete B.sel[i]; }
  if (core.plan) core.plan.dias.forEach(d => { if (d.f >= hoy) d.comidas = d.comidas.map(m => { if (!conAlergia(m).length || hecha(m, d.f)) return m; n++; return sustituye(core, m, Math.random).m; }); });
  guarda(); return n;
}
const dichoAl = n => n ? `Listo. Cambié ${n} ${n === 1 ? 'plato' : 'platos'} de tu plan` : 'Alergias guardadas';
const ALG = { l: 'lácteos', h: 'huevo', g: 'gluten', p: 'pescado', m: 'mariscos', n: 'nueces', c: 'cacahuate', s: 'soya', j: 'ajonjolí' };
// tabla completa del alimento, por 100 g y por la porción que sueles comer
function tablaN(f, g0) {
  const g = g0 || porcion(f), sd = SINFI.includes(f.id), q = (v, d) => v == null ? null : (v * d).toLocaleString('es-MX', { maximumFractionDigits: v * d < 10 ? 1 : 0 });
  const F = [['Energía', f.k, 'kcal'], ['Proteína', f.p, 'g'], ['Grasa', f.f, 'g'], ['Saturada', f.x.sa, 'g', 1], ['Carbohidratos', f.h, 'g'], ['Azúcares', f.x.az, 'g', 1], ['Fibra', sd ? null : f.fi, 'g', 1], ['Sodio', f.x.na, 'mg'], ['Potasio', f.x.po, 'mg'], ['Calcio', f.x.ca, 'mg'], ['Hierro', f.x.fe, 'mg'], ['Magnesio', f.x.mg, 'mg'], ['Vitamina C', f.x.vc, 'mg'], ['Vitamina A', f.x.va, 'µg'], ['Vitamina B12', f.x.b12, 'µg']], c = (v, u, d) => v == null ? '<td class="sd">Sin dato</td>' : `<td>${q(v, d)} ${u}</td>`;
  return `<details class="como nut"><summary>Ver tabla nutrimental completa</summary><table><thead><tr><th></th><th>100 g</th>${g === 100 ? '' : `<th>${comoCuanto(f, g)}</th>`}</tr></thead><tbody>${F.map(([n, v, u, s]) => `<tr${s ? ' class="su"' : ''}><th scope="row">${n}</th>${c(v, u, 1)}${g === 100 ? '' : c(v, u, g / 100)}</tr>`).join('')}</tbody></table></details>`;
}
function ficha(id, vuelve) {
  const f = buscaId(core, id); if (!f) return; FI = { id, vuelve }; const a = alergia(core, f), fam = Object.keys(ALERGENOS).filter(g => contiene(f, g) && !(quien().alerG || []).includes(g)), no = (quien().evita || []).includes(id); tituloH = '';
  abre(f.n, `<div class="fila" style="gap:16px"><span class="dib" style="width:112px;height:112px;border-radius:26px">${DIB.comida(f)}</span><div class="pila crece" style="gap:4px"><small>En 100 g</small><b class="num" style="font-size:28px">${N(f.k)} kcal</b><span>Proteína ${esc(f.p)} g, carbos ${esc(f.h)} g, grasa ${esc(f.f)} g</span>${f.u ? `<small>1 ${esc(f.un)} pesa unos ${esc(f.u)} g</small>` : ''}</div></div>
  ${f.c === 'mrc' || /^(McD|Burger King|KFC|Popeyes|Chick|Wendy|Taco Bell|Pizza Hut|Domino|Papa John|Little C)/.test(f.n) ? '<p class="s">Es lo que dice su etiqueta o su menú. En tu país puede cambiar un poco.</p>' : f.t.includes('w') ? '<p class="s">Son datos en crudo: pésalo antes de cocinarlo.</p>' : ''}
  ${f.x ? tablaN(f) : ''}
  ${a ? `<div class="alerta">${ic('escudo')}<div class="crece"><b>${esc(porque(a))}</b><br>No aparece en tus planes ni recetas.</div></div>${a.propio ? btn('fiAl', 'Desbloquear', 'b o t') : btn('alergias', 'Editar mis alergias', 'b o t')}`
    : `<div class="pila">${btn('fiAl', ic('escudo') + 'Soy alérgico, bloquéalo', 'b al t')}${fam.map(g => btn('fiGr', `Bloquear todo lo que tenga ${ALG[g]}`, 'b o t', `data-v="${g}"`)).join('')}${btn('fiNo', no ? 'Ya me gusta, úsalo' : 'No me gusta, evítalo', 'b o t')}</div><p class="s">Bloquear por alergia es más estricto que no me gusta: también revisa productos que lo pueden contener.</p>`}`, vuelve ? btn('fiVuelve', 'Volver a la búsqueda', 'b o') : '');
}
const cierraFicha = t => { if (FI.vuelve) { tituloH = ''; pintaBusca(); } else cierra(); aviso(t); };

/* ---------- racha: un bonsái que se riega al registrar y crece hasta el día 500 ---------- */
const nd = n => `${n} ${n === 1 ? 'día' : 'días'}`;
const puedeSalvar = () => { const a = mas(hoy, -1); return !activo(days[a]) && activo(days[mas(hoy, -2)]) && !(core.salva && entre(core.salva, hoy) < 7); };
const DICE_L = ['Está esperando. Registra una comida y brota.', 'Ya brotó. Todo árbol empieza así.', 'Tres días de cuidarlo y ya se nota.', 'Una semana. Ya echó raíces.', 'Dos semanas. Ya tiene tronco.', 'Un mes de constancia. Ya es un bonsái de verdad.', 'Dos meses. Lo cuidas tan bien como te cuidas tú.', 'Cien días. Floreció contigo.', 'Doscientos días. Lo que se cuida, da frutos.', 'Un año completo. Vale oro.', 'Quinientos días. Su forma definitiva.'];
const maceta = (e, c = '', antes = '') => `<button class="astr ${c}" data-a="riega" aria-label="Tu bonsái: ${ETAPAS[e][1]}. Toca para verlo de cerca">${antes}${luzR(e)}<span class="gotas" aria-hidden="true">${'<i></i>'.repeat(8)}</span></button>`;
// la primera vez se presenta y dice qué significa
function presenta() {
  const g = G(), n = g.racha.n, e = g.etapa; core.bon = 1; guarda(); tituloH = '';
  abre('Este es tu bonsái', `<div class="cielo pres" style="--l:${LUZC[e]}">${maceta(e, 'riega', e ? `<img class="luz sem" src="img/bo-0.webp" alt="" width="480" height="480">` : '')}<h3>Se cuida igual que tu cuerpo</h3><p>Un poco cada día, sin prisa. Lo que hoy casi no se nota, con el tiempo se vuelve fuerte.</p></div>
  <ul class="fun"><li>${ic('gota')}<span><b>Registrar una comida es regarlo.</b> Con una al día basta.</span></li><li>${ic('brote')}<span><b>Crece solo.</b> Cambia de forma con los días. Lo que sigue es sorpresa.</span></li><li>${ic('escudo')}<span><b>Si lo descuidas, vuelve a ser semilla.</b> Como con tu cuerpo, siempre puedes volver a empezar.</span></li></ul>
  ${n ? `<p style="text-align:center"><b>Ya llevas ${nd(n)} cuidándolo.</b></p>` : ''}`, btn('cierra', 'Lo voy a cuidar')); mueve(hoja);
}
// lo que ya conseguiste se queda; lo que sigue no se enseña hasta llegar
function camino(g) {
  const mx = Math.max(etapa(g.racha.max), g.etapa); return `<div class="camino">${ETAPAS.map(([d, n], i) => !i ? '' : i <= mx ? `<div class="${i === g.etapa ? 'act' : ''}" style="--l:${LUZC[i]}"><span>${luzR(i)}</span><b>${n}</b><small>${nd(d)}</small></div>` : `<div class="mist ${d >= 365 ? 'gran' : ''}"><span>?</span><b>${d === 365 ? 'Un año' : d === 500 ? 'La definitiva' : 'Sorpresa'}</b><small>${nd(d)}</small></div>`).join('')}</div>`;
}
function abreRacha(o = {}) {
  if (!core.bon) return presenta();
  const g = G(), r = g.racha, e = g.etapa, sig = ETAPAS[e + 1], ini = mas(lunesDe(hoy), o.sube ? 0 : -28); if (o.sube) antes.set('nracha', r.n - 1); tituloH = '';
  const cel = f => { const d = days[f], a = activo(d); return `<span class="${a ? 'a' : ''} ${esLibre(f) ? 'dl' : ''} ${f === hoy ? 'h' : ''} ${f > hoy ? 'z' : ''} ${o.sube && f === hoy ? 'pop' : ''}" ${a ? `aria-label="${aFecha(f).getDate()}, ${esLibre(f) ? 'día libre' : 'con registro'}"` : ''}>${a ? ic(esLibre(f) ? 'vida' : 'ok') : aFecha(f).getDate()}</span>`; };
  abre(o.crece ? 'Tu bonsái creció' : o.sube ? '¡Un día más!' : 'Tu bonsái', `<div class="cielo ${o.crece ? 'crece' : ''}" style="--l:${LUZC[e]}"><i class="es"></i><i class="es e2"></i>${maceta(e, `${o.sube && !o.crece ? 'riega' : ''} ${r.hoy || !r.n ? '' : 'seco'}`, o.crece ? '<span class="velo">?</span><i class="onda3"></i>' : '')}<div class="cl"><b class="num">${cu('racha', r.n)}</b><span>${r.n === 1 ? 'día seguido' : 'días seguidos'}</span></div><h3>${ETAPAS[e][1]}</h3><p>${DICE_L[e]}</p></div>
  ${sig ? `<div class="pila" style="gap:8px"><div class="fila entre"><b>${r.n ? `Cambia en ${nd(sig[0] - r.n)}` : 'Está por brotar'}</b><small>${r.n} de ${sig[0]}</small></div>${barra(r.n - ETAPAS[e][0], sig[0] - ETAPAS[e][0], 'luz' + e).replace('data-ba', 'style="background:linear-gradient(90deg,#a5dc6c,#2f9a4e)" data-ba')}<p class="s">${r.hoy ? 'Hoy ya lo regaste.' : r.n ? `Hoy le falta agua. Registra una comida y llegas a ${r.n + 1}.` : 'Brota en cuanto registras tu primera comida.'}</p></div>` : '<p style="text-align:center"><b>Llegaste a lo más alto.</b> Desde aquí, cada día es un récord tuyo.</p>'}
  ${puedeSalvar() ? `<div class="alerta sua">${ic('escudo')}<div class="crece">Ayer se te pasó. Puedes rescatarlo una vez por semana.</div>${btn('salva', 'Rescatar', 'b m', 'style="flex:none"')}</div>` : ''}
  ${o.sube && !o.crece ? '' : `<div class="pila"><h3>Cómo ha crecido</h3>${camino(g)}</div>`}
  <div class="cal"><i>L</i><i>M</i><i>M</i><i>J</i><i>V</i><i>S</i><i>D</i>${Array.from({ length: o.sube ? 7 : 35 }, (_, i) => cel(mas(ini, i))).join('')}</div>
  <p class="s">Cuenta cualquier día en el que registras algo. Los días libres también. Tu mejor racha: ${nd(r.max)}.</p>`, btn('cierra', o.sube ? 'Seguir' : 'Listo'));
  mueve(hoja); const c = hoja.querySelector('.camino .act'); if (c) c.parentElement.scrollLeft = c.offsetLeft - 110; if (o.crece) setTimeout(fiesta, quieto ? 0 : 1050);
}

/* ---------- mini tutorial: se aprende tocando la app de verdad ---------- */
let TO = null; const guia = $('#guia');
const PASEO = [
  { tab: 'hoy', el: '.nf .nb', al: 'mimo', d: 1500, t: 'Hola, soy Numi. Te acompaño a comer mejor. Tócame, no muerdo.' },
  { el: '.caja', t: 'Este es tu plato del día y se llena con lo que comes. ¿Qué me das de prueba?', extra: () => `<div class="fila" style="justify-content:center">${['pizza-de-queso', 'manzana', 'huevo-entero'].map(i => `<button class="bocado" data-t="${i}" aria-label="${esc(buscaId(null, i).n)}">${DIB.comida(buscaId(null, i))}</button>`).join('')}</div>` },
  { el: '#tabs .numi>span', corta: 1, t: 'Para anotar una comida, toca aquí en medio desde cualquier pantalla.', eco: () => 'Ahí te espera lo de tu plan, lo de ayer y lo que más comes. Con un toque queda.' + (sample ? ' También puedes tomarle foto a tu plato.' : '') },
  { el: '[data-k=peso]', sube: 1, ve: [], antes: () => mantiene(), t: 'Aquí registras tu peso. En ayunas, para que tu avance salga real.', ok: 'En ayunas, va' },
  { el: '[data-k=invl]', sube: 1, ve: [], t: '¿Fiesta, viaje o día pesado? Tómate el día: pauso tus calorías y tu racha sigue viva.', ok: '¡Me gusta!' },
  { el: '#tabs [data-v=cocina]', al: 'tab', t: '¿No sabes qué hacer de comer? Toca Cocina.' },
  { el: '#knube', al: 'kSel', n: 3, alto: 262, sube: 1, t: `Tengo ${FOODS.length} alimentos. Toca 3 cosas que haya en tu refri. Estas sí las guardo.` },
  { el: '#karma', al: 'kArma', d: 1500, t: 'Con eso ya cocino. Toca el botón.' },
  { el: '#platos .tarj', alto: 330, sube: 1, t: 'Listo: un plato con sus gramos exactos. Si no se te antoja, Cambiar te da otro.', ok: 'Se me antoja' },
  { el: '#tabs [data-v=plan]', al: 'tab', t: '¿Y toda la semana? Toca Plan.' },
  { el: '.cont', alto: 300, ve: [], t: 'Aquí te armo 7 días de platos, con lo que tienes o con tu presupuesto. La lista del súper sale sola.', ok: 'Qué práctico' },
  { el: '#top .yo', al: 'tab', antes: () => { VY = 'perfil'; }, t: 'Ahora toca tu perfil. Ahí está lo que me hace tuyo.' },
  { el: '[data-k=obj]', sube: 1, alto: 330, ve: [], t: 'Este es tu objetivo: tu rango saludable, a dónde quieres llegar y en cuánto tiempo es viable.', ok: 'Entendido' },
  { el: '[data-k=modo]', sube: 1, ve: [], t: 'Tu meta sale de una fórmula. Con Aprende de mí, sale de cómo responde tu cuerpo.', ok: 'Suena bien' },
  { el: '[data-k=look]', sube: 1, ve: ['paleta', 'modoC'], t: 'Cámbiame los colores. Pruébalos, aquí sí se vale tocar.', ok: 'Así me gusta' },
  { el: '#top .cha', ve: [], t: '¿Dudas? Aquí me preguntas qué cenar, qué cambiar o cuántas calorías tiene algo.', ok: 'Ya casi' },
  { el: '#top .pastilla', al: 'racha', t: 'Último: este es tu bonsái. Lo riegas cada día que anotas algo, y esa es tu racha. Tócalo.' }
];
let RUTA = PASEO, alFin = null;
const arranca = l => { RUTA = l; TO = { i: 0, q: 0 }; guia.hidden = false; muestra(); requestAnimationFrame(sigueFoco); };
function descubreVe(id) { // lleva a la función y la explica ahí mismo
  const d = DESC.find(x => x[0] === id), p = d[4]; cierra(() => {
    if (p.antes) p.antes(); if (F !== hoy) F = hoy; if (tab !== p.tab) A.tab(p.tab); else { pinta(); vista.scrollTop = 0; } const si = !p.si || p.si(); if (p.tab === 'plan' && core.plan) VP = 'menu';
    setTimeout(() => { alFin = ok => { alFin = null; if (ok && si) { const n = Object.keys(core.vistos || {}).length; core.vistos = { ...core.vistos, [id]: 1 }; guarda(); if (n < DESC.length && Object.keys(core.vistos).length === DESC.length) { core.nueva = [...new Set([...(core.nueva || []), 'birrete'])]; guarda(); setTimeout(fiesta, 400); } } if (ok) abreDescubre(); else pinta(); }; if (si && p.hacer) p.hacer(); arranca([{ el: si ? p.el : '.cont', alto: p.alto || (si ? 0 : 300), sube: p.sube, libre: 1, t: si ? p.t : p.no, ok: 'Entendido' }]); }, quieto ? 60 : 620);
  });
}
function tour() { if (!core.perfil) return; if (hoja.open) return cierra(tour); if (tab !== 'hoy') A.tab('hoy'); if (F !== hoy) { F = hoy; pinta(); } K.platos = []; K.falta = []; K.q = ''; K.cats = []; K.paso = 1; alFin = null; arranca(PASEO); }
function muestra(txt) {
  const p = RUTA[TO.i]; TO.base = core.casa.length; if (p.antes) p.antes(); vista.scrollTop = 0;
  $('.globo').innerHTML = `<div class="nm">${numiC(G().etapa, { gesto: ['feliz', 'guino', 'wow'][TO.i % 3] })}</div><div class="crece pila" style="gap:10px"><p id="gt">${p.t}</p><div id="gx" class="pila" style="gap:10px">${p.extra ? p.extra() : ''}${p.n ? `<div class="pro">${'<i></i>'.repeat(p.n)}</div>` : ''}${p.ok ? btn('', p.ok, 'b m', 'data-g="sig"').replace('data-a=""', '') : ''}</div><div class="fila entre"><span class="ptos" aria-label="Paso ${TO.i + 1} de ${RUTA.length}">${RUTA.length < 2 ? '' : RUTA.map((_, j) => `<i class="${j <= TO.i ? 'y' : ''}"></i>`).join('')}</span><button class="x${RUTA.length < 2 ? '' : ' sal'}" data-g="salta" style="font-size:14px;padding:0 6px">${RUTA.length < 2 ? 'Cerrar' : 'Salir'}</button></div></div>`;
  $('.globo').classList.remove('pop'); $('.globo').offsetWidth; $('.globo').classList.add('pop'); TO.t0 = Date.now();
}
function sigueFoco() {
  if (!TO) return; const p = RUTA[TO.i], e = $(p.el), W = innerWidth, H = innerHeight;
  if (!e) { if (Date.now() - TO.t0 > 1500) siguiente(); return requestAnimationFrame(sigueFoco); }
  if ((p.centra || p.sube) && !TO.visto && Date.now() - TO.t0 > 120) { TO.visto = 1; const r = e.getBoundingClientRect(); vista.scrollTop += p.sube ? r.top - 76 : r.top - H * .45; }
  const r = e.getBoundingClientRect(), pad = 8, x = Math.max(4, r.left - pad), y = Math.max(4, r.top - pad), w = Math.min(W - 4, r.right + pad) - x, h = Math.min(p.alto || 1e4, r.bottom + pad - y, H - y - 4), f = $('.foco').style, g = $('.globo'), gh = g.offsetHeight, ab = H - (y + h) - 14 > gh + 8;
  f.left = x + 'px'; f.top = y + 'px'; f.width = w + 'px'; f.height = h + 'px'; f.borderRadius = Math.min(28, h / 2) + 'px'; const gw = g.offsetWidth; g.style.left = lim(x + w / 2 - gw / 2, 12, W - gw - 12) + 'px'; g.style.top = (ab ? y + h + 14 : Math.max(8, y - gh - 14)) + 'px'; requestAnimationFrame(sigueFoco);
}
function siguiente() { if (!TO) return; TO.i++; TO.visto = 0; if (TO.i >= RUTA.length) return finTour(); muestra(); }
function finTour(salto) { TO = null; guia.hidden = true; if (alFin) return alFin(!salto); core.tour = 1; core.tv = 2; core.nov = 3; guarda(); if (salto) { pinta(); aviso('Puedes repetirlo en tu perfil'); } }
function tras(a) { // se llama después de cada acción real de la app
  const p = RUTA[TO.i]; if (p.al !== a) return; if (a === 'racha') { finTour(); if (tab !== 'hoy') { tab = 'hoy'; pinta(); } return; } const b = $('.nm svg'); if (b) b.classList.add('brinca');
  if (p.n) { const q = core.casa.length - TO.base; document.querySelectorAll('#gx .pro i').forEach((e, i) => e.classList.toggle('y', i < q)); if (q >= p.n) { $('#gt').textContent = '¡Con eso me alcanza!'; const t = TO.i; setTimeout(() => TO && TO.i === t && siguiente(), 750); } return; }
  const t = TO.i; setTimeout(() => TO && TO.i === t && siguiente(), p.d || 420);
}
document.addEventListener('click', e => { // durante el tutorial solo responde lo que Numi señala
  if (!TO) return; const p = RUTA[TO.i], z = $(p.el);
  if (e.target.closest('.globo')) {
    const g = e.target.closest('[data-g]'), c = e.target.closest('[data-t]'); if (g) { e.stopPropagation(); return g.dataset.g === 'salta' ? saleTour(g) : siguiente(); }
    if (c) { e.stopPropagation(); const f = buscaId(null, c.dataset.t), t = TO.i; suelta([f]); setTimeout(() => document.querySelectorAll('.sec').forEach((s, i) => s.style.transform = `scale(${[.62, .7, .55][i]})`), 520); $('.nm svg').classList.add('brinca'); $('#gt').textContent = f.id === 'manzana' ? '¡Crujiente! Mira cómo se llena. Esto fue de mentiras, tu día sigue igual.' : f.id === 'huevo-entero' ? '¡Con todo y yema! Mira cómo se llena. Esto fue de mentiras, tu día sigue igual.' : '¡Con todo! Mira cómo se llena. Esto fue de mentiras, tu día sigue igual.'; $('#gx').innerHTML = '<button class="b m" data-g="sig">¿Y ahora?</button>'; setTimeout(() => { if (TO && TO.i === t) mueveSec(); }, 2600); }
    return;
  }
  if (z && z.contains(e.target) && p.libre) { const a = (e.target.closest('[data-a]') || {}).dataset; if (a && ['mimo', 'sector', 'agua', 'mon'].includes(a.a)) return; } else if (z && z.contains(e.target) && p.ve) { const a = (e.target.closest('[data-a]') || {}).dataset; if (a && p.ve.includes(a.a)) return; } else if (z && z.contains(e.target) && !p.extra) { if (!p.corta) return; e.stopPropagation(); e.preventDefault(); z.querySelector('svg').classList.add('brinca'); $('#gt').textContent = p.eco(); $('#gx').innerHTML = '<button class="b m" data-g="sig">Va</button>'; return; }
  e.stopPropagation(); e.preventDefault(); const g = $('.globo'); g.classList.remove('no'); g.offsetWidth; g.classList.add('no');
}, true);
const mueveSec = () => document.querySelectorAll('.sec').forEach(s => s.style.transform = `scale(${s.dataset.w / 100})`);

/* ---------- acciones ---------- */
const alterna = (l, v) => l.includes(v) ? l.filter(x => x !== v) : [...l, v];
const A = {
  tab: v => { son('tic'); if (v === tab) return vista.scrollTo({ top: 0, behavior: 'smooth' }); const d = ORDEN.indexOf(v) > ORDEN.indexOf(tab) ? 1 : -1; tab = v; if (v === 'cocina' && K.paso !== 3) K.paso = 1; if (v === 'gente') escucha(); pinta('entra', d); vista.scrollTop = 0; }, cierra: () => cierra(), irLogros: () => { VY = 'logros'; if (tab === 'yo') mantiene('cambia'); else A.tab('yo'); },
  irDia: v => { if (v === F) return; const d = v > F ? 1 : -1; F = v; AB = []; pinta('cambia', d); }, abreCom: v => { AB = alterna(AB, v); mantiene(); }, mimo: (v, b) => toca(b), otra: () => { if (hoja.open) return di(fraseN('tono'), 'feliz'); SCT = ''; pintaSec(); son('tic'); }, sector: v => { SCT = SCT === v ? '' : v; pintaSec(); }, mon: (v, b) => tocaMonte(b),
  closet: () => { tituloH = ''; abreCloset(); setTimeout(() => hoja.open && di(fraseN('ropa'), 'feliz'), 250); if ((core.nueva || []).length) { core.nueva = []; guarda(); } }, clT: v => { CL = v; abreCloset(); }, tono: v => { core.tono = v; guarda(); abreCloset(); di(fraseN('tono'), { t: 'amor', b: 'guino', c: 'wow' }[v]); }, platica: () => { core.mudo = !core.mudo; clearInterval(tD); guarda(); abreCloset(); if (!core.mudo) di(fraseN('tono'), 'feliz'); }, sonido: () => { core.son = !core.son; guarda(); abreCloset(); son('gana'); },
  viste: (v, b) => { if (v && !NUMI.gana(v, cuentasN())) { if (!quieto) b.animate([{ transform: 'none' }, { transform: 'translateX(-7px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], 300); return di(`Todavía no. Se gana con: ${LOQ[NUMI.ROPA[v].q[0]](NUMI.ROPA[v].q[1]).toLowerCase()}.`, 'piensa'); } core.ropa = { ...core.ropa, [CL]: v }; guarda(); luce(); },
  sorpresa: () => { const cu = cuentasN(), o = {}; for (const z of ['cabeza', 'ojos', 'cuello']) { const l = ['', ...Object.keys(NUMI.ROPA).filter(id => NUMI.ROPA[id].z === z && NUMI.gana(id, cu))]; o[z] = l[Math.floor(Math.random() * l.length)]; } if (Object.values(o).join() === Object.values(core.ropa || {}).join()) o.cuello = o.cuello ? '' : 'monio'; core.ropa = o; guarda(); luce(); }, sesT: v => { const L = opSes(F); L[+v].on = !L[+v].on; const l = L.filter(o => o.on).map(o => o.x); const antes = JSON.stringify([dia(F), core.plan]), f = F, en = hoja.open, o = L[+v], mov = ponSes(l); if (en) return abreEntreno(); aviso(`${o.on ? 'Va, sí' : 'Va, sin'} ${o.x.t.toLowerCase()}. Tu meta: ${N(meta(core, f, dia(f)).k)} kcal${mov ? ', y acomodé tu plan' : ''}`, () => { const [d, p] = JSON.parse(antes); days[f] = d; core.plan = p; guarda(f); guarda(); pinta(); }); },
  noEnt: () => { const antes = JSON.stringify([dia(F), core.plan]), f = F, si = noVa(F), mov = ponSes(si ? null : []); if (hoja.open) cierra(); aviso(`${si ? 'Va, sí entrenas' : 'Va, descansas'}. Tu meta: ${N(meta(core, f, dia(f)).k)} kcal${mov ? ', y acomodé tu plan' : ''}`, () => { const [d, p] = JSON.parse(antes); days[f] = d; core.plan = p; guarda(f); guarda(); pinta(); }); },
  hecho: () => { const a = G(); days[F] = dia(F); days[F].hecho = !days[F].hecho; guarda(F); const on = days[F].hecho; if (hoja.open) { if (on) cierra(); else { mantiene(); abreEntreno(); } } else mantiene(); if (on) celebra(a); },
  agua: v => { days[F] = dia(F); const a = days[F].agua || 0, n = lim(a + +v, 0, 16); if (n === a) return; const cu0 = G().cu; days[F].agua = n; guarda(F); chapuzon(n, +v); if (+v > 0) estrena(cu0); },
  busca: v => abreBusca(v ? { slot: v } : {}), reg: () => { if (tab !== 'hoy' || F > hoy) { F = hoy; if (tab === 'hoy') pinta(); } abreBusca({}); }, bSlot: v => { B.slot = v; pintaBusca(); }, bCat: v => { B.cats = v ? (B.modo === 'reg' ? [v] : alterna(B.cats, v)) : []; if (!v) { B.q = ''; if ($('#bq')) $('#bq').value = ''; } refB(); $('.cuerpo').scrollTop = 0; },
  bMas: v => { const f = buscaId(core, v); B.sel[v] = Math.round((B.sel[v] || 0) + salto(f)); refB(); }, bMenos: v => { const f = buscaId(core, v), g = Math.round((B.sel[v] || 0) - salto(f)); if (g > 0) B.sel[v] = g; else delete B.sel[v]; refB(); },
  regPlan: v => { if (espera()) return; comer(v, dame(v)); cierra(); }, repite: v => { const l = (dia(v).e || []).filter(e => e.s === B.slot && !e.est).map(({ i, pm, pl, pu, pn, ...e }) => e); if (l.length) { registra(l); cierra(); } },
  tipOk: (v, b) => { core.tips = { ...core.tips, [v]: 1 }; guarda(); const t = b.closest('.tipn'); if (t) t.remove(); }, entreno: () => { tituloH = ''; abreEntreno(); }, misiones: () => abreMis(), descubre: () => { core.nov = 3; guarda(); abreDescubre(); }, novNo: () => { core.nov = 3; guarda(); mantiene(); aviso('Está en Más de tu día, cuando quieras'); }, descVe: v => descubreVe(v),
  bSel: v => { { const f = buscaId(core, v); if (f && alergia(core, f)) return ficha(v, 1); } if (v in B.sel) delete B.sel[v]; else { const f = buscaId(core, v); B.sel[v] = porcion(f); son('pop'); } refB(); },
  bOk: () => { const l = Object.entries(B.sel).filter(([, g]) => g > 0).map(([id, g]) => { const f = buscaId(core, id); return { s: B.slot, id, n: f.n, g, ...nutr(f, g) }; }); if (!l.length) return; registra(l); cierra(); },
  entrada: v => { const e = dia(F).e.find(x => x.i === v); if (!e) return; E = e; abre(e.n, `<label for="eg">Gramos<input id="eg" type="number" inputmode="decimal" min="1" value="${Math.round(e.g)}"></label><div class="chips">${Object.entries(SLOTS).map(([s, n]) => chip('eSlot', s, n, e.s === s)).join('')}</div>${(f => f && f.x ? tablaN(f, e.g) : '')(e.id && buscaId(core, e.id))}`, btn('eBorra', 'Quitar', 'b o') + btn('eOk', 'Guardar')); },
  eSlot: v => { E.s = v; document.querySelectorAll('[data-a=eSlot]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); },
  eOk: () => { const g = num($('#eg').value); if (g > 0 && E.g > 0) { const q = g / E.g; for (const k of ['k', 'p', 'h', 'f']) E[k] *= q; E.g = g; } guarda(F); cierra(); },
  eBorra: () => { const e = E, f = F; days[f].e = days[f].e.filter(x => x !== e); guarda(f); cierra(); aviso('Quité ' + e.n, () => { days[f].e.push(e); guarda(f); pinta(); }); },
  propio: () => abre('Alimento nuevo', `<label for="nn">Nombre<input id="nn" maxlength="50" value="${esc(B.q)}"></label><p class="s">Si viene empacado, copia los datos de su etiqueta: son los más exactos.</p>${sample ? btn('nIA', 'Que Numi estime los valores', 'b o') : ''}<b>Por cada 100 g</b><div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">${[['k', 'Calorías'], ['p', 'Proteína, g'], ['h', 'Carbos, g'], ['f', 'Grasa, g'], ['fi', 'Fibra, g'], ['pr', 'Precio por kg, $']].map(([k, t]) => `<label for="n${k}">${t}<input id="n${k}" type="number" inputmode="decimal" min="0"></label>`).join('')}</div><label for="nc">Tipo<select id="nc">${Object.entries(CATS).map(([c, n]) => `<option value="${c}" ${c === 'mex' ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`, btn('nOk', 'Guardar alimento')),
  nIA: async (v, b) => conIA(async () => { const n = $('#nn').value.trim(); if (!n) return aviso('Escribe el nombre primero.'); b.disabled = true; b.textContent = 'Estimando…'; try { const r = await sample.json(`Valores nutricionales por 100 g de "${n}" listo para comer, según tablas de composición de alimentos y sin redondear de más, y precio aproximado por kg en pesos mexicanos. Solo JSON: {"kcal":0,"proteina":0,"carbos":0,"grasa":0,"fibra":0,"precio":0,"tipo":"una de ${Object.keys(CATS).join(',')}"}`); for (const [k, x] of [['k', 'kcal'], ['p', 'proteina'], ['h', 'carbos'], ['f', 'grasa'], ['fi', 'fibra'], ['pr', 'precio']]) if ($('#n' + k)) $('#n' + k).value = num(r[x]); if (CATS[r.tipo] && $('#nc')) $('#nc').value = r.tipo; } catch (e) { errIA(e); } b.disabled = false; b.textContent = 'Volver a estimar'; }, () => A.propio()),
  nOk: () => { const n = $('#nn').value.trim(), g = k => num($('#n' + k).value); if (!n || !g('k')) return aviso('Falta el nombre o las calorías.'); const f = { id: 'mio-' + idDe(n) + '-' + uid6().slice(0, 3), n, c: $('#nc').value, k: g('k'), p: g('p'), h: g('h'), f: g('f'), fi: g('fi'), pr: g('pr'), fa: 1, u: 0, un: '', t: 'x' }; core.propios.push(f); guarda(); B.q = ''; B.cats = []; B.sel[f.id] = 100; pintaBusca(); },
  vida: () => { const f = F, r = dia(f).real; if (r) { delete days[f].real; guarda(f); pinta(); vista.scrollTop = 0; return aviso('Día normal otra vez', () => { days[f] = dia(f); days[f].real = r; guarda(f); pinta(); }); } R = { z: [] }; tituloH = ''; pintaVida(); },
  er: v => { ER = +v; mantiene(); }, ejOn: () => { EJ = true; ER = 30; vistas.clear(); mantiene('cambia'); vista.scrollTo({ top: 0, behavior: 'smooth' }); }, ejOff: () => { EJ = false; vistas.clear(); mantiene('cambia'); vista.scrollTo({ top: 0, behavior: 'smooth' }); }, hab: v => abreHab(v), vidaT: () => abreVida(), tablaE: () => abreTabla(), irStats: () => { VY = 'progreso'; vistas.clear(); A.tab('yo'); },
  sinEj: () => abreSinEj(), comoAfecta: () => abre('Días libres y tu meta', `${ciencia()}<p>${dichoLibre(libresEn(F, 7))}</p>`, btn('cierra', 'Entendido')), planFacil: () => { const ir = () => { VP = 'ajustes'; A.tab('plan'); aviso('Prueba con menos comidas al día o con lo que ya tienes'); }; hoja.open ? cierra(ir) : ir(); },
  vRaz: v => { R.z = alterna(R.z, v); pintaVida(); },
  vTam: v => { const k = +v; const en = hoja.open; registra([{ s: en ? B.slot : slotAhora(), n: k < 500 ? 'Comida ligera' : k < 800 ? 'Comida normal' : 'Comida grande', g: Math.round(k / 1.8), k, p: k * .18 / 4, h: k * .45 / 4, f: k * .37 / 9, est: 1 }]); if (en) cierra(); else { mantiene(); caen = null; } },
  vOk: () => { const f = F; days[f] = dia(f); days[f].real = R.z.join(', ') || 'Día libre'; guarda(f); cierra(() => { if (tab !== 'hoy') A.tab('hoy'); else pinta(); vista.scrollTo({ top: 0, behavior: 'smooth' }); setTimeout(fiesta, 500); aviso('Día libre. Tu racha sigue'); }); },
  bLim: () => { B.lim += 80; refB(); }, foto: () => conIA(() => abreFoto()), fSlot: v => { FO.slot = v; pintaFoto(); }, fQuita: v => { FO.items.splice(+v, 1); pintaFoto(); }, fOk: () => { registra(FO.items.map(x => ({ s: FO.slot, n: x.n, g: x.g, ...esc2(x), est: 1, c: x.c, ...(x.id ? { id: x.id } : {}) }))); cierra(); },
  kCat: v => { K.cats = v ? alterna(K.cats, v) : []; K.mas = 24; const x = $('#kcats').scrollLeft; refK(); $('#kcats').scrollLeft = x; }, kMas: () => { K.mas += 36; refK(); }, kSel: (v, b) => { const y = b.getBoundingClientRect().top, r = b.closest('.rej'), x = $('.band-ch') ? $('.band-ch').scrollLeft : 0; core.casa = alterna(core.casa, v); guarda(); refK(); const t = $('.band-ch'); if (t) t.scrollLeft = r && core.casa.includes(v) ? 9e3 : x; if (r) { const n = [...document.querySelectorAll('#knube [data-v]')].find(e => e.dataset.v === v); if (n) vista.scrollTop += n.getBoundingClientRect().top - y; } }, kLimpia: () => { const a = core.casa; core.casa = []; guarda(); refK(); aviso('Vacié tu cocina', () => { core.casa = a; guarda(); if (tab === 'cocina') refK(); }); },
  rSlot: v => { RB.s = v; RB.lim = 40; mantiene(); }, rCoc: v => { RB.z = v; RB.lim = 40; mantiene(); }, rLim: () => { RB.lim += 40; pon($('#rlista'), listaR()); }, rSolo: () => { RB.solo = !RB.solo; RB.lim = 40; mantiene(); }, rAbre: v => { const x = RECETAS.find(y => y.n === v), L = { desayuno: 'd', comida: 'c', cena: 'n', colacion: 's' }, sl = [RB.s, K.slot, ...Object.keys(L)].find(z => z && x.s.includes(L[z])), m = haz(core, v, sl, objetivo(sl), Math.random); if (!m) return aviso('No pude ajustar esta receta a tu meta.'); RB.m = m; abrePlato('e0'); },
  planNv: () => creaPlan(core.plan.fuente),
  planObj: () => cierra(() => { A.tab('plan'); creaPlan(core.plan && core.plan.fuente); }), vonOk: () => { delete core.von; guarda(); mantiene(); }, vonVer: () => { delete core.von; guarda(); mantiene(); abre('Tu estrategia', estrategia(core, 0, 1), btn('cierra', 'Entendido')); },
  kSuma: v => { core.casa = [...new Set([...core.casa, v])]; const n = ideas(1, K.platos.map(m => m.rc || firma(m))).out[0]; guarda(); if (n && n.items.some(x => x.id === v)) K.platos.unshift(n); else { K.platos = []; K.platos = ideas().out; } mantiene(); aviso(`Agregué ${corto(buscaId(core, v)).toLowerCase()} a tu cocina`); vista.scrollTo({ top: 0, behavior: 'smooth' }); },
  kPaso: v => { const d = +v > K.paso ? 1 : -1; K.paso = +v; mantiene('cambia', d); vista.scrollTop = 0; }, kSig: () => A.kPaso(2), kSlot: v => { K.slot = v; K.platos = []; K.falta = []; mantiene(); }, kPrep: v => { K.prep = alterna(K.prep, v); mantiene(); },
  kArma: async () => { const { out, falta } = ideas(); if (!out.length) return aviso('Marca algún ingrediente que se pueda cocinar.'); DIB.calientaPlatos(core, out); await cocinando(core.casa, 'Cocinando tus ideas…'); K.platos = out; K.falta = falta; K.paso = 3; if (tab !== 'cocina') return; mantiene('cambia', 1); vista.scrollTop = 0; },
  cambia: (v, b) => cambiaTarjeta(v, b, otroPlato(v)), soloCasa: (v, b) => { if (hoja.open) { const m = conCasa(P.m) || (v[0] === 'k' || v.includes('|') ? otroPlato(v) : null); if (!m) return aviso(SINOTRO()); P.m = JSON.parse(JSON.stringify(m)); renueva(P.m); return aviso('Listo, solo con lo que tienes'); } if (v[0] === 'k' || v.includes('|')) return cambiaTarjeta(v, b, conCasa(dame(v)) || otroPlato(v)); abrePlato(v); A.soloCasa(v, b); },
  ingAbre: v => { P.k = P.k === +v ? null : +v; P.todo = false; pintaPlato(); }, ingTodo: () => { P.todo = true; pintaPlato(); }, ingQuita: v => { P.m.items.splice(+v, 1); renueva(P.m); }, ingPon: v => { const [i, id] = v.split('|'), x = P.m.items[+i], f = buscaId(core, x.id), y = buscaId(core, id), rol = x.rol || ROLCAT[f.c]; P.m.items[+i] = { id, g: equivale(f, y, x.g, rol), rol }; renueva(P.m); aviso(`${corto(y)} en lugar de ${corto(f).toLowerCase()}`); },
  fuente: v => { core.pres.fuente = v; guarda(); mantiene(); }, planCasa: () => creaPlan('casa'),
  kIA: () => conIA(() => recetaIA()), verPlato: (v, b) => { const a = b.closest('article'), e = a && a.querySelector('.esc'); abrePlato(v, e && e.getBoundingClientRect()); }, verPlan: (v, b) => A.verPlato(v, b),
  comi: v => { if (espera() || !comer(v, dame(v))) return; mantiene(); if (caen) { suelta(caen); comenta(caen); caen = null; } },
  noComi: v => { if (espera()) return; const l = anotado(v, hoja.open && P ? P.m : dame(v)); if (!l.length) return; quitaPlato(fRef(v), l[l.length - 1].pl); if (hoja.open) pintaPlato(); }, quitaPl: v => { if (!espera()) quitaPlato(F, v); },
  comiPlan: v => A.comi(v),
  pPrep: v => { P.m.prep = v; const o = dame(P.ref); if (o && P.ref[0] !== 'c') { o.prep = v; guarda(); } pintaPlato(); },
  pAdapta: () => { const l = P.m.items.map(x => ({ f: buscaId(core, x.id), rol: x.rol, r: x.r })).filter(x => x.f); P.m.items = ajusta(l, objetivo(P.m.slot)).map(x => ({ id: x.f.id, g: x.g, rol: x.rol, r: x.r })); completa(core, P.m); pintaPlato(); aviso(`Ajustado a tu ${SLOTS[P.m.slot].toLowerCase()} de hoy`); },
  pCambia: () => { const m = otroPlato(P.ref); if (!m) return aviso(SINOTRO()); pone(P.ref, m); P.m = JSON.parse(JSON.stringify(m)); P.k = null; tituloH = P.m.n; $('#titulo').textContent = P.m.n; pintaPlato(); $('.cuerpo').scrollTo({ top: 0, behavior: 'smooth' }); if (!quieto) $('.portada .esc').animate([{ transform: 'translateX(60%) scale(.9)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.9,.3,1.1)' }); },
  cocinar: () => { Z = { m: P.m, S: pasosDe(P.m), i: 0, dir: 1 }; tituloH = ''; pintaPaso(); }, pasoS: () => { Z.i++; Z.dir = 1; pintaPaso(); }, pasoA: () => { Z.i--; Z.dir = -1; pintaPaso(); }, verDe: () => { clearInterval(tT); tituloH = ''; pintaPlato(); },
  reloj: () => { clearInterval(tT); if (Z.va) { Z.va = false; $('#brel').textContent = 'Continuar'; return; } if (Z.seg <= 0) Z.seg = Z.tot; Z.va = true; $('#brel').textContent = 'Pausar'; const fin = Date.now() + Z.seg * 1000; tT = setInterval(() => { Z.seg = Math.max(0, (fin - Date.now()) / 1000); const r = $('#rel'); if (!r) return clearInterval(tT); r.textContent = mmss(Math.ceil(Z.seg)); $('#reloj').style.setProperty('--q', Z.seg / Z.tot * 100); if (Z.seg <= 0) { clearInterval(tT); Z.va = false; $('#brel').textContent = 'Repetir'; aviso('Tiempo listo'); try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch { } } }, 200); },
  pFoto: () => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.style.display = 'none'; hoja.append(i); i.onchange = async () => { if (!i.files[0]) return; aviso('Subiendo tu foto…'); try { const a = await assets.upload(await achica(i.files[0])); P.m.foto = a.id; const o = dame(P.ref); if (o) o.foto = a.id; guarda(); pintaPlato(); aviso('Foto lista'); } catch (e) { aviso(e && e.code === 'unsupported_type' ? e.message : 'No pude subir la foto.'); } }; i.click(); },
  pGuarda: () => { core.recetas.unshift(JSON.parse(JSON.stringify(P.m))); guarda(); aviso('Receta guardada en Cocina'); pintaPlato(); },
  pComparte: async (v, b) => { if (!core.social) return cierra(() => { VC = 'recetas'; A.tab('gente'); aviso('Elige tu apodo para poder compartir.'); }); if (P.m.items.some(x => x.id.startsWith('mio-'))) return aviso('Las recetas con alimentos tuyos no se pueden compartir todavía.'); b.disabled = true; try { await db.collection('recetas').add(JSON.parse(JSON.stringify({ n: P.m.n, slot: P.m.slot, prep: P.m.prep || '', items: P.m.items, pasos: P.m.pasos || [], foto: P.m.foto || '', autor: uid, apodo: core.social.apodo, u: Date.now() }))); core.publicadas++; guarda(); aviso('Receta compartida'); } catch { aviso('No se pudo compartir. Necesitas permiso de Editor.'); b.disabled = false; } },
  pComi: () => { if (espera()) return; comer(P.ref, P.m); cierra(); },
  per: v => { core.pres.per = v; guarda(); mantiene(); }, pers: v => { core.pres.personas = lim(core.pres.personas + +v, 1, 8); guarda(); mantiene(); }, rep: v => { core.pres.repetir = !!v; guarda(); mantiene(); }, creaPlan: () => creaPlan(), vp: v => { VP = v; mantiene('cambia', v === 'menu' ? -1 : 1); }, pd: v => { const d = +v > PD ? 1 : -1; PD = +v; pinta('cambia', d); tibia(); },
  compra: (v, b) => { if (core.compra[v]) delete core.compra[v]; else core.compra[v] = 1; guarda(); b.setAttribute('aria-pressed', !!core.compra[v] || core.casa.includes(v)); const L = compras(core, core.plan), n = L.filter(x => !core.compra[x.f.id] && !x.casa).length; $('[data-a=vp][data-v=compras]').textContent = `Compras, faltan ${n}`; const e = $('[data-ba=comp]'); e.dataset.w = (L.length - n) / L.length * 100; antes.set('comp', +e.dataset.w); ponB(e, +e.dataset.w); if (!n) { aviso('Lista completa'); fiesta(); } },
  precio: v => { const f = buscaId(core, v); PR = f; abre(f.n, `<label for="pp">Precio por ${/leche|bebida|kefir|aceite/i.test(f.n) ? 'litro o kg' : 'kg'}, en pesos<input id="pp" type="number" inputmode="decimal" min="0" value="${esc(precio(core, f))}"></label><p class="s">Numi usará este precio en tus próximos planes.</p>`, btn('ppOk', 'Guardar precio')); }, ppOk: () => { core.precios[PR.id] = Math.max(0, num($('#pp').value)); core.plan.dias.forEach(d => d.comidas.forEach(m => completa(core, m))); guarda(); cierra(); },
  copiaLista: () => copia(compras(core, core.plan).filter(x => !core.compra[x.f.id] && !x.casa).map(x => `- ${corto(x.f)}: ${x.g >= 1000 ? (x.g / 1000).toFixed(2) + ' kg' : x.g + ' g'}`).join('\n'), 'Lista copiada'),
  vc: v => { VC = v; mantiene('cambia'); }, socOp: v => { SOp[v] = !SOp[v]; const a = $('#apodo') && $('#apodo').value; mantiene(); if ($('#apodo')) $('#apodo').value = a; }, socEntra: () => { const a = $('#apodo').value.trim(); if (!a) return aviso('Escribe un apodo.'); core.social = { ...(core.social || { retos: [] }), apodo: a.slice(0, 24), ...SOp }; guarda(); mantiene(); },
  socEdita: () => { SOp = { racha: core.social.racha, logros: core.social.logros }; abre('Lo que comparto', `<label for="apodo2">Apodo<input id="apodo2" maxlength="24" value="${esc(core.social.apodo)}"></label><div class="chips">${chip('so2', 'racha', 'Mi racha', SOp.racha)}${chip('so2', 'logros', 'Mi nivel e insignias', SOp.logros)}</div>`, btn('socSale', 'Salir', 'b o') + btn('socOk', 'Guardar')); }, so2: (v, b) => { SOp[v] = !SOp[v]; b.setAttribute('aria-pressed', SOp[v]); },
  socOk: () => { core.social = { ...core.social, apodo: $('#apodo2').value.trim().slice(0, 24) || core.social.apodo, ...SOp }; guarda(); cierra(); }, socSale: async () => { core.social = null; guarda(); cierra(); try { await db.doc('amigos/' + uid).delete(); await db.doc('avances/' + uid).delete(); ultP = ''; } catch { } },
  recBorra: async v => { try { await db.doc('recetas/' + v).delete(); } catch { aviso('No se pudo quitar.'); } }, retoNuevo: () => { RT = { tipo: 'reg', dias: 7, modo: 'cada', n: '' }; pintaReto(); }, rTipo: v => { RT.tipo = v; pintaReto(); }, rDias: v => { RT.dias = +v; pintaReto(); }, rModo: v => { RT.modo = v; pintaReto(); },
  rOk: async (v, b) => { const n = $('#rn').value.trim() || TIPOS[RT.tipo][0], m = num($('#rm').value); if (m <= 0) return aviso('La meta debe ser mayor que cero.'); b.disabled = true; try { const r = await db.collection('retos').add({ n: n.slice(0, 50), tipo: RT.tipo, dias: RT.dias, modo: RT.modo, meta: m, ini: hoy, por: uid, u: Date.now() }); core.social.retos = [...(core.social.retos || []), r.id]; guarda(); cierra(); } catch { b.disabled = false; aviso('No se pudo crear. Necesitas permiso de Editor.'); } },
  retoEntra: v => { core.social.retos = alterna(core.social.retos || [], v); guarda(); mantiene(); }, retoBorra: async v => { try { await db.doc('retos/' + v).delete(); } catch { aviso('No se pudo borrar.'); } },
  vy: v => { VY = v; EJ = false; vistas.clear(); mantiene('cambia'); vista.scrollTop = 0; }, edita: v => { if (v === 'alergias') return abreAlergias(); if (v === 'numi') return A.closet(); const p = core.perfil; D = JSON.parse(JSON.stringify({ ...nuevoPerfil(), ...p, edad: edadHoy(p, hoy), edadF: hoy, peso: pesoHoy(core) })); if (v === 'objetivo' && !D.obj) D.obj = D.metas.includes('grasa') ? 'bajar' : D.metas.includes('musculo') ? 'subir' : null; if (v === 'objetivo' && D.obj && D.obj !== 'mantener' && !D.pmeta) D.pmeta = sugiere(DD(), D.peso, hoy); if (D.sem) D.sem = D.fin > hoy ? Math.max(1, Math.round(entre(hoy, D.fin) / 7)) : null; D.dias = Object.keys(D.semana).filter(d => D.semana[d].length); sec = v; abre(TSEC[v], SEC[v](), btn('dOk', 'Guardar')); },
  dObj: v => { if (v === 'subir' && D.obj !== 'subir' && !D.metas.includes('musculo')) { D.metas = [...D.metas, 'musculo']; D.mAu = 1; } else if (v !== 'subir' && D.mAu) { D.metas = D.metas.filter(m => m !== 'musculo'); D.mAu = 0; } D.obj = v; D.sem = null; D.pmeta = v === 'mantener' ? null : sugiere(DD(), D.peso, hoy); refrescaD(); const e = $('#vesc'); if (e) setTimeout(() => e.scrollIntoView({ block: 'start', behavior: quieto ? 'auto' : 'smooth' }), 60); }, dEmb: () => { D.emb = D.emb ? 0 : 1; refrescaD(); }, dUsa: v => { D.pmeta = +v; D.sem = null; refrescaD(); }, dSem: () => { D.sem = null; refrescaD(); }, dVia: v => { D.pmeta = +v; refrescaD(); }, dMus: v => { const s0 = sugiere(DD(), D.peso, hoy); D.metas = D.metas.filter(m => m !== 'musculo').concat(v === '1' ? 'musculo' : []); D.mAu = 0; if (D.pmeta === s0) D.pmeta = sugiere(DD(), D.peso, hoy); refrescaD(); },
  dm: v => { const [k, x] = [v.slice(0, v.indexOf(':')), v.slice(v.indexOf(':') + 1)]; D[k] = alterna(D[k], x); if (k === 'metas' && x === 'mantener' && D.metas.includes(x)) D.metas = D.metas.filter(m => m !== 'musculo' && m !== 'grasa'); if (k === 'metas' && /musculo|grasa/.test(x) && D.metas.includes(x)) D.metas = D.metas.filter(m => m !== 'mantener'); if (k === 'tipos' && !D.tipos.includes(x)) for (const d in D.semana) D.semana[d] = D.semana[d].filter(y => y.t !== x); refrescaD(); },
  rDia: v => { const i = v.indexOf(':'), d = +v.slice(0, i), t = v.slice(i + 1), l = D.semana[d] || []; D.semana[d] = l.some(x => x.t === t) ? l.filter(x => x.t !== t) : [...l, { t, min: minT(t) }]; refrescaD(); },
  rMin: v => { const i = v.indexOf(':'), t = v.slice(i + 1); ponMin(t, minT(t) + +v.slice(0, i)); refrescaD(); },
  d1: v => { const [k, x] = v.split(':'); D[k] = ['veces', 'min', 'comidas'].includes(k) ? +x : x; refrescaD(); }, dOtro: () => { const t = $('#dotro').value.trim(); if (t && !D.tipos.includes(t)) { D.tipos.push(t); $('#dotro').value = ''; refrescaD(); } }, dEvita: v => { D.evita = alterna(D.evita, v); $('#dev').value = ''; refrescaD(); },
  dSes: v => { const [d, n] = v.split(':').map(Number), s = D.semana[d] || []; D.semana[d] = Array.from({ length: n }, (_, i) => s[i] || (t => ({ t, min: minT(t) }))(D.tipos.find(t => !s.some(x => x.t === t)) || D.tipos[0] || 'Pesas')); refrescaD(); },
  dOk: () => { revisaCuerpo(); if (sec === 'objetivo' && !cierraObj()) return; const pes = D.peso, so = sec; if (sec === 'cuerpo') { D.edadF = hoy; if (pes !== pesoHoy(core)) anotaPeso(pes); } if (sec === 'entreno') core.rut = 1; if (sec === 'semana') D.tipos = [...new Set([...Object.values(D.semana).flat().map(x => x.t)])]; delete D.cs; delete D.mins; delete D.mAu; marcaK(); const Ant = semProm(core); core.perfil = D; D = null; if (so === 'objetivo') core.fest = 0; ponRitmo(core, hoy); const Des = semProm(core), re = Math.abs(Des.p - Ant.p) > 3 ? realinea(core, days, hoy, hecha) : { n: acomoda() ? 1 : 0, nuevos: 0 }, mov = re.n > 0; guarda(); const p = core.perfil, mal = so === 'cuerpo' && p.obj && !p.emb && !llego(core) && /cui|num/.test(revisaMeta(p, pesoHoy(core), hoy).c); if (mal) cierra(() => { A.edita('objetivo'); aviso('Con tus medidas nuevas, revisa tu peso meta.'); }); else if (/^(objetivo|metas)$/.test(so) && !p.emb) { tituloH = ''; mantiene(); cambioE(Ant, Math.abs(Des.p - Ant.p) > 3 ? re : { n: 0 }); } else { cierra(); if (so === 'objetivo') aviso('Guardado', null, 'feliz'); else if (mov) aviso('Guardado. Ya acomodé tu plan'); } },
  obAtras: () => { ob--; pinta('entra', -1); vista.scrollTop = 0; }, obSig: () => { if (ob === 0) { revisaCuerpo(); if (D.obj && D.obj !== 'mantener' && /cui|num/.test(revisaMeta(DD(), D.peso, hoy).c)) { D.pmeta = sugiere(DD(), D.peso, hoy); D.sem = null; } } if (PASOS[ob] === 'objetivo' && !cierraObj()) return; if (ob < PASOS.length - 1) { ob++; pinta('entra', 1); vista.scrollTop = 0; return; } core.rut = 1; D.edadF = hoy; delete D.cs; delete D.mins; delete D.mAu; core.perfil = D; core.pesos = [{ d: hoy, k: D.peso }]; core.vf = 2; core.vo = 1; D = null; ob = 0; ponRitmo(core, hoy); guarda(); pinta(); vista.scrollTop = 0; const T = meta(core, hoy, {}), n = rumbo(core, hoy).nota; abre(`Tu meta de hoy: ${N(T.k)} kcal`, `<div class="datos">${[['Proteína', T.p], ['Carbos', T.h], ['Grasa', T.f]].map(([a, b]) => `<div class="pl" style="gap:0"><span class="num">${b} g</span><span>${a}</span></div>`).join('')}</div>${n ? `<p><b>${n}</b></p>` : ''}${/bajar|subir/.test(core.perfil.obj || '') ? `<p><b>De ${deci(pesoHoy(core))} a ${deci(core.perfil.pmeta)} kg.</b> ${plazoTxt(plazo(core, hoy))}</p>` : ''}<p>Cambia sola según entrenes o descanses. Es una estimación con fórmulas generales: si tienes una enfermedad, estás embarazada o lactando, sigue el plan de tu profesional de salud.</p>`, btn('tourNo', 'Explorar solo', 'b o') + btn('tourVa', 'Enséñame', 'b')); setTimeout(fiesta, 350); },
  comoC: () => { if (core.vfn) { delete core.vfn; guarda(); mantiene(); } comoCalc(); }, vfnOk: () => { delete core.vfn; guarda(); mantiene(); }, vpnOk: () => { delete core.vpn; guarda(); mantiene(); }, vpnVer: () => { delete core.vpn; guarda(); A.tab('plan'); },
  objNo: () => { core.objNo = 1; guarda(); mantiene(); }, objMan: () => { const p = core.perfil; core.fest = p.pmeta; marcaK(); p.obj = 'mantener'; p.pmeta = null; ponRitmo(core, hoy); acomoda(); guarda(); mantiene(); fiesta(); aviso('Ahora te ayudo a mantenerte'); }, objSig: () => { core.fest = core.perfil.pmeta; guarda(); A.edita('objetivo'); },
  alPlan: () => cierra(() => A.tab('plan')), peso: () => { iniPeso(); pintaPeso(); }, pkA: v => { PK.a = +v; pintaPeso(); },
  pkM: v => { PK.k = Math.round((num(PK.k) + +v) * 10) / 10; PK.ojo = 0; document.querySelectorAll('[data-i=pk]').forEach(e => { e.value = PK.k; }); },
  pkOk: () => { const h = hoja.open; if (guardaPeso()) h ? (EJA = false, cierra()) : mantiene(); else h ? pintaPeso() : mantiene(); },
  modo: v => { if (v === 'aprende') { EJA = false; tituloH = ''; return abreAprende(); } if (!aprende()) return; cambiaModo('formula'); const f = () => { mantiene(); aviso('Tu meta vuelve a salir de la fórmula', () => { cambiaModo('aprende'); mantiene(); }); }; hoja.open ? cierra(f) : f(); },
  aprende: () => { EJA = false; tituloH = ''; abreAprende(); }, apEj: () => { EJA = true; apD = null; tituloH = ''; abreAprende(); }, apEjJ: () => abreJunta(), apEjNo: () => { EJA = false; tituloH = ''; abreAprende(); },
  apOn: () => { const v = core.pesos.filter(x => x.a == null && entre(x.d, hoy) <= 35); if (v.length > 1) return abre('Tus pesos de antes', `<p>Tienes ${v.length} pesos anotados en las últimas 5 semanas. <b>¿Te pesaste en ayunas?</b></p><p class="s">Si fue al despertar y antes de comer o beber, me sirven para empezar más rápido. Si no te acuerdas, mejor empezamos de cero.</p>`, btn('apLis', 'No o no sé', 'b o', 'data-v="0"') + btn('apLis', 'Sí, en ayunas', 'b', 'data-v="1"')); A.apLis('0'); },
  apLis: v => { if (v === '1') core.pesos.forEach(x => { if (x.a == null && entre(x.d, hoy) <= 35) x.a = 1; }); cambiaModo('aprende'); cierra(() => { if (tab !== 'hoy') A.tab('hoy'); else pinta(); aviso(hora() < 12 && !yaComio() ? 'Listo. Empezamos con tu peso de hoy' : 'Listo. Mañana al despertar te pido tu peso', null, 'amor'); }); },
  apNov: () => { core.nov = 3; guarda(); mantiene(); aviso('Está en tu perfil, cuando quieras'); }, apHoyNo: () => { core.apr = { ...core.apr, no: hoy }; guarda(); mantiene(); }, apVisto: () => { core.apr = { ...core.apr, visto: hoy }; guarda(); mantiene(); },
  apUsa: () => { const E = estA(), P = AP.propone(core, days, hoy, E); if (!P) return; usaMeta(P.c, E.gasto, P.k1); const m = apRevisa(true); cierra(() => { pinta(); aviso(`Tu meta de hoy: ${N(P.k1)} kcal${m ? '. Ya acomodé tu plan' : ''}`, null, 'amor'); }); },
  junta: () => { EJA = false; tituloH = ''; abreJunta(); }, jNo: () => { core.apr = { ...core.apr, junta: AP.domingo(hoy) }; guarda(); mantiene(); },
  jOk: v => { const q = JQ; if (!q) return; if (v === '1' && q.c != null) usaMeta(q.c, q.g, q.k); core.apr = { ...core.apr, junta: q.key, cam: q.C.id ? { d: hoy, id: q.C.id, t: q.C.t } : null }; guarda(); const m = apRevisa(true); cierra(() => { pinta(); aviso(v === '1' && q.c != null ? `Va. Tu meta de hoy: ${N(q.k)} kcal${m ? '. Ya acomodé tu plan' : ''}` : 'Va. Lo revisamos el domingo', null, 'amor'); }); },
  apSi: () => { const f = ayerF(); for (const { m, i } of AP.sobrantes(core, days, hoy, hecha)) comer(`${f}|${i}`, m); days[f] = dia(f); days[f].pas = 1; guarda(f); mantiene(); },
  apPasa: () => { const f = ayerF(), antes = JSON.stringify(core.plan.dias), L = AP.sobrantes(core, days, hoy, hecha); AP.recorre(core, hoy, L, hecha); days[f] = dia(f); days[f].pas = 1; guarda(f); guarda(); mantiene(); aviso(L.length === 1 ? 'Lo pasé a hoy y recorrí los demás' : 'Los pasé a hoy y recorrí los demás', () => { core.plan.dias = JSON.parse(antes); delete days[f].pas; guarda(f); guarda(); pinta(); }); },
  apNada: () => { const f = ayerF(); days[f] = dia(f); days[f].pas = 1; guarda(f); mantiene(); }, apTodo: () => { const f = ayerF(); days[f].full = 1; guarda(f); mantiene(); aviso('Gracias. Ese día ya cuenta'); },
  apFalto: () => { const f = ayerF(); days[f].full = 0; guarda(f); F = f; pinta('cambia'); A.busca(); },
  ajusta: v => { core.adj = (core.adj || 0) + +v; core.adjLog.push({ d: hoy, x: +v }); guarda(); mantiene(); aviso('Meta ajustada. Revisa en dos semanas.'); }, ajusta0: () => { core.adj = 0; core.adjLog = []; guarda(); mantiene(); },
  resOk: () => { if (!resD) return; core = sanoCore(resD.core); days = sanoDias(resD.days); resD = null; alDia(); escribeL(); pintaRec(); tab = 'hoy'; F = hoy; cierra(() => { vista0 = ''; pinta(); aviso('Respaldo restaurado', null, 'amor'); }); },
  ia: () => abreIA(), iaGoogle: () => { tituloH = ''; abreIA('google'); }, iaAbre: (v, b) => MOV.google.abre().then(() => { b.className = 'b o'; const p = $('dialog [data-a=iaPega]'); if (p) p.className = 'b'; }).catch(() => aviso('No pude abrir tu navegador')), iaQuita: async () => { await MOV.google.quita(); mantiene(); abreIA('Cuenta desconectada.'); },
  iaPega: async (v, b) => {
    const t = b.textContent; b.disabled = true; b.textContent = 'Revisando…';
    try { await MOV.google.pega(($('#iak') || {}).value); core.iaOk = 5; guarda(); const q = pendQ; cierra(() => { pinta(); aviso('Listo, tu IA ya funciona', null, 'amor'); if (q) { abreChat(); pregunta(q, 1); } }); }
    catch (e) { b.disabled = false; b.textContent = t; aviso({ vacia: 'Pega primero la clave que copiaste en Google', clave: 'Google no aceptó esa clave. Crea otra y cópiala', red: 'No hay internet' }[e.code] || 'No se pudo revisar. Intenta otra vez'); }
  },
  iaOk: () => { core.iaOk = MOV.google.lista ? 5 : 4; /* 4: Cloudflare, 5: también Google */ guarda(); const f = iaSig; iaSig = null; tituloH = ''; if (f) f(); }, iaNo: () => { delete core.iaOk; guarda(); mantiene(); aviso('Listo. Ya no se envía nada'); },
  rec: k => cambiaRec(k), recT: () => {}, privado: () => abrePriv(), respalda: () => MOV.respalda({ core, days }).catch(() => aviso('No se pudo crear el respaldo')), restaura: () => $('#rfile').click(),
  copiaDatos: () => copia(JSON.stringify({ core, days }), 'Datos copiados'), borra: () => abre('¿Borrar todo?', '<p>Se borran tu perfil, tus registros, tus recetas guardadas. No se puede deshacer.</p>', btn('cierra', 'Cancelar', 'b o') + btn('borraSi', 'Borrar todo')),
  borraSi: async () => { const ks = ['core', ...Object.keys(days).map(k => 'd-' + k)]; cola.clear(); clearTimeout(tP); const soc = core.social; core = vacio(); days = {}; D = null; ob = 0; tab = 'hoy'; F = hoy; K.platos = []; CH = []; local(); cierra(); if (db && uid) { try { for (const k of ks) await db.doc(`data/users/${uid}/${k}`).delete(); if (soc) { await db.doc('amigos/' + uid).delete(); await db.doc('avances/' + uid).delete(); } } catch { aviso('Algo no se borró en línea. Intenta otra vez.'); } } },
  alergias: () => abreAlergias(), alG: v => { AL.g = alterna(AL.g, v); pintaAlergias(); }, alF: v => { AL.f = alterna(AL.f, v); AL.q = ''; $('#alq').value = ''; pintaAlergias(); }, alOk: () => { const n = aplicaAlergias(AL.g, AL.f), t = dichoAl(n); cierra(); if (core.perfil) aviso(t); },
  ficha: v => ficha(v, hoja.open), fiAl: () => { const p = quien(), l = alterna(p.alerF || [], FI.id), n = aplicaAlergias(p.alerG || [], l), f = buscaId(core, FI.id); cierraFicha(l.includes(FI.id) ? `${corto(f)} bloqueado${n ? `. Cambié ${n} de tu plan` : ''}` : `${corto(f)} desbloqueado`); }, fiGr: v => { const p = quien(), n = aplicaAlergias([...(p.alerG || []), v], p.alerF || []); cierraFicha(`Bloqueé todo lo que tenga ${ALG[v]}${n ? `. Cambié ${n} de tu plan` : ''}`); }, fiNo: () => { const p = quien(); p.evita = alterna(p.evita || [], FI.id); guarda(); cierraFicha(p.evita.includes(FI.id) ? 'Ya no te lo sugiero' : 'Vuelve a tus sugerencias'); }, fiVuelve: () => { tituloH = ''; pintaBusca(); },
  pAler: () => { const { m, cambios } = sustituye(core, P.m, Math.random), pl = P.ref.includes('|'); m.foto = ''; P.m = m; if (P.ref[0] !== 'c') { const o = dame(P.ref); for (const k in o) delete o[k]; Object.assign(o, JSON.parse(JSON.stringify(m))); guarda(); } tituloH = ''; pintaPlato(); aviso(cambios.map(([a, b]) => b ? `${b} en lugar de ${a.toLowerCase()}` : `Quité ${a.toLowerCase()}`).join('. ')); },
  racha: () => abreRacha(), riega: (v, b) => { if (b.classList.contains('seco')) { b.classList.remove('mece2'); b.offsetWidth; return b.classList.add('mece2'); } b.classList.remove('riega'); b.offsetWidth; b.classList.add('riega'); }, paleta: v => cambiaLook({ p: v }), modoC: v => cambiaLook({ m: v }), lookOk: () => { core.look = look(); core.lookOk = 1; guarda(); mantiene(); }, salva: () => { const a = mas(hoy, -1); days[a] = dia(a); days[a].real = 'Día rescatado'; core.salva = hoy; guarda(a); guarda(); abreRacha(); aviso('Ayer rescatado'); },
  tour: () => tour(), tourVa: () => cierra(() => { pinta(); setTimeout(tour, 250); }), tvNo: () => { core.tv = 2; guarda(); mantiene(); aviso('Está en tu perfil, en Descubrir a Numi'); }, tourNo: () => { core.tour = 1; core.tv = 2; guarda(); if (hoja.open) cierra(); else { mantiene(); aviso('Puedes verlo después en tu perfil'); } },
  aguaP: () => abre(`Tu meta: ${litM()} litros al día`, `<div class="v8" style="--v:${vM()}">${Array.from({ length: vM() }, (_, i) => `<i class="${i < (dia(F).agua || 0) ? 'l' : ''}">${ic('gota')}</i>`).join('')}</div><p style="text-align:center"><b>${vM()} vasos de 250 ml</b></p><p>Lo recomendado son <b>2.5 litros al día para hombres</b> y <b>2 litros para mujeres</b>.${core.perfil.sexo === 'x' ? ' En tu perfil está la opción Promedio, por eso uso un punto medio. Elige Hombre o Mujer en Perfil para ajustarla.' : ''}</p><p>Esa cantidad ya incluye el agua de la comida. Si comes mucha fruta, verdura o caldo, puedes quedarte un poco abajo sin problema.</p><ul class="fun"><li>${ic('vida')}<span><b>Con calor o ejercicio</b> puedes necesitar más.</span></li><li>${ic('gota')}<span><b>Repártela en el día.</b> No hace falta tomarla de golpe.</span></li><li>${ic('escudo')}<span><b>Si tienes una enfermedad del riñón o del corazón,</b> sigue la cantidad que te dio tu médico.</span></li></ul>`, btn('cierra', 'Entendido')),
  chat: () => abreChat(), pre: v => pregunta(v), preIA: () => { const m = CH[CH.length - 1]; if (!m || !m.l || escribe) return; CH.splice(-2); $('#cmsgs').innerHTML = pintaCh(); pregunta(m.q, 1); }, chSolo: () => { if (!escribe) pregunta('Hazlo solo con lo que tengo en mi refri', 1); }, chTengo: v => { const m = CH[+v]; if (!m || escribe) return; const l = m.f.filter(x => x.id && !tengo(x.id)).map(x => x.id); core.casa = core.casa.concat(l); guarda(); const r = revisaRefri(m.t, m.q || ''); m.t = r.t; m.f = r.l.map(x => ({ id: x.f && x.f.id, n: nomX(x) })); m.ok = r.n > 0 && !r.l.length; $('#cmsgs').innerHTML = pintaCh(); aviso(l.length > 1 ? 'Agregados a tu refri' : 'Agregado a tu refri'); },
  irPlan: v => cierra(() => v === 'cocina' ? A.tab('cocina') : v === 'sinej' ? abreSinEj() : v === 'objetivo' ? A.edita('objetivo') : A.tab('plan'))
};
let E = null, R = null, PR = null;
const copia = (t, ok) => navigator.clipboard.writeText(t).then(() => aviso(ok), () => abre('Copia este texto', `<textarea rows="12" readonly aria-label="Texto para copiar">${esc(t)}</textarea>`));
const mantiene = (modo = '', dir = 1) => pinta(modo, dir);
const I = {
  rfile: async e => { const f = e.files[0]; e.value = ''; if (!f) return; try { if (f.size > 2e7) throw 0; const d = JSON.parse(await f.text()); if (!d || !esObj(d.core) || !esObj(d.core.perfil) || !esObj(d.days)) throw 0; abre('¿Restaurar este respaldo?', `<p>Es de <b>${esc(d.core.perfil.nombre || 'sin nombre')}</b>, con ${nd(Object.keys(d.days).length)} de registros. Reemplaza lo que hay ahora en este teléfono.</p>`, btn('cierra', 'Cancelar', 'b o') + btn('resOk', 'Restaurar')); resD = d; } catch { aviso('Ese archivo no es un respaldo de Numi'); } },
  rech: e => horaRec(e.dataset.v, e.value),
  pk: e => { PK.k = num(e.value); PK.ojo = 0; },
  bq: e => { B.q = e.value; pon($('#blista'), listaB()); $('.cuerpo').scrollTop = 0; }, bg: e => { const v = e.dataset.v, f = buscaId(core, v); B.sel[v] = num(e.value); const k = $('#bk-' + CSS.escape(v)), b = $('#bpie [data-a=bOk]'); if (k) k.textContent = detB(f, B.sel[v]); const n = Object.keys(B.sel); b.textContent = `Agregar${n.length > 1 ? ' ' + n.length : ''} a ${SLOTS[B.slot].toLowerCase()} · ${N(n.reduce((s, i) => s + buscaId(core, i).k * B.sel[i] / 100, 0))} kcal`; }, rq: e => { RB.q = e.value; pon($('#rlista'), listaR()); }, kq: e => { K.q = e.value; K.mas = 24; pon($('#knube'), nubeK()); },
  pg: e => { P.m.items[+e.dataset.v].g = num(e.value); completa(core, P.m); $('#pmac').innerHTML = macs(P.m); const f = buscaId(core, P.m.items[+e.dataset.v].id); $('#pz' + e.dataset.v).textContent = subIng(f, num(e.value), core.casa.length && !tengo(f.id)); }, monto: e => { core.pres.monto = Math.max(0, num(e.value)); guarda(); }, fg: e => { const i = +e.dataset.v; FO.items[i].g = Math.max(0, num(e.value)); const x = esc2(FO.items[i]); $('#fk' + i).textContent = `${N(x.k)} kcal · P ${N(x.p)}`; $('#ftot').innerHTML = totF(); },
  dnum: e => { D[e.dataset.v] = num(e.value); document.querySelectorAll(`[data-i=dnum][data-v=${e.dataset.v}]`).forEach(x => x !== e && (x.value = e.value)); if (e.dataset.v === 'pmeta') { const p = DD(); pon($('#vesc'), escalaP(p, D.peso, pesoSano(p, hoy))); pon($('#vmet'), veredicto(p, D.peso)); pon($('#vtie'), tiempo(p, D.peso)); const r = $('#dsem'); if (r) r.value = r.getAttribute('value'); pon($('#vrit'), ritmoV(p, D.peso)); pon($('#vest'), estrategia(deD())); } }, dsem: e => { D.sem = Math.round(num(e.value)); const p = DD(); $('#tval').innerHTML = tieS(D.sem); e.setAttribute('aria-valuetext', tieTxt(D.sem)); pon($('#vrit'), ritmoV(p, D.peso)); }, dtxt: e => { D[e.dataset.v] = e.value; }, rn: e => { RT.n = e.value; },
  alq: e => { AL.q = e.value; $('#all').innerHTML = listaAl(); }, dev: e => { $('#devl').innerHTML = e.value.trim() ? hallados(e.value, []).filter(f => !D.evita.includes(f.id)).slice(0, 12).map(f => chip('dEvita', f.id, f.n, false)).join('') : ''; },
rmin: e => { const t = e.dataset.v; if (!(num(e.value) >= 5)) return; ponMin(t, num(e.value)); const c = document.querySelector(`[data-ct="${CSS.escape(t)}"]`); if (c) c.textContent = cuentaT(t); pon($('#rsem'), semanaK()); }, dst: e => { const [d, i] = e.dataset.v.split(':'); D.semana[d][i].t = e.value; }, dsm: e => { const [d, i] = e.dataset.v.split(':'); D.semana[d][i].min = lim(num(e.value), 0, 300); }, ffile: e => { if (e.files[0]) lee(e.files[0]); }
};
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && !b.disabled) { const f = document.activeElement === b && b.dataset; const { a, v } = b.dataset; A[a](v, b); if (TO) tras(a); if (b.hasAttribute('aria-pressed')) { const n = [...document.querySelectorAll(`[data-a="${a}"]`)].find(x => x.dataset.v === v && x.getAttribute('aria-pressed') === 'true'); if (n) n.classList.add('pop'); } if (f && !document.contains(b)) { const n = [...document.querySelectorAll(`[data-a="${f.a}"]`)].find(x => x.dataset.v === f.v); if (n) n.focus({ preventScroll: true }); } } });
document.addEventListener('input', e => { const f = I[e.target.dataset.i]; if (f && e.target.type !== 'file') f(e.target); });
document.addEventListener('change', e => { if (['ffile', 'ffile2', 'rfile'].includes(e.target.id)) I[e.target.dataset.i](e.target); });
document.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'cform') { const t = $('#ct'), q = t.value; if (!escribe) t.value = ''; pregunta(q); } });

/* ---------- arranque ---------- */
const V = { hoy: vHoy, cocina: vCocina, plan: vPlan, gente: vGente, yo: vYo }, ORDEN = ['hoy', 'cocina', 'numi', 'plan', 'yo'];
const cara = semilla(0, '', { mir: 1, vb: CARITA });
ponLook();
$('#tabs').innerHTML = '<span id="pin"></span>' + [['hoy', 'Hoy'], ['cocina', 'Cocina'], ['numi', 'Registrar'], ['plan', 'Plan'], ['yo', 'Perfil']].map(([t, n]) => t === 'numi' ? `<button class="numi" data-a="reg"><span>${cara}</span><i class="plu">${ic('mas')}</i>${n}</button>` : `<button data-a="tab" data-v="${t}">${ic(t)}${n}</button>`).join('');
let tE = 0, vista0 = '';
// cambio de pestaña: la pantalla vieja se va de lado mientras la nueva entra
function pasa(dir) {
  const y = vista.scrollTop, v = vista.cloneNode(true); v.removeAttribute('id'); v.className = 'sombra'; v.inert = true; v.querySelectorAll('[id]:not(radialGradient)').forEach(e => e.removeAttribute('id')); document.querySelectorAll('.sombra').forEach(e => e.remove()); vista.after(v); v.scrollTop = y; const o = { duration: 340, easing: 'cubic-bezier(.22,.82,.24,1)' };
  v.animate([{ transform: 'none', opacity: 1 }, { transform: `translateX(${-dir * 28}%)`, opacity: .55 }], o).onfinish = () => v.remove(); vista.getAnimations().forEach(a => a.cancel()); vista.animate([{ transform: `translateX(${dir * 100}%)` }, { transform: 'none' }], o);
}
function pinta(modo = '', dir = 1) {
  vigila.disconnect(); nb = 0; const bien = !core.perfil; if (bien && !D) D = nuevoPerfil();
  $('#app').classList.toggle('lib', !bien && tab === 'hoy' && esLibre(F)); $('#tabs').style.display = $('#top').style.display = bien ? 'none' : '';
  if (!bien) {
    const r = racha(days, hoy).n; pon($('#top'), `<button class="logo" data-a="tab" data-v="hoy" aria-label="Ir a Hoy">${cara}${esc((window.NUMI_CONFIG || {}).nombre || 'Numi')}</button>${sample ? `<button class="cha" data-a="chat" aria-label="Preguntarle a Numi">${ic('chat')}</button>` : ''}<button class="pastilla ${activo(days[hoy]) ? '' : 'gris'}" data-a="racha" aria-label="Racha de ${nd(r)}${activo(days[hoy]) ? '' : ', falta registrar hoy'}">${luzR(etapa(r))}${r}</button><button class="yo" data-a="tab" data-v="yo" aria-label="Tu perfil" ${tab === 'yo' ? 'aria-current="page"' : ''}>${esc((core.perfil.nombre || 'Tú').trim()[0].toUpperCase())}</button>`);
    document.querySelectorAll('#tabs [data-v]').forEach(b => b.dataset.v === tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current')); const i = ORDEN.indexOf(tab); $('#pin').style.setProperty('--i', Math.min(i, 4)); $('#pin').style.opacity = 1;
  }
  const que = bien ? 'ob' + ob : tab, html = (bien ? vBienvenida : V[tab])(), igual = que === vista0 && vista.firstElementChild;
  if (igual) pon(vista, html); else { if (modo === 'entra' && dir && !quieto && vista.firstElementChild) pasa(dir); vista.innerHTML = html; vista.scrollTop = 0; vista0 = que; }
  if (modo && !quieto && (igual || !dir)) { vista.classList.remove('entra', 'cambia'); vista.style.setProperty('--dir', dir); vista.offsetWidth; vista.classList.add(modo); clearTimeout(tE); tE = setTimeout(() => vista.classList.remove('entra', 'cambia'), 620); }
  mueve(vista); const s = $('#semana'); if (s) { const b = s.querySelector('[aria-pressed=true]'); if (b) s.scrollTo({ left: b.offsetLeft - s.offsetLeft - (s.clientWidth - b.offsetWidth) / 2, behavior: igual && !quieto ? 'smooth' : 'instant' }); }
  vista.querySelectorAll('.lz svg[data-g]').forEach(e => vigila.observe(e)); if (tab === 'hoy' && !bien) { SCT = ''; empieza(); }
}

document.addEventListener('error', e => { if (e.target.matches && e.target.matches('img.ft')) e.target.remove(); }, true);
document.addEventListener('visibilitychange', () => { const n = iso(new Date()); if (!document.hidden && n !== hoy) { if (F === hoy) F = n; hoy = n; if (!hoja.open) pinta(); } });
DIB.calienta([...core.casa, ...BASICOS].map(i => buscaId(core, i)).filter(Boolean)); if (core.plan) tibia();
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({ tab, F, VP, PD, VC, VY, ER, ob, D: hoja.open ? null : D, CH: CH.filter(m => m.t), K: { ...K, ia: false }, RT }));
if (core.perfil && core.vf !== 2) { marcaK(); migraF(core, hoy); acomoda(); if (core.tour) core.vfn = 1; guarda(); }
if (core.perfil && core.plan && core.vp !== 1) { // platos por venir que se quedaron cortos de proteína
  let n = 0; const rep = REPARTO[core.perfil.comidas] || REPARTO[4]; for (const d of core.plan.dias) if (d.f >= hoy) { const T = meta(core, d.f, days[d.f]); for (const m of d.comidas) if (!hecha(m, d.f) && refuerza(core, m, parte(T, (rep.find(r => r[0] === m.slot) || [0, .25])[1]))) n++; }
  core.vp = 1; if (n) { if (core.tour) core.vpn = n; guarda(); }
}
if (core.perfil && core.vo !== 1) { const q = realinea(core, days, hoy, hecha); core.vo = 1; if ((core.perfil.metas || []).length || /bajar|subir/.test(core.perfil.obj || '')) core.von = 1 + q.n; guarda(); }
const intro = $('#intro'), quitaIntro = () => { if (!intro.isConnected || intro.classList.contains('va')) return; intro.classList.add('va'); if (!hoja.open) pinta('entra', 0); setTimeout(() => intro.remove(), 580); };
const inicia = s => {
  s = s || {}; const sigueIgual = !!s.tab; if (s.tab) { ({ tab, F, VP, PD, VC, VY, ER, ob, CH, RT } = { tab, F, VP, PD, VC, VY, ER, ob, CH, RT, ...s }); K = { ...K, ...s.K }; if (s.D && !core.perfil) D = s.D; }
  if (quieto || sigueIgual) { intro.remove(); return pinta(); } vista.innerHTML = ''; intro.addEventListener('click', quitaIntro); if (core.perfil) { intro.classList.add('corta'); recibeCon(intro); } setTimeout(quitaIntro, core.perfil ? 1950 : 1650);
};
if (hot && hot.ready) hot.ready(inicia); else inicia(hot && hot.data);
(async () => {
  if (!window.claude || !claude.use) return;
  claude.use('sample').then(s => { sample = s; if (s && !hoja.open && core.perfil) mantiene(); }).catch(() => { });
  claude.use('assets').then(a => { assets = a; }).catch(() => { });
  try { [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); uid = user ? await user.id() : null; } catch { }
  if (!db || !uid) { if (tab === 'gente') pinta(); return; }
  db.collection('data/users/' + uid).onSnapshot(recibe, () => { }); if (core.social || tab === 'gente') escucha(); if (tab === 'gente') pinta();
})();
}
