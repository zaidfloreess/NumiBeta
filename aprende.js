// Aprende de mí: calcula cuánto gasta la persona con sus pesos en ayunas y lo que comió.
// Es una opción aparte: con la fórmula encendida, nada de esto cambia la meta.
if (typeof require !== 'undefined' && typeof meta === 'undefined') Object.assign(globalThis, require('./alimentos.js'), require('./motor.js'));
const AP = (() => {
  const KGK = 7700, PREVIA = 250, PIDE = { n: 6, dias: 14, comp: 10 }; // kcal por kg de peso; cuánto suele fallar la fórmula de una persona a otra
  const lim = (v, a, b) => Math.min(b, Math.max(a, v)), diez = v => Math.round(v / 10) * 10;
  const on = core => core.modo === 'aprende', apr = core => core.apr || {};
  const ayunas = (core, desde, hasta) => core.pesos.filter(x => x.a === 1 && x.d >= desde && x.d <= hasta);
  const kcalDe = d => ((d && d.e) || []).reduce((s, x) => s + (x.k || 0), 0);
  // un día cuenta si la persona dijo que anotó todo, o si lo anotado parece un día entero
  function completo(core, days, f) {
    const d = days[f]; if (!d || !(d.e || []).length || d.full === 0) return false; if (d.full === 1) return true; if (diaLibre(d)) return false;
    return new Set(d.e.map(x => x.s)).size >= 2 && kcalDe(d) >= meta(core, f, d).k * .6;
  }
  const dudoso = (core, days, f) => { const d = days[f]; return !!d && (d.e || []).length > 0 && d.full == null && !diaLibre(d) && (new Set(d.e.map(x => x.s)).size < 3 || kcalDe(d) < meta(core, f, d).k * .8); };
  // recta por mínimos cuadrados; quita hasta 1 de cada 5 pesos que se salen mucho
  function recta(W) {
    const x0 = W[0].d; let L = W.map(w => ({ x: entre(x0, w.d), k: w.k })), r;
    for (let v = 0; v < 2; v++) {
      const n = L.length, mx = prom(L.map(p => p.x)), my = prom(L.map(p => p.k)), sxx = L.reduce((s, p) => s + (p.x - mx) ** 2, 0), b = L.reduce((s, p) => s + (p.x - mx) * (p.k - my), 0) / sxx, a = my - b * mx;
      const q = L.reduce((s, p) => s + (p.k - a - b * p.x) ** 2, 0), s = Math.max(.35, Math.sqrt((4 * .55 ** 2 + q) / (4 + n - 2))); r = { a, b, my, n, eb: 1.25 * s / Math.sqrt(sxx) };
      const M = L.filter(p => Math.abs(p.k - a - b * p.x) <= Math.max(1.2, 2.5 * s)); if (v || M.length === n || M.length < n * .8 || M.length < PIDE.n) break; L = M;
    }
    return r;
  }
  function ventana(core, days, hoy, largo) {
    const W = ayunas(core, mas(hoy, -largo), hoy), n = W.length; if (n < 2) return { n, span: 0, nc: 0, W };
    const ini = W[0].d, fin = W[n - 1].d, span = entre(ini, fin), D = Array.from({ length: span }, (_, i) => mas(ini, i)), C = D.filter(f => completo(core, days, f)), nc = C.length, q = 1 - nc / Math.max(1, span), v = { n, span, nc, ini, fin, W, q };
    if (n < PIDE.n || span < PIDE.dias - 1 || nc < PIDE.comp || q > .3) return v;
    const R = recta(W), K = C.map(f => kcalDe(days[f])), I = prom(K), sd = Math.sqrt(prom(K.map(k => (k - I) ** 2)));
    const F = prom(D.map(f => { const z = gastoFormula(core, f, days[f], R.my); return z.base + z.ent; })), ei = Math.sqrt(sd ** 2 / nc * q + (q * 350) ** 2), so = Math.hypot(KGK * R.eb, ei), obs = I - R.b * KGK - F, w = PREVIA ** 2 / (PREVIA ** 2 + so ** 2), tope = .22 * F, c = lim(obs * w, -tope, tope);
    return { ...v, listo: true, I, F, b: R.b, a: R.a, sem: R.b * 7, kg: R.my, obs, so, w, c, sd: Math.sqrt(1 / (1 / PREVIA ** 2 + 1 / so ** 2)), gasto: F + c, raro: Math.abs(obs) > Math.max(600, .25 * F) };
  }
  function estima(core, days, hoy) { // de varios periodos, el que da el resultado más seguro
    let m = null; for (const l of [35, 28, 21, 16]) { const v = ventana(core, days, hoy, l); if (v.listo && (!m || v.so < m.so)) m = v; }
    if (m) return m; const v = ventana(core, days, hoy, 28), ini = v.n ? v.W[0].d : null;
    return { ...v, listo: false, desde: ini, dias: ini ? entre(ini, hoy) + 1 : 0, nc: ini ? Array.from({ length: entre(ini, hoy) }, (_, i) => mas(ini, i)).filter(f => completo(core, days, f)).length : 0 };
  }
  // cambio que toca hoy: como máximo 150 kcal por semana, y nunca hacia abajo en menores o con peso bajo
  function propone(core, days, hoy, E = estima(core, days, hoy)) {
    if (!E.listo) return null; const A = apr(core), c0 = A.c || 0, ult = (A.log || []).slice(-1)[0], p = core.perfil, imc = E.kg / (p.alt / 100) ** 2; let c = E.c;
    if (edadHoy(p, hoy) < 18 || imc < 18.5) c = Math.max(0, c);
    const c1 = diez(c0 + lim(c - c0, -150, 150)), con = x => meta({ ...core, modo: 'aprende', apr: { ...A, c: x } }, hoy, days[hoy]).k, k0 = con(c0), k1 = con(c1);
    return { c: c1, k0, k1, falta: Math.abs(c - c1) > 40, espera: ult ? Math.max(0, 6 - entre(ult.d, hoy)) : 0, cambia: Math.abs(k1 - k0) >= 30 };
  }
  /* ---------- junta del domingo ---------- */
  const domingo = hoy => mas(hoy, -aFecha(hoy).getDay());
  const CUMPLE = {
    pro: (c, d, f) => totDia(d).p >= meta(c, f, d).p * .9, vf: (c, d) => gCat(c, d, 'ver', 'fru') >= 400, agua: (c, d) => (d.agua || 0) >= vasosMeta(c),
    reg: (c, d, f, days) => completo(c, days, f), kc: (c, d, f) => kcalDe(d) >= meta(c, f, d).k * .92
  };
  function junta(core, days, hoy) {
    const fin = mas(domingo(hoy), -1), ini = mas(fin, -6), fs = Array.from({ length: 7 }, (_, i) => mas(ini, i)), C = fs.filter(f => completo(core, days, f)), conC = fs.filter(f => ((days[f] || {}).e || []).length), R = { ini, fin, key: domingo(hoy), n: conC.length, nc: C.length, listo: conC.length >= 3 };
    if (!R.listo) return R;
    const base = C.length >= 3 ? C : conC.filter(f => !diaLibre(days[f])), cuantos = (id, l) => l.filter(f => CUMPLE[id](core, days[f] || {}, f, days)).length, r = rumbo(core, hoy).r;
    R.k = prom(base.map(f => kcalDe(days[f]))); R.mk = prom(base.map(f => meta(core, f, days[f]).k)); R.pesos = ayunas(core, ini, fin).length;
    const L = [['pro', cuantos('pro', base), base.length], ['vf', cuantos('vf', base), base.length], ['agua', cuantos('agua', fs), 7], ['reg', C.length, 7], ['peso', Math.min(3, R.pesos), 3]]; if (r === 'musculo' || r === 'mantener') L.push(['kc', cuantos('kc', base), base.length]);
    R.l = L.map(([id, v, de]) => ({ id, v, de, q: de ? v / de : 0 })); const orden = R.l.slice().sort((a, b) => b.q - a.q); R.bien = orden[0]; R.mal = orden[orden.length - 1].q >= .99 ? null : orden[orden.length - 1];
    const cam = apr(core).cam; if (cam && cam.d <= fin) { const l = fs.filter(f => f >= cam.d); if (cam.id === 'peso') R.antes = { ...cam, v: R.pesos, de: 3 }; else if (l.length >= 3) R.antes = { ...cam, v: l.filter(f => CUMPLE[cam.id](core, days[f] || {}, f, days)).length, de: l.length }; }
    if (R.mal) { // un solo cambio, con gramos y en la comida donde más hace falta
      const id = R.mal.id, slot = q => ['desayuno', 'comida', 'cena'].map(s => [s, prom(base.map(f => (days[f].e || []).filter(e => e.s === s).reduce((a, e) => a + q(e), 0)))]).sort((a, b) => a[1] - b[1])[0][0];
      if (id === 'pro') { const falta = prom(base.map(f => meta(core, f, days[f]).p - totDia(days[f]).p)), t = tapaHueco(core, 'pro', lim(falta, 8, 40)).l[0]; if (t) R.pon = { ...t, s: slot(e => e.p) }; }
      if (id === 'vf') { const t = tapaHueco(core, 'vf', lim(400 - prom(base.map(f => gCat(core, days[f], 'ver', 'fru'))), 100, 180)).l[0]; if (t) R.pon = { ...t, s: slot(e => { const f = e.id && buscaId(core, e.id); return f && ['ver', 'fru'].includes(f.c) ? e.g : 0; }) }; }
      if (id === 'kc') { const falta = lim(R.mk - R.k, 80, 350), sirve = f => f && permitido(core, f) && ['cer', 'leg'].includes(f.c) && !/[xy]/.test(f.t) && cuentaPlato(f), casa = core.casa.map(i => buscaId(core, i)).filter(sirve), f = casa[0] || ['arroz-blanco-cocido', 'papa-cocida', 'frijol-negro-cocido', 'avena-en-hojuelas'].map(i => buscaId(core, i)).find(sirve); if (f) R.pon = { id: f.id, g: lim(diez(falta / f.k * 100), 30, f.k > 300 ? 80 : 200), s: slot(e => e.k) }; }
    }
    return R;
  }
  /* ---------- el plan que se corrige ---------- */
  const cuota = (core, s) => { const r = (REPARTO[core.perfil.comidas] || REPARTO[4]).find(x => x[0] === s); return r ? r[1] : .25; };
  function mueve(core, m, dk) { // cambia gramos del carbohidrato primero; todo lo demás se queda igual
    const out = [], orden = ['C', 'G', 'F'];
    for (const x of m.items.slice().filter(x => orden.includes(x.rol)).sort((a, b) => orden.indexOf(a.rol) - orden.indexOf(b.rol))) {
      if (Math.abs(dk) < 25) break; const f = buscaId(core, x.id); if (!f) continue; const [a, b, s] = rango(f), g = lim(a + Math.round((x.g + dk / f.k * 100 - a) / s) * s, Math.min(a, x.g), Math.max(b, x.g)); if (g === x.g) continue;
      out.push({ id: x.id, de: x.g, a: g, s: m.slot }); dk -= (g - x.g) * f.k / 100; x.g = g;
    }
    if (out.length) completa(core, m); return out;
  }
  function corrige(core, days, hoy, hecha) { // si cambió tu meta o tu entrenamiento, acomoda lo que falta por comer
    const cam = []; if (!core.plan) return cam;
    for (const d of core.plan.dias) {
      if (d.f < hoy) continue; const k = meta(core, d.f, days[d.f]).k; if (d.k == null) { d.k = meta(core, d.f, null).k; } const dk = k - d.k; if (Math.abs(dk) < 60) continue;
      const faltan = d.comidas.filter(m => !hecha(m, d.f)), tot = faltan.reduce((s, m) => s + cuota(core, m.slot), 0); d.k = k; for (const m of faltan) mueve(core, m, dk * cuota(core, m.slot) / tot).forEach(x => cam.push({ ...x, f: d.f }));
    }
    return cam;
  }
  const sobrantes = (core, days, hoy, hecha) => { const f = mas(hoy, -1), d = core.plan && core.plan.dias.find(x => x.f === f), v = days[f] || {}; if (!d || v.pas || diaLibre(v)) return []; return d.comidas.map((m, i) => ({ m, i, f })).filter(x => !hecha(x.m, f)); };
  function recorre(core, hoy, L, hecha) { // el plato que quedó pasa a hoy y empuja a los demás un día; se pierde solo el último
    for (const { m, i } of L) { let lleva = JSON.parse(JSON.stringify(m)); for (const d of core.plan.dias) { const y = d.comidas[i]; if (d.f < hoy || !y || y.slot !== lleva.slot || hecha(y, d.f)) continue; d.comidas[i] = lleva; lleva = y; } }
  }
  /* ---------- ejemplo con datos inventados ---------- */
  function ejemploA(core, hoy) {
    const E = ejemplo(core, hoy), r = azar(41), c = { ...E.core, modo: 'aprende', apr: { c: 0, log: [], desde: mas(hoy, -30) }, pesos: [], plan: null }; let k = pesoHoy(core), extra = 190; const ini = mas(hoy, -30), H = [];
    for (let f = ini; f <= hoy; f = mas(f, 1)) { H.push([f, k]); const z = gastoFormula(c, f, E.days[f], k), d = E.days[f]; if (d && d.real) delete d.real; k += ((d ? kcalDe(d) : z.base + z.ent + extra) - z.base - z.ent - extra) / KGK; }
    const aj = pesoHoy(core) - k; c.pesos = H.filter((_, i) => i % 7 !== 3 && i % 7 !== 6).map(([f, x]) => ({ d: f, a: 1, k: Math.round((x + aj + (r() + r() - 1) * .55) * 10) / 10 }));
    return { core: c, days: E.days };
  }
  return { KGK, PREVIA, PIDE, on, apr, ayunas, kcalDe, completo, dudoso, estima, propone, domingo, junta, corrige, sobrantes, recorre, mueve, ejemploA };
})();
if (typeof module !== 'undefined') module.exports = { AP };
