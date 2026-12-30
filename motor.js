// Motor de Numi: cálculos puros, sin pantalla. Se puede probar con node.
if (typeof require !== 'undefined' && typeof FOODS === 'undefined') Object.assign(globalThis, require('./alimentos.js'));
if (typeof require !== 'undefined' && typeof RECETARIO === 'undefined') Object.assign(globalThis, require('./recetas.js'));

/* ---------- fechas ---------- */
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const aFecha = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d, 12); };
const mas = (s, n) => { const d = aFecha(s); d.setDate(d.getDate() + n); return iso(d); };
const entre = (a, b) => Math.round((aFecha(b) - aFecha(a)) / 864e5);
const lunesDe = s => mas(s, -((aFecha(s).getDay() + 6) % 7));
const azar = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

/* ---------- perfil y metas del día ---------- */
// METs de la tabla vigente de actividades (2024); la app usa el gasto neto, sin contar dos veces el reposo
const ENTRENOS = { Pesas: 5, Correr: 8.5, Bici: 7, Natación: 5.8, Básquetbol: 7.5, Futbol: 7, HIIT: 7, 'Caminata rápida': 4.8, Yoga: 2.3, 'Artes marciales': 7.3, Baile: 5.5, Calistenia: 6 };
// nivel de actividad del día sin contar el ejercicio, que se suma aparte
const ACTIV = { sentado: 1.5, mixto: 1.65, fisico: 1.8 }, NIVEL = { sentado: 0, mixto: 1, fisico: 2 };
// de 13 a 18 años el cuerpo crece: ecuación de energía propia de esa edad, por sexo y actividad [constante, edad, estatura, peso]
const ENJ = { h: [[-447.51, 3.68, 13.01, 13.15], [19.12, 3.68, 8.62, 20.28], [-388.19, 3.68, 12.66, 20.46]], m: [[55.59, -22.25, 8.43, 17.07], [-297.54, -22.25, 12.77, 14.73], [-189.55, -22.25, 11.74, 18.34]] };
const DIETAS = {
  vegetariano: 'Vegetariano', vegano: 'Vegano', l: 'Sin lácteos', g: 'Sin gluten', h: 'Sin huevo', p: 'Sin pescado', m: 'Sin mariscos',
  n: 'Sin nueces', c: 'Sin cacahuate', s: 'Sin soya', k: 'Sin cerdo'
};
const edadHoy = (p, hoy) => p.edad + Math.max(0, Math.floor(entre(p.edadF || hoy, hoy) / 365.25));
// los pesos marcados "ya comí" (a: 0) se guardan, pero no mandan si hay otro en ayunas o sin marcar
const pesoHoy = core => { const l = core.pesos.filter(x => x.a !== 0), u = l.length ? l : core.pesos; return u.length ? u[u.length - 1].k : core.perfil.peso; };
// con "Aprende de mí", el promedio de la última semana en ayunas, para que la meta no brinque cada mañana
const pesoMeta = core => { if (core.modo !== 'aprende') return pesoHoy(core); const l = core.pesos.filter(x => x.a === 1), u = l[l.length - 1]; if (!u) return pesoHoy(core); const s = l.filter(x => entre(x.d, u.d) < 7); return Math.round(s.reduce((a, x) => a + x.k, 0) / s.length * 10) / 10; };
// meta de agua en vasos de 250 ml: 2.5 L hombres, 2 L mujeres, punto medio si eligió Promedio
const vasosMeta = core => { const p = (core && core.perfil) || {}; return p.edad < 14 ? 8 : { h: 10, m: 8 }[p.sexo] || 9; };
/* ---------- peso saludable y objetivo de peso ---------- */
const medioKg = (x, f = Math.round) => f(x * 2) / 2, kgs = x => (Math.round(x * 10) / 10) + ' kg';
// rango saludable para la estatura y la edad. A menores de 18 no se les pone un peso meta: siguen creciendo
function pesoSano(p, hoy) {
  const e = edadHoy(p, hoy), h2 = (p.alt / 100) ** 2; if (e < 18) return null;
  const mayor = e >= 65, bajita = !mayor && p.alt < (p.sexo === 'h' ? 160 : 150), [lo, id, hi] = mayor ? [23, 25.5, 28] : bajita ? [18.5, 21, 22.9] : [18.5, 22, 24.9];
  return { lo: medioKg(lo * h2, Math.ceil), hi: medioKg(hi * h2, Math.floor), ideal: Math.round(id * h2), tope: medioKg((bajita ? 24.9 : 29.9) * h2, Math.floor), mayor, bajita };
}
// un punto de partida realista: el ideal si está cerca, o una primera etapa si está lejos
function sugiere(p, kg, hoy) {
  const S = pesoSano(p, hoy); if (!S) return null;
  if (p.obj === 'bajar') return kg <= S.lo ? null : kg > S.hi ? Math.max(S.hi, medioKg(kg * .9)) : S.ideal < kg - .4 ? S.ideal : Math.max(S.lo, medioKg(kg - 1));
  if (p.obj === 'subir') return kg < S.ideal - .4 ? medioKg(Math.min(S.ideal, Math.max(kg * 1.1, S.lo))) : medioKg(kg >= S.hi - .9 ? kg * 1.05 : Math.min(S.hi, kg * 1.05));
  return null;
}
// ok: adelante · ojo: se puede, con una advertencia · cui: por debajo de lo sano, aquí se le cuida · num: el número va al revés
function revisaMeta(p, kg, hoy) {
  const S = pesoSano(p, hoy), x = p.pmeta, usa = S && sugiere(p, kg, hoy), imc = kg / (p.alt / 100) ** 2, mus = (p.metas || []).includes('musculo');
  if (!S || p.emb || !p.obj) return { c: 'nada' };
  const med = imc >= 35 ? ' Un médico o nutriólogo puede acompañarte y hacerlo más fácil.' : '', may = S.mayor ? ' A tu edad conviene hacerlo con tu médico y con ejercicio de fuerza, para cuidar tu músculo.' : '';
  if (p.obj === 'mantener') return kg < S.lo ? { c: 'ojo', h: 'Un poco más de peso te vendría bien', t: `Lo saludable para tu estatura empieza en ${kgs(S.lo)}. Subir poco a poco te daría más energía. Si tu peso te preocupa, platícalo con un profesional de la salud.` } : kg > S.hi ? { c: 'ok', h: 'Mantenerte ya es un buen paso', t: `Y si un día quieres bajar, no tiene que ser mucho: con unos ${kgs(medioKg(kg * .05))} menos tu salud ya mejora.${med}` } : { c: 'ok', h: 'Estás en un buen peso', t: 'Es saludable para tu estatura y tu edad. Te ayudo a quedarte cerca.' };
  if (p.obj === 'bajar') {
    if (kg <= S.lo) return { c: 'cui', h: 'Tu cuerpo te necesita con energía', t: 'Tu peso ya está en lo más bajo de lo sano para tu estatura, así que no te voy a ayudar a bajar más. Sí te puedo ayudar a sentirte con fuerza: comer suficiente, mantenerte o subir poco a poco. Y si algo te está presionando, no tienes que cargarlo a solas: platícalo con alguien de confianza o con un profesional.', otra: 1 };
    if (!(x > 0) || x >= kg) return { c: 'num', h: 'Revisa el número', t: `Para bajar, tu meta tiene que ser menor que ${kgs(kg)}.`, usa };
    if (x < S.lo) return { c: 'cui', h: 'Aquí prefiero cuidarte', t: `Por debajo de ${kgs(S.lo)}, a tu cuerpo le puede faltar energía y perder músculo y defensas. Te acompaño hasta ${kgs(S.lo)}. Si sientes presión por pesar menos, no tienes que cargarla a solas: platícalo con alguien de confianza o con un profesional.`, usa: S.lo };
    if (kg < S.ideal - .4) return { c: 'ojo', h: 'Tu peso ya es sano', t: `No necesitas bajar para estar bien. Si lo que buscas es verte o sentirte distinto, ganar fuerza suele ayudar más que bajar de peso.${may}` };
    if (x < S.lo * 1.04) return { c: 'ojo', h: 'Es sano, pero justo', t: `Queda muy cerca de lo mínimo para tu estatura. Con ${kgs(S.ideal)} tendrías más energía y más margen.${may}` };
    return x <= S.hi ? { c: 'ok', h: 'Es una buena meta', t: `Es un peso sano para tu estatura y tu edad. Ve a tu ritmo: cuenta cómo te sientes, no solo el número.${may}${med}` } : { c: 'ok', h: 'Cada kilo cuenta', t: `No necesitas llegar al rango para sentirte mejor. Bajar un poco y sostenerlo ya le hace mucho bien a tu salud.${may}${med}` };
  }
  const cin = p.sexo === 'h' ? '90 cm' : p.sexo === 'm' ? '80 cm' : '90 cm en hombres u 80 cm en mujeres', mas_ = x - S.hi;
  if (!(x > 0) || x <= kg) return { c: 'num', h: 'Revisa el número', t: `Para subir, tu meta tiene que ser mayor que ${kgs(kg)}.`, usa };
  if (kg >= S.tope) return mus ? { c: 'ojo', h: 'Mejor músculo sin subir de prisa', t: `Con tu peso de hoy puedes ganar músculo casi sin subir calorías. Te las calculo así, con más proteína. Entrena fuerza y revisa que tu cintura no llegue a ${cin}.` } : { c: 'ojo', h: 'Piénsalo con calma', t: 'Tu peso ya está bastante arriba del rango. Si subes sin entrenar fuerza, casi todo sería grasa. Si buscas músculo, elige Más músculo aquí arriba. Si aun así lo decides, voy despacio contigo.' };
  if (x < S.lo) return { c: 'ok', h: 'Buen primer paso', t: `Lo saludable para tu estatura empieza en ${kgs(S.lo)}. Con esto te acercas.` };
  if (x <= S.hi) return { c: 'ok', h: 'Es una buena meta', t: `Está dentro del rango para tu estatura y tu edad.${mus ? ' Con ejercicio de fuerza, buena parte puede ser músculo.' : ''}` };
  if (!mus) return { c: 'ojo', h: `Pasa del rango por ${kgs(mas_)}`, t: 'Sin ejercicio de fuerza, la mayor parte de ese peso sería grasa. Si quieres que sea músculo, elige Más músculo aquí arriba.' };
  return x <= S.tope ? { c: 'ojo', h: 'Pasa del rango, y puede estar bien', t: `El rango no distingue músculo de grasa. Si entrenas fuerza, puedes pesar ${kgs(mas_)} de más y estar sano. Mide tu cintura cada mes: lo ideal es que no llegue a ${cin}.` } : { c: 'ojo', h: 'Es una meta grande: ve por etapas', t: `Ganar tanto músculo toma años. Empieza con unos ${kgs(medioKg(kg * 1.05))}, revisa que tu cintura no llegue a ${cin} y de ahí decides.` };
}
// promedio de los últimos 3 pesos, para no cantar victoria por un día con menos agua
const pesoProm = core => { const l = core.pesos.filter(x => x.a !== 0), u = l[l.length - 1]; if (!u) return pesoHoy(core); const s = l.filter(x => entre(x.d, u.d) <= 21).slice(-3); return s.reduce((a, x) => a + x.k, 0) / s.length; };
const llego = core => { const p = core.perfil; return !!(p.obj && p.pmeta) && (p.obj === 'bajar' ? pesoProm(core) <= p.pmeta + .1 : p.obj === 'subir' && pesoProm(core) >= p.pmeta - .1); };
// semana por semana, con las calorías que Numi de verdad daría en cada peso
const memoS = new Map();
function simula(core, hoy, ritmo, tope = 260) {
  const q = JSON.stringify([hoy, ritmo, tope, core.modo, core.apr && core.apr.c, core.perfil, pesoHoy(core)]); if (memoS.has(q)) return memoS.get(q); if (memoS.size > 300) memoS.clear(); const v = simulaYa(core, hoy, ritmo, tope); memoS.set(q, v); return v;
}
function simulaYa(core, hoy, ritmo, tope) {
  const p = core.perfil, s = p.obj === 'subir' ? 1 : -1, c = { ...core, pesos: [], adj: 0, perfil: { ...p, ritmo } }; let kg = pesoHoy(core), n = 0, r = 0;
  while (n < tope && (p.pmeta - kg) * s > .11) { c.pesos = [{ d: hoy, k: kg }]; let x = 0; for (let i = 0; i < 7; i++) { const T = meta(c, mas(hoy, i), null); x += T.k - T.usa; } const d = x / KCKG; if (d * s < .03) { if (n) break; return { lento: true, sem: 0, kg, ritmo: 0 }; } if (!n) r = Math.abs(d); kg += d; n++; }
  return { sem: Math.max(1, n), ritmo: r, kg };
}
const seMueve = (core, hoy) => { const p = core.perfil; return /bajar|subir/.test(p.obj || '') && p.pmeta > 0 && !/num|cui|nada/.test(revisaMeta(p, pesoHoy(core), hoy).c); };
const plazo = (core, hoy) => seMueve(core, hoy) ? simula(core, hoy, core.perfil.ritmo) : null;
// ¿alcanza el tiempo que quiere? viable: a qué peso llegaría a un paso sano; rec: semanas al ritmo recomendado
function revisaTiempo(core, hoy, sem) {
  if (!seMueve(core, hoy)) return null; const p = core.perfil, kg = pesoHoy(core), R = ritmoDe(core, hoy, kg, p.obj === 'bajar' ? 'grasa' : 'musculo'), a = simula(core, hoy, null), z = simula(core, hoy, 'max'); if (a.lento) return { lento: true };
  const pide = Math.abs(p.pmeta - kg) / sem, v = simula(core, hoy, 'max', sem), viable = p.obj === 'bajar' ? Math.min(kg - .1, Math.max(p.pmeta, medioKg(v.kg, Math.ceil))) : Math.max(kg + .1, Math.min(p.pmeta, medioKg(v.kg, Math.floor)));
  return { rap: sem < z.sem, pide, rec: a.sem, min: z.sem, viable, max: R.max, lim: R.lim };
}
// guarda en el perfil a qué paso ir; sin fecha elegida, el recomendado
function ponRitmo(core, hoy) {
  const p = core.perfil; if (!/bajar|subir/.test(p.obj || '') || !p.pmeta || p.emb || (p.sem && p.fin <= hoy)) { delete p.sem; delete p.fin; } if (!p.sem) { delete p.ritmo; return; }
  const R = revisaTiempo(core, hoy, Math.max(1, Math.round(entre(hoy, p.fin) / 7))); if (!R || R.lento) delete p.ritmo; else p.ritmo = R.rap && p.obj === 'bajar' ? 'max' : R.pide;
}
function rumbo(core, hoy) {
  const p = core.perfil, m = p.metas || [], kg = pesoHoy(core), imc = kg / (p.alt / 100) ** 2, e = edadHoy(p, hoy), S = pesoSano(p, hoy), o = S && p.obj, mus = m.includes('musculo');
  if (p.emb) return { r: 'mantener', nota: 'En el embarazo y la lactancia no muevo tus calorías para cambiar tu peso. Sigue la cantidad que te dé tu médico o nutriólogo.' };
  const sube = o ? o === 'subir' : mus, baja = o ? o === 'bajar' : m.includes('grasa');
  if (baja && (e < 18 || imc < 18.5 || (S && kg < S.lo))) return { r: mus ? 'musculo' : 'mantener', nota: e < 18 ? 'Tienes menos de 18 años, así que Numi no recorta calorías: cubre lo que necesitas para crecer. Si quieres cambiar tu peso, hazlo con un profesional de la salud.' : 'Tu cuerpo necesita energía, así que no recorto calorías. Si tu peso te preocupa, platícalo con alguien de confianza o con un profesional de la salud.' };
  if (o && llego(core)) return { r: 'mantener', nota: '', ya: 1 };
  if (o) return { r: baja ? 'grasa' : sube ? 'musculo' : mus ? 'recomp' : 'mantener', nota: '' };
  return { r: sube && baja ? 'recomp' : baja ? 'grasa' : sube ? 'musculo' : 'mantener', nota: '' };
}
function sesionesDe(core, fecha, dia) {
  const plan = (core.perfil.semana || {})[aFecha(fecha).getDay()] || [];
  if (!dia || dia.ses == null) return plan; if (Array.isArray(dia.ses)) return dia.ses;
  const base = plan[0] || { t: (core.perfil.tipos || [])[0] || 'Pesas', min: core.perfil.min || 60 };
  return Array.from({ length: dia.ses }, (_, i) => plan[i] || base);
}
// cada actividad es una sesión aparte: su gasto sale de sus propios minutos y su propia intensidad
const kcSes = (x, kg) => ((ENTRENOS[x.t] || 5) - 1) * kg * (+x.min || 0) / 60;
// lo que gastaría según la fórmula general, sin objetivo: base del día y entrenamiento
function gastoFormula(core, fecha, dia, kg) {
  const p = core.perfil, e = edadHoy(p, fecha), ses = sesionesDe(core, fecha, dia), n = NIVEL[p.act] || 0, dos = f => p.sexo === 'x' || !p.sexo ? (f('h') + f('m')) / 2 : f(p.sexo); let bmr, base;
  if (e < 19) { bmr = dos(s => s === 'h' ? 17.686 * kg + 658.2 : 13.384 * kg + 692.6); base = dos(s => { const [c, a, h, w] = ENJ[s][n]; return c + a * e + h * p.alt + w * kg + (e < 14 ? (s === 'h' ? 25 : 30) : 20); }); }
  else { bmr = 10 * kg + 6.25 * p.alt - 5 * e + (p.sexo === 'h' ? 5 : p.sexo === 'm' ? -161 : -78); base = bmr * (ACTIV[p.act] || 1.5); }
  return { bmr, base, ent: ses.reduce((s, x) => s + kcSes(x, kg), 0), ses };
}
// la corrección que estaba en uso ese día, para que los días pasados conserven la meta que tuvieron
const apEn = (A, f) => { const l = A.log || []; if (!l.length || l[l.length - 1].d <= f) return A.c || 0; const p = l.filter(x => x.d <= f).slice(-1)[0]; return p ? p.c : 0; };
const KCKG = 7700; // kcal por kilo de peso corporal
const fuerza = p => /Pesas|Calistenia|HIIT/.test([...(p.tipos || []), ...Object.values(p.semana || {}).flat().map(x => x.t)].join());
// nunca menos que el reposo ni que el mínimo recomendado para bajar de peso; tampoco más que lo que se gasta
const pisoDe = (p, bmr, base) => Math.min(Math.max(bmr, { h: 1500, m: 1200 }[p.sexo] || 1350), base);
// kilos por semana: el recomendado, el máximo sano y el que se usa hoy
function ritmoDe(core, fecha, kg, r) {
  const p = core.perfil, S = pesoSano(p, fecha), { bmr, base } = gastoFormula(core, fecha, { ses: 0 }, kg), mio = core.modo === 'aprende' && core.apr ? apEn(core.apr, fecha) : 0;
  const ent = Object.values(p.semana || {}).flat().reduce((s, x) => s + kcSes(x, kg), 0) / 7, TD = base + mio + ent, d7 = KCKG / 7, mayor = S && S.mayor;
  let rec, max, lim;
  if (r === 'grasa') { const de = S && kg > S.hi; rec = Math.min(kg * (mayor ? .004 : de ? .007 : .005), TD * .2 / d7); lim = max = Math.max(0, Math.min(kg * (mayor || !de ? .007 : .01), .9, TD * .25 / d7, (base + mio - pisoDe(p, bmr, base + mio)) / d7)); }
  else { const alto = S && kg >= S.tope, bajo = S && kg < S.lo; rec = kg * (alto ? .002 : bajo ? .005 : .003); max = kg * (alto ? .0025 : bajo ? .0075 : .005); lim = TD * .2 / d7; max = Math.min(max, lim); if (alto) lim = max; }
  rec = Math.min(rec, max); const pide = p.ritmo === 'max' ? max : p.ritmo > 0 ? p.ritmo : rec; return { rec, max, lim, real: Math.min(pide, lim), TD };
}
// proteína por kilo, según el objetivo y si hay ejercicio de fuerza
function gramosP(p, r, e, entrena) {
  const M = p.metas || [], fz = fuerza(p), mus = M.includes('musculo'), ren = M.includes('rendir') && entrena; if (p.emb) return 1.2;
  if (e < 18) return r === 'musculo' || mus ? 1.6 : entrena ? 1.4 : 1;
  if (e >= 65) return r === 'musculo' || r === 'recomp' || mus ? 1.6 : r === 'grasa' ? 1.5 : entrena ? 1.4 : 1.2;
  if (r === 'grasa') return fz ? 2.2 : entrena ? 2 : mus ? 1.8 : 1.6; if (r === 'recomp') return fz ? 2.2 : 1.6;
  if (mus) return fz ? 2 : 1.6; if (r === 'musculo') return fz ? 1.8 : entrena ? 1.6 : 1.4; return ren || fz ? 1.6 : entrena ? 1.4 : 1.2;
}
function meta(core, fecha, dia) {
  const p = core.perfil, kg = pesoMeta(core), e = edadHoy(p, fecha), { r } = rumbo(core, fecha), { bmr, base, ent: gasto, ses } = gastoFormula(core, fecha, dia, kg);
  const apr = core.modo === 'aprende', mio = apr && core.apr ? apEn(core.apr, fecha) : 0; // corrección aprendida, solo si esa opción está encendida
  const piso = pisoDe(p, bmr, base + mio), rt = r === 'grasa' || r === 'musculo' ? ritmoDe(core, fecha, kg, r) : null;
  const obj = r === 'grasa' ? -rt.real * KCKG / 7 : r === 'musculo' ? rt.real * KCKG / 7 : r === 'recomp' && !p.obj ? -.05 * (base + mio) : 0, aj = apr ? 0 : core.adj || 0;
  const reposo = Math.max(piso, base + mio + obj + aj), k = Math.round((reposo + gasto) / 10) * 10, ref = Math.min(kg, 27 * (p.alt / 100) ** 2), entrena = Object.values(p.semana || {}).some(x => x.length), joven = e < 18;
  const gk = gramosP(p, r, e, entrena);
  const prot = Math.round(Math.max(k * .11 / 4, Math.min(ref * gk, k * (joven ? .3 : .35) / 4))), [f0, f1] = joven ? [.25, .3] : [.2, (p.metas || []).includes('rendir') && ses.length && r !== 'grasa' ? .22 : .27], quedan = k - prot * 4;
  // grasa: 27% (30% en jóvenes); baja hasta su mínimo solo si hace falta para dejar suficientes carbohidratos
  const gra = Math.round(Math.max(k * f0 / 9, Math.min(Math.max(reposo * f1 / 9, Math.min(ref * .7, k * .35 / 9)), (quedan - Math.max(130 * 4, k * .45)) / 9))), car = Math.max(0, Math.round((quedan - gra * 9) / 4));
  return { k, p: prot, h: car, f: gra, ses, gasto: Math.round(gasto), r, piso: Math.round(piso), usa: Math.round(base + mio + gasto), gk, ref, bmr: Math.round(bmr), base: Math.round(base), mio: Math.round(mio), obj: Math.round(reposo - base - mio - aj), aj, ritmo: rt ? rt.real : 0 };
}
// al cambiar de fórmula, lo que Numi ya aprendió o ajustó se conserva: se le resta lo que la fórmula nueva ya trae
function migraF(core, hoy) {
  if (!core.perfil || core.vf === 2) return false; const p = core.perfil, kg = pesoHoy(core), v = { Pesas: 5, Correr: 8.5, Bici: 7, Natación: 7, Básquetbol: 6.5, Futbol: 7, HIIT: 8, 'Caminata rápida': 4.3, Yoga: 2.8, 'Artes marciales': 7.5, Baile: 5, Calistenia: 5.5 };
  const se = Object.values(p.semana || {}).flat(), e7 = T => se.reduce((s, x) => s + ((T[x.t] || 5) - 1) * kg * x.min / 60, 0) / 7, b0 = 10 * kg + 6.25 * p.alt - 5 * edadHoy(p, hoy) + (p.sexo === 'h' ? 5 : p.sexo === 'm' ? -161 : -78);
  const d = Math.round(gastoFormula(core, hoy, { ses: 0 }, kg).base + e7(ENTRENOS) - b0 * ({ sentado: 1.35, mixto: 1.5, fisico: 1.7 }[p.act] || 1.35) - e7(v));
  if (core.apr && core.apr.c != null) { core.apr.c -= d; (core.apr.log || []).forEach(x => { if (x.c != null) x.c -= d; }); } if (core.adj) core.adj = Math.max(-400, Math.min(400, core.adj - d)); core.vf = 2; return true;
}

/* ---------- alimentos ---------- */
const todos = core => FOODS.concat((core && core.propios) || []);
const buscaId = (core, id) => (buscaId.m || (buscaId.m = new Map(FOODS.map(f => [f.id, f])))).get(id) || ((core && core.propios) || []).find(f => f.id === id);
const sinAcento = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
// Alergias: bloquea lo que contiene el alérgeno y también lo que suele llevarlo según la marca.
const ALERGENOS = { l: ['Lácteos', 'queso-panela'], h: ['Huevo', 'huevo-entero'], g: ['Gluten o trigo', 'pan-integral'], p: ['Pescado', 'salmon-cocido'], m: ['Mariscos', 'camaron-cocido'], n: ['Nueces y almendras', 'nuez-pecana'], c: ['Cacahuate', 'cacahuate'], s: ['Soya', 'edamame'], j: ['Ajonjolí', 'ajonjoli'] };
const TRAZAS = {
  l: /^pan-|bolillo|bagel|salchicha|jamon|chorizo|chocolate|granola|hamburguesa|hot-dog|horchata|^mole|galletas|tortilla-de-harina|sushi|nuggets|milanesa|empanizado|salami|ahumada|caldo-de-pollo|mazapan|bbq|papas-fritas-de|tortilla-integral/, h: /fideo|nuggets|empanizado|mazapan|pure-de-papa|surimi|hamburguesa|hot-dog|^torta-|helado|bagel|^pan-|^pasta|chocolate/,
  g: /salami|ahumada|caldo-de-pollo|bbq|aderezo|papas-fritas-de|totopos|palomitas-con|gelatina|salchicha|jamon|chorizo|surimi|hojuelas|granola|avena|^mole|salsa-de-soya|chocolate|papas-a|enchiladas|sushi/, p: /surimi|sushi|ceviche|bbq|aderezo/, m: /surimi|sushi|ceviche|pulpo|calamar/,
  n: /cuernito|pan-dulce|dona-|concha|avellana|cacahuate|granola|chocolate|horchata|^mole|galletas|helado|almendra|^nuez|pistache|girasol|pepita/, c: /cuernito|pan-dulce|dona-|avellana|granola|chocolate|^mole|almendra|^nuez|pistache|girasol|pepita|galletas|helado/,
  s: /nuggets|milanesa|empanizado|salami|ahumada|margarina|aderezo|caldo-de-pollo|bbq|fideo|hot-cakes|dona-|cuernito|pan-dulce|concha|tortilla-integral|jamon|salchicha|chorizo|atun-en|surimi|^pan-|bolillo|hamburguesa|hot-dog|chocolate|suero|mayonesa|granola|galletas|pizza|burrito|^torta-|sushi|^mole|seitan|chicharo-en-polvo/, j: /pan-dulce|nuggets|empanizado|hamburguesa|^pan-|bagel|bolillo|sushi|granola|galletas/
};
const PORNOMBRE = { l: /leche|queso|crema|yogur|mantequilla|lacteo|requeson|cajeta|flan|helado/, h: /huevo|mayonesa|merengue|capeado|flan/, g: /trigo|\bpan\b|pasta|harina|galleta|cerveza|cebada|empanizad|pastel|torta|pizza/, p: /pescado|atun|salmon|tilapia|sardina|bacalao|anchoa|sushi|ceviche/, m: /camaron|jaiba|cangrejo|langosta|pulpo|calamar|ostion|almeja|mejillon|marisco|sushi/, n: /nuez|nueces|almendra|pistache|avellana|macadamia|mole/, c: /cacahuate|mani\b|mazapan|mole/, s: /soya|tofu|edamame|tempeh/, j: /ajonjoli|sesamo|tahini|hummus|mole/ };
const contiene = (f, g) => g === 'j' ? /ajonjoli|hummus|^mole/.test(f.id) || f.t.includes('j') : f.t.includes(g) || (g === 'l' && f.c === 'lac') || (g === 'h' && f.c === 'hue');
function alergia(core, f) {
  const p = core.perfil || {}; if ((p.alerF || []).includes(f.id)) return { q: f.n, propio: 1 };
  for (const g of p.alerG || []) if (ALERGENOS[g]) { if (contiene(f, g)) return { g, q: ALERGENOS[g][0] }; if ((f.img ? (f.tz || '').includes(g) : TRAZAS[g].test(f.id)) || (/^mio-/.test(f.id) && PORNOMBRE[g].test(sinAcento(f.n)))) return { g, q: ALERGENOS[g][0], puede: 1 }; }
  return null;
}
const alergiaNombre = (core, n) => { const p = core.perfil || {}, t = sinAcento(String(n)); return (p.alerG || []).filter(g => PORNOMBRE[g] && PORNOMBRE[g].test(t)).map(g => ALERGENOS[g][0]).concat((p.alerF || []).map(i => buscaId(core, i)).filter(f => f && t.includes(sinAcento(corto(f)))).map(f => f.n)); };
const ROLCAT = { ave: 'P', res: 'P', mar: 'P', hue: 'P', soy: 'P', lac: 'P', leg: 'C', cer: 'C', pan: 'C', ver: 'V', fru: 'F', gra: 'G' };
// cambia solo los ingredientes bloqueados por algo parecido, con gramos equivalentes
// g equivalentes al cambiar un alimento por otro del mismo papel
function equivale(f, y, g, rol) { const [a, b, s] = rango(y), q = rol === 'V' ? g : rol === 'P' ? g * f.p / Math.max(y.p, 1) : g * f.k / Math.max(y.k, 1); return Math.min(b, Math.max(a, Math.round(q / s) * s)); }
function sustituye(core, m, rng, malo = f => !!alergia(core, f), pool = despensa(core)) {
  const hay = new Set(m.items.map(x => x.id)), cambios = [], ligera = m.slot === 'desayuno' || m.slot === 'colacion';
  const items = m.items.map(x => {
    const f = buscaId(core, x.id), rol = x.rol || (f && ROLCAT[f.c]) || ''; if (!f || !malo(f)) return { ...x, rol };
    const fam = pool.filter(y => !hay.has(y.id) && ROLCAT[y.c] === rol && (!ligera || rol === 'V' || rol === 'G' || y.t.includes('d'))), igual = fam.filter(y => y.c === f.c), l = igual.length ? igual : fam; if (!l.length) { cambios.push([f.n, '']); return null; }
    const dist = y => Math.abs(y.p - f.p) / 25 + Math.abs(y.h - f.h) / 25 + Math.abs(y.f - f.f) / 20; l.sort((a, b) => dist(a) - dist(b)); const y = l[Math.floor(rng() * Math.min(3, l.length))];
    hay.add(y.id); cambios.push([f.n, y.n]); return { id: y.id, g: equivale(f, y, x.g, rol), rol };
  }).filter(Boolean);
  return { m: completa(core, { slot: m.slot, items, falta: [], prep: m.prep || '', ...(m.rc ? { rc: m.rc } : {}) }), cambios };
}
function permitido(core, f) {
  if (alergia(core, f)) return false;
  const d = core.perfil.dieta || [], carne = ['ave', 'res', 'mar'].includes(f.c) || /[okmp]/.test(f.t);
  if ((core.perfil.evita || []).includes(f.id)) return false;
  if ((d.includes('vegetariano') || d.includes('vegano')) && carne) return false;
  if (d.includes('vegano') && (f.c === 'hue' || f.c === 'lac' || /[lhe]/.test(f.t))) return false;
  if (d.includes('l') && f.c === 'lac') return false;
  return !d.some(x => x.length === 1 && f.t.includes(x));
}
const precio = (core, f) => (core.precios && core.precios[f.id]) ?? f.pr;
const costo = (core, f, g) => g * f.fa / 1000 * precio(core, f);
const nutr = (f, g) => ({ k: f.k * g / 100, p: f.p * g / 100, h: f.h * g / 100, f: f.f * g / 100 });
const suma = l => l.reduce((a, x) => ({ k: a.k + x.k, p: a.p + x.p, h: a.h + x.h, f: a.f + x.f }), { k: 0, p: 0, h: 0, f: 0 });
const corto = f => f.n.replace(/ (cocid|drenad|deshebrad|horneada|reventado|en hojuelas|desgranado|natural|texturizada|hidratada)[a-zé]*\b.*$/, '').replace(/ sin piel| entero(?!\w)| en agua| en aceite| 90\/10| 80\/20/g, '').replace('Pollo rostizado con piel', 'Pollo rostizado');
const piezas = (f, g) => f.un === 'cucharada' && g < 12.5 ? (n => `${n} ${n === 1 ? 'cucharadita' : 'cucharaditas'}`)(Math.max(.5, Math.round(g / f.u * 6) / 2)) : f.u ? (n => `${n} ${f.un}${n === 1 || /s$/.test(f.un) ? '' : /[aeiouáéó]$/.test(f.un) ? 's' : /z$/.test(f.un) ? 's' : f.un === 'plátano' ? 's' : 'es'}`)(Math.round(g / f.u * 2) / 2) : '';

// si cambian los datos de un alimento, lo ya anotado y los platos guardados se vuelven a calcular con los mismos gramos
function recalcula(core, days) {
  const base = new Map(FOODS.map(f => [f.id, f])), dias = []; let nucleo = false;
  for (const d in days) { let c = false; for (const e of days[d].e || []) { const f = e.id && base.get(e.id); if (!f || !(e.g > 0)) continue; const n = nutr(f, e.g); if (['k', 'p', 'h', 'f'].some(k => Math.abs(n[k] - (e[k] || 0)) > .05)) { Object.assign(e, n); c = true; } } if (c) dias.push(d); }
  for (const m of [...(core.recetas || []), ...((core.plan && core.plan.dias) || []).flatMap(d => d.comidas)]) { if (!m || !m.items) continue; const k = m.tot ? m.tot.k : -1; completa(core, m); if (Math.abs(m.tot.k - k) > .5) nucleo = true; }
  return { dias, nucleo };
}

/* ---------- armar platos por gramos ---------- */
function rango(f) {
  const u = f.u;
  if (f.id === 'huevo-entero') return [50, 200, 50];
  if (f.id === 'claras-de-huevo') return [33, 198, 33];
  if (/polvo/.test(f.id) && f.c !== 'gra') return [30, 60, 30];
  if (/salchicha/.test(f.id)) return [40, 160, 40];
  if (f.id === 'huevo-de-codorniz') return [45, 180, 9];
  if (/tocino|chorizo|chicharron|salami|machaca|carne-seca|panceta/.test(f.id)) return [20, 80, 10];
  if (/^milanesa|empanizado|chuleta-ahumada/.test(f.id)) return [u, u * 2, u];
  if (/nuggets|alitas/.test(f.id)) return [u * 3, u * 10, u];
  if (f.c === 'pan') return [u || 30, u >= 60 ? u * 2 : u === 25 ? 200 : u === 30 || u === 27 ? 4 * u : u >= 40 ? u * 3 : u * 6, u || 30];
  if (f.c === 'hue' && u) return [u, u * 4, u];
  if (f.c === 'lac') return /leche|kefir/.test(f.id) ? [150, 400, 10] : /yogur|skyr|quark/.test(f.id) ? [100, 350, 10] : /cottage|requeson/.test(f.id) ? [60, 200, 10] : [30, 110, 5];
  if (f.c === 'beb') return [200, 400, 50];
  if (f.c === 'leg') return [80, 250, 10];
  if (f.c === 'soy') return [80, 250, 10];
  if (/salvado|germen-de-trigo/.test(f.id)) return [10, 40, 5];
  if (f.c === 'cer') return f.k > 300 ? [20, 110, 5] : [80, 300, 10];
  if (f.c === 'ver') return [80, 200, 10];
  if (f.c === 'fru') return f.k > 200 ? (u ? [u, Math.max(u, Math.round(60 / u) * u), u] : [20, 60, 10]) : u ? (u < 40 ? [Math.round(80 / u) * u, Math.round(200 / u) * u, u] : [u, u * 2, u]) : [80, 250, 10];
  if (f.c === 'gra') return f.k > 800 ? [5, 20, 5] : f.id === 'aguacate' ? [30, 120, 10] : /chia|linaza|ajonjoli/.test(f.id) ? [5, 20, 5] : /hummus|aceituna|guacamole/.test(f.id) ? [30, 100, 10] : [10, 40, 5];
  if (/jamon|en-rebanadas|mortadela|bolona|roast-beef|lomo-canadiense|queso-de-puerco|morcilla/.test(f.id)) return [40, 160, 20];
  return [60, 300, 10];
}
// la proteína de un plato sale sobre todo de su fuente principal, no de sumar la poquita del arroz o la fruta
const fuenteP = f => ['ave', 'res', 'mar', 'hue', 'lac', 'soy', 'leg'].includes(f.c), BUENA = .7;
// la leguminosa de guarnición cuenta a la mitad cuando hay carne, huevo, queso o tofu, para que el plato lleve suficiente de lo principal
const pesoP = items => { const hay = items.some(x => fuenteP(x.f) && x.f.c !== 'leg'); return items.map(x => !fuenteP(x.f) ? 0 : x.f.c === 'leg' && hay ? .5 : 1); };
const topeP = items => { const w = pesoP(items); return items.reduce((s, x, i) => s + w[i] * (x.r || rango(x.f))[1] * x.f.p / 100, 0); };
// otra fuente que combine: en un desayuno dulce solo leche, yogur, requesón o huevo
const segundaP = (slot, l, pool) => { const dulce = slot === 'desayuno' && !l.some(x => x.f.c === 'ver' || x.f.c === 'pan'); const r = pool.filter(f => fuenteP(f) && !/polvo/.test(f.id) && rango(f)[1] * f.p / 100 >= 10 && !l.some(x => x.f === f) && (dulce ? f.id === 'huevo-entero' || /leche|yogur|kefir|cottage|requeson/.test(f.id) && !(/leche|kefir/.test(f.id) && l.some(x => /leche|kefir|bebida/.test(x.f.id))) : slot === 'desayuno' ? f.t.includes('d') && !/leche|yogur|kefir/.test(f.id) || f.c === 'hue' || f.c === 'leg' : !/leche|yogur|kefir/.test(f.id))), s = r.filter(f => f.c !== 'leg'); return s.length ? s : r; };
const topeK = items => items.reduce((s, x) => s + (x.r || rango(x.f))[1] * x.f.k / 100, 0);
function ajusta(items, T) {
  const R = items.map(x => x.r || rango(x.f)), g = R.map(r => r[0]), W = pesoP(items), hayP = W.some(Boolean);
  const error = () => {
    let k = 0, p = 0, h = 0, f = 0, b = 0;
    items.forEach((x, i) => { k += x.f.k * g[i]; p += x.f.p * g[i]; b += W[i] * x.f.p * g[i]; h += x.f.h * g[i]; f += x.f.f * g[i]; });
    const q = (a, b) => ((a / 100 - b) / Math.max(b, 8)) ** 2;
    return 5 * q(k, T.k) + (p / 100 > T.p ? 1.2 : 4) * q(p, T.p) + 0.7 * q(h, T.h) + 0.7 * q(f, T.f) + (hayP ? 8 * (Math.max(0, BUENA * T.p - b / 100) / Math.max(T.p, 8)) ** 2 : 0) + items.reduce((s, x, i) => s + (x.r ? 0.03 * ((g[i] - (R[i][0] + R[i][1]) / 2) / Math.max(20, R[i][1])) ** 2 : x.f.c === 'ver' ? 0.04 * ((g[i] - 120) / 120) ** 2 : 0), 0);
  };
  let e = error();
  for (const m of [8, 4, 2, 1, 4, 1]) for (let v = 0; v < 24; v++) {
    let mejora = false;
    for (let i = 0; i < g.length; i++) for (const s of [m, -m]) {
      const a = g[i], b = Math.min(R[i][1], Math.max(R[i][0], a + s * R[i][2]));
      if (a === b) continue;
      g[i] = b; const n = error();
      if (n < e - 1e-9) { e = n; mejora = true; } else g[i] = a;
    }
    if (!mejora) break;
  }
  return items.map((x, i) => ({ f: x.f, g: g[i], rol: x.rol, ...(x.r ? { r: x.r } : {}) }));
}
const caro = (core, f, rol) => {
  const c = precio(core, f) * f.fa / 1000;
  return rol === 'P' ? c * 2500 / Math.max(f.p, 3) : rol === 'C' ? c * 20000 / f.k : rol === 'G' ? c * 9000 / f.k : c * 120;
};
// qué alimentos ayudan más a lo que la persona quiere lograr
const PROC = /jamon|salchicha|mortadela|en-rebanadas|carne-seca|salmuera|morcilla|queso-de-puerco|tocino|chorizo|salami|chuleta-ahumada|nuggets|chicharron|pastor/, SATU = f => /mantequilla|manteca|aceite-de-coco|margarina/.test(f.id) || (f.c === 'lac' && /crema/.test(f.id)), HIERRO = /bistec|filete-de-res|higado|machaca|molida-de-res-90|espinaca|lenteja|frijol|garbanzo/, CARGA = /arroz|pasta|papa|avena|platano|camote|bolillo|fideo/;
function gusto(p, f, rol) {
  const M = p.metas || []; if (!M.length) return 1; let w = 1; const sano = M.includes('sano'), en = M.includes('energia');
  if (sano || en) { if (f.c === 'cer' || f.c === 'pan') w *= (f.fi || 0) * 100 / f.k >= 1.2 ? 2 : .35; if (f.c === 'leg') w *= 1.8; if (PROC.test(f.id)) w *= .12; }
  if (sano) { if (f.c === 'mar') w *= 1.6; if (SATU(f)) w *= .2; if (f.c === 'res' && f.f > 12) w *= .4; }
  if (en && HIERRO.test(f.id)) w *= 1.3; if (M.includes('rendir') && rol === 'C' && CARGA.test(f.id)) w *= 1.5; if (rol === 'P' && !sano && !en && PROC.test(f.id)) w *= .4; else if (M.includes('musculo') && rol === 'P' && f.p * 4 / f.k > .5) w *= 1.4;
  return w;
}
const memoG = new Map(), gustoR = (core, r) => { const M = core.perfil.metas || []; if (!M.includes('sano') && !M.includes('energia')) return 1; if (!memoG.has(r.n)) memoG.set(r.n, r.ing.some(g => !g.op && g.niv[0].length && g.niv[0].every(i => PROC.test(i))) ? .12 : r.ing.some(g => !g.op && g.niv.flat().some(i => (buscaId(null, i) || {}).c === 'leg')) ? 1.4 : 1); return memoG.get(r.n); };
// verdura, fruta y fibra que le faltan a un plato
const pocaV = (core, m, x) => { const M = core.perfil.metas || []; if (!M.includes('sano') && !M.includes('energia')) return 0; let v = 0, fi = 0; m.items.forEach(y => { const f = buscaId(core, y.id); if (!f) return; if (f.c === 'ver' || f.c === 'fru') v += y.g; fi += (f.fi || 0) * y.g / 100; }); return .22 * Math.max(0, 1 - v / (400 * x)) + .22 * Math.max(0, 1 - fi / (28 * x)); };
function elige(core, lista, rol, o) {
  if (!lista.length) return null;
  const w = lista.map(f => Math.exp(-(o.lam || 0) * caro(core, f, rol)) * (o.repite ?? 0.35) ** ((o.usados || {})[f.id] || 0) * ((o.casa || []).includes(f.id) ? (o.peso || 2.5) : 1) * gusto(core.perfil, f, rol));
  let r = o.rng() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < w.length; i++) if ((r -= w[i]) <= 0) return lista[i];
  return lista[lista.length - 1];
}
const SLOTS = { desayuno: 'Desayuno', comida: 'Comida', cena: 'Cena', colacion: 'Colación' };
// en el embarazo no se proponen: crudos, curados, quesos de moho ni hígado
const CUIDA = /^(jamon-serrano|salmon-ahumado|queso-(brie|azul)|pepperoni|salami|higado|germen|pastrami|salmon-crudo|ostion-fresco|pate|caviar|pescado-ahumado|queso-camembert|pez-espada|carne-seca)/;
// qué tanto aparece cada cocina en el plan
const COCINAS = { dia: 'De diario', med: 'Mediterránea y europea', asia: 'Asiática', lat: 'Latina', ame: 'Americana', mex: 'Mexicana' }, TOCA = { dia: 1.3, med: 1.1, asia: .9, lat: .6, ame: .7, mex: .8 };
const COCCION = { plancha: 'A la plancha', horno: 'Al horno', aire: 'Freidora de aire', guisado: 'Guisado', vapor: 'Hervido o al vapor', frio: 'Sin cocinar' };
function despensa(core, solo) {
  return todos(core).filter(f => !f.t.includes('y') && !f.t.includes('w') && !(core.perfil.emb && CUIDA.test(f.id)) && (solo || !f.t.includes('x')) && !HECHOS[f.c] && f.c !== 'ext' && permitido(core, f) && (!solo || solo.includes(f.id)));
}
/* ---------- recetario: platos de verdad, con gramos a la medida ---------- */
const RECETAS = RECETARIO.trim().split('\n').map((l, k) => {
  const p = l.split(';'), exp = t => t.split('|').map(b => b.split('/').flatMap(i => i[0] === '@' ? GRUPOS[i.slice(1)].split('|')[0].split('/') : [i])), sub = t => t.split('|').concat(...t.split(/[|/]/).filter(i => i[0] === '@').map(i => GRUPOS[i.slice(1)].split('|').slice(1)));
  return { k, n: p[0], s: p[1], fam: p[2].split('.')[0], coc: p[2].split('.')[1], met: p[3], min: +p[4], ing: p[5].split(',').map(x => { const m = /^(\??)([PCVGF]) (\S+) (\d+)-(\d+)$/.exec(x), niv = sub(m[3]).map(b => exp(b).flat()); return { op: !!m[1], rol: m[2], niv, ids: new Set(niv.flat()), a: +m[4], b: +m[5] }; }), p: p.slice(6).join(';').split(' // ') };
});
const porNombre = new Map(RECETAS.map(r => [r.n, r])), LETRA = { desayuno: 'd', comida: 'c', cena: 'n', colacion: 's' };
const LISTO = /rostizad|nuggets|milanesa|alitas|carnitas|machaca|empanizad|al-pastor|barbacoa|tilapia-frita|calamar-frito|en-salsa|en-salmuera/, FRIO = /jamon|atun-en|sardina|salami|surimi|mortadela|bolona|en-rebanadas|pastrami|roast-beef|ahumad[oa]$|enlatado|en-lata|carne-seca|queso-de-puerco|lomo-canadiense|pepperoni|anchoa/;
const comun = f => /^(pollo|pechuga-de-pollo|muslo-de-pollo|pierna-de-pollo)/.test(f.id) ? 'pollo' : /pavo-cocida/.test(f.id) && !/molida/.test(f.id) ? 'pavo' : /^molida-de-(pollo|pavo|cerdo)/.test(f.id) ? 'carne molida de ' + RegExp.$1 : /^molida/.test(f.id) ? 'carne molida' : /^(lomo|pierna|chuleta)-de-cerdo/.test(f.id) ? 'cerdo' : /^frijol(-|$)/.test(f.id) ? 'frijol' : /^huevo-entero/.test(f.id) ? 'huevo' : /^atun-en/.test(f.id) ? 'atún' : /^yogur/.test(f.id) ? 'yogur' : /^falda|^chambarete/.test(f.id) ? 'res' : /^pasta/.test(f.id) ? 'pasta' : corto(f).toLowerCase();
function pasoRango(f, a, b) { // porciones que se pueden medir: piezas completas, cucharaditas o de 5 en 5
  if (f.u && /pan|hue/.test(f.c) || f.u >= 40 && /ave|res|mar|fru/.test(f.c)) { const u = f.u; if (f.c === 'fru' && b < u * .8) return [a, b, b <= 12 ? 1 : 5]; const lo = Math.max(u, Math.round(a / u) * u); return [lo, Math.max(lo, Math.floor(b / u + .01) * u), u]; }
  return [a, b, b <= 12 ? 1 : b <= 60 ? 5 : 10];
}
// de qué receta es un plato: vale mientras tenga todo lo que la receta pide
function deReceta(core, m) {
  const r = m && m.rc && porNombre.get(m.rc); if (!r) return null; const libre = m.items.map(x => x.id), q = r.ing.map(() => null), pide = r.ing.map((g, i) => i).filter(i => !r.ing[i].op).sort((a, b) => libre.filter(x => r.ing[a].ids.has(x)).length - libre.filter(x => r.ing[b].ids.has(x)).length);
  const casa = n => { if (n === pide.length) return true; const i = pide[n]; for (const id of libre.slice()) { if (!r.ing[i].ids.has(id)) continue; const j = libre.indexOf(id); libre.splice(j, 1); q[i] = id; if (casa(n + 1)) return true; q[i] = null; libre.splice(j, 0, id); } return false; }; if (!casa(0)) return null;
  r.ing.forEach((g, i) => { if (!g.op) return; const j = libre.findIndex(id => g.ids.has(id)); if (j >= 0) q[i] = libre.splice(j, 1)[0]; }); q.forEach((id, i) => { if (id) q[i] = m.items.find(x => x.id === id); });
  return { r, q: q.map(x => x && { ...x, f: buscaId(core, x.id) }), extra: libre.map(id => m.items.find(x => x.id === id)).map(x => ({ ...x, f: buscaId(core, x.id) })).filter(x => x.f) };
}
const My = s => s && s[0].toUpperCase() + s.slice(1);
function nombreR(d) { return My(d.r.n.replace(/\{([a-zA-Z])(\d+)\}/g, (_, t, i) => { const f = d.q[+i].f, n = /n/i.test(t) ? corto(f).toLowerCase() : comun(f); return t === t.toUpperCase() ? My(n) : n; }).replace(/ y (?=i[^e])/g, ' e ')); }
const cantR = x => cantR0(x).replace(/^(\d\S* tortillas) integral de/, '$1 integrales de');
function cantR0(x) { const f = x.f, n = corto(f).toLowerCase(); if (f.u && (f.c === 'pan' || f.c === 'hue') || f.u >= 40 && f.c === 'fru' && Math.abs(x.g / f.u - Math.round(x.g / f.u)) < .05 && x.g >= f.u * .9) { const z = piezas(f, x.g), u = f.un; return f.id === 'huevo-entero' ? `${z} (${x.g} g)` : n.startsWith(u) ? `${z}${n.slice(u.length).replace(/^s/, '')} (${x.g} g)` : n.includes(' ' + u) ? `${z}${n.slice(n.indexOf(' ' + u) + u.length + 1)} (${x.g} g)` : z.replace(/^[\d.]+ /, '').replace(/s$/, '') === n ? `${z} (${x.g} g)` : `${z} de ${n} (${x.g} g)`; } return `${x.g} g de ${n}`; }
const grados = f => f.c === 'ave' || /pollo|pavo/.test(f.id) ? 74 : /molida|higado/.test(f.id) ? 71 : 63;
function pasosR(core, d) {
  const hechos = {
    k: x => { const f = x.f, n = corto(f).toLowerCase(), g = x.g; if (LISTO.test(f.id)) return `Calienta ${g} g de ${n} hasta que salga humeando (74 °C) y ${/deshebr|rostizado/.test(f.id) ? 'desmenúzalo' : 'córtalo'}.`; if (/^molida/.test(f.id)) return hechos.m(x); if (/hue/.test(f.c)) return `Hierve ${cantR(x)} 10 min, pélalos y pícalos.`; if (f.c === 'ave') return `Cuece el ${comun(f)} en agua con sal 15 a 20 min, hasta 74 °C en el centro. Desmenúzalo y pesa ${g} g.`; if (/falda|chambarete|barbacoa/.test(f.id)) return `Cuece la carne en agua con sal, tapada, 2 a 3 h (40 a 60 min en olla de presión), hasta que se deshebre. Pesa ${g} g.`; if (f.c === 'res') return `Cuece la carne en agua con sal 40 a 50 min, hasta que esté suave. Desmenúzala y pesa ${g} g.`; if (/soya-tex/.test(f.id)) return `Exprime bien ${g} g de soya ya hidratada y dórala 5 min con sal.`; if (f.c === 'leg') return `Calienta ${g} g de ${n}, pesados ya cocidos, y machácalos un poco con sal.`; if (/papa|camote/.test(f.id)) return `Machaca ${g} g de ${n}, pesados ya cocidos, con sal.`; if (f.c === 'ver') return `Saltea ${g} g de ${n} 5 min, hasta que se seque.`; if (f.c === 'lac') return `Corta ${g} g de ${n}.`; if (FRIO.test(f.id)) return `Escurre o pica ${g} g de ${n}.`; return hechos.a(x); },
    m: x => /^molida/.test(x.f.id) ? `Dora la ${comun(x.f)} 8 a 10 min con sal, desbaratándola, hasta ${/pollo|pavo/.test(x.f.id) ? 74 : 71} °C. Escúrrela y pesa ${x.g} g.` : hechos.k(x),
    a: x => { const f = x.f, n = corto(f).toLowerCase(), g = x.g; if (LISTO.test(f.id)) return `Calienta ${g} g de ${n} hasta que el centro llegue a 74 °C.`; if (/^molida|soya-tex/.test(f.id)) return hechos.m(x); if (FRIO.test(f.id)) return /atun|sardina|surimi/.test(f.id) ? `Escurre ${g} g de ${n}.` : `Dora ${g} g de ${n} en trozos 3 min.`; if (/chorizo|tocino/.test(f.id)) return `Dora ${g} g de ${n} 6 min, hasta que quede bien cocido. Quita la grasa que suelte.`; if (/salchicha/.test(f.id)) return `Dora ${g} g de ${n} en rodajas 5 min, hasta que salga humeando.`; if (f.c === 'hue') return `Hierve ${cantR(x)} 10 min y pélalos.`; if (f.c === 'leg') return `Ten listos ${g} g de ${n}, pesados ya cocidos.`; if (/tofu|tempeh|seitan/.test(f.id)) return `Dora ${g} g de ${n} en cubos 6 a 8 min con sal.`; if (f.c === 'lac') return /panela|oaxaca/.test(f.id) ? `Dora ${g} g de ${n} en cubos 2 min por lado.` : `Corta ${g} g de ${n} en cubos.`; if (/pulpo/.test(f.id)) return `Cuece el pulpo 45 a 60 min en agua, hasta que un cuchillo entre fácil. Pesa ${g} g.`; if (/camaron|calamar|ostion/.test(f.id)) return `Cocina el ${n} en sartén caliente 3 a 5 min, hasta que quede firme y ya no se vea transparente. Pesa ${g} g ya cocidos.`; if (f.c === 'mar') return `Cocina el pescado en sartén 3 a 4 min por lado con sal, hasta 63 °C en el centro. Pesa ${g} g ya cocidos.`; if (f.c === 'ver') return hechos.k(x); return `Cocina ${f.c === 'ave' ? 'el ' + comun(f) : 'la carne'} en sartén caliente ${f.c === 'ave' ? '5 a 6' : '3 a 5'} min por lado con sal, hasta ${grados(f)} °C en el centro. Déjala reposar 3 min y pesa ${g} g ya cocidos.`.replace('Déjala', f.c === 'ave' ? 'Déjalo' : 'Déjala'); }
  };
  hechos.t = x => x.f.c === 'soy' || x.f.c === 'lac' ? 'hasta que dore' : `hasta ${grados(x.f)} °C en el centro`; hechos.v = x => x.f.c === 'mar' ? '8 a 10 min, hasta 63 °C en el centro' : '15 a 20 min, hasta 74 °C en el centro';
  const fem = /^(carne|res$|lenteja|alubia|haba|papa|basa|sierra|tilapia|merluza|trucha|soya|sardina|salchicha|jaiba|arrachera|cecina|machaca|barbacoa|falda|milanesa)/, art = (a, x) => { const w = comun(x.f), pl = /^(setas|alitas|nuggets|carnitas)/.test(w), f = fem.test(w) || /^(setas|alitas|carnitas)/.test(w), k = pl ? (f ? 'las' : 'los') : f ? 'la' : 'el'; return /^[ED]/.test(a) ? My(k) : /del/.test(a) ? (k === 'el' ? 'del' : 'de ' + k) : /al/.test(a) ? (k === 'el' ? 'al' : 'a ' + k) : k; };
  const S = [], hay = i => !!d.q[i]; let usados;
  const lista = t => t.split(/(?<=\.) /).map(o => { const i = o.lastIndexOf(', '), z = o.slice(i + 2); return i > 0 && /^\d+ (g de|[a-z]+ .*\()/.test(z) && !/ y /.test(z) && /\d/.test(o.slice(0, i)) && !/ y \d/.test(o) ? o.slice(0, i) + ' y ' + z : o; }).join(' ');
  const llena = t => t.replace(/\{([a-zA-Z]?)(\d+)\}/g, (_, c, i) => { const x = d.q[+i]; if (!x) return ''; usados.add(x.id); return !c ? cantR(x) : c === 'n' ? corto(x.f).toLowerCase() : c === 'c' ? comun(x.f) : c === 'g' ? x.g + ' g' : hechos[c](x); });
  for (const p of d.r.p) { usados = new Set(); let t = p.replace(/\[([^\]]*)\]/g, (_, x) => { const [si, no = ''] = x.split('|'); return (si.match(/\{[a-z]?(\d+)\}/gi) || []).every(y => hay(+/\d+/.exec(y)[0])) ? si : no; }); t = llena(t.replace(/\b([Ee]l|del|al) \{c(\d+)\}/g, (y, a, i) => d.q[+i] ? `${art(a, d.q[+i])} {c${i}}` : y)).replace(/^(\s*(?:Sirve|Termina|Acompaña)),? ?y /, '$1 con ').replace(/(Sirve|Termina|Acompaña|sirve|Sazona|Mezcla)\s*[,.]\s*$/, '$1.').replace(/\b(Pica|Licúa) , /g, '$1 ').replace(/\s+([.,])/g, '$1').replace(/([.,]),/g, '$1').replace(/ {2,}/g, ' ').trim(); if (/^(Termina|Pica|Baña)\.?$/.test(t) || !t) continue; S.push({ t: My(lista(t)).replace(/: ([A-Z])/g, (_, c) => ': ' + c.toLowerCase()), ids: [...usados] }); }
  const casa = m => m; if (d.extra.length) S.push({ t: `${/(^|\. )Acompaña con [^.]*\.$/.test((S[S.length - 1] || { t: '' }).t) ? 'Completa el plato' : 'Acompaña'} con ${d.extra.map(x => cantR(x) + (x.f.id === 'huevo-entero' ? ' bien cocido' : '')).join(', ').replace(/, ([^,]*)$/, ' y $1')}.`, ids: d.extra.map(x => x.id) });
  // un huevo se pela; varios se pelan
  S.forEach(p => { p.t = p.t.replace(/(\b1 huevo \(50 g\)),? cocidos/g, '$1 cocido').replace(/(\b1 huevo \(50 g\) 10 min(?: y|,)) (enfríalos y )?pélalos(?: y (pícalo|pártelo|rebánalo)s)?/g, (_, a, b, c) => `${a} ${b ? 'enfríalo y ' : ''}pélalo${c ? ' y ' + c : ''}`).replace(/(\b1 huevo \(50 g\)) estrellados\b/g, '$1 estrellado').replace(/(\b1 huevo \(50 g\)[^.]*), tapados\b/g, '$1, tapado').replace(/puré de tomate picados?\b/g, 'puré de tomate').replace(/pitas integral\b/g, 'pitas integrales').replace(/(\d huevos \([^)]*\)) bien cocido\b/g, '$1 bien cocidos').replace(/(\d huevos \([^)]*\)[^.]*), agrégalo y mueve hasta que cuaje por completo/g, '$1, agrégalos y mueve hasta que cuajen por completo'); });
  return S;
}
// elige una receta que se pueda hacer con lo que hay y le ajusta los gramos
function cocinaR(core, slot, T, o) {
  const us = o.usados || {}, casa = new Set(core.casa || []), pool = new Set(o.pool.map(f => f.id)), solo = o.solo ? new Set([...pool, ...core.casa]) : null, puede = new Map();
  const ok = id => { if (puede.has(id)) return puede.get(id); const f = buscaId(core, id), v = !!f && !(core.perfil.emb && CUIDA.test(id)) && permitido(core, f) && (!solo || solo.has(id)); puede.set(id, v); return v; };
  let L = RECETAS.filter(r => r.s.includes(LETRA[slot]) && (!o.una || r.n === o.una) && (!o.prep || r.met === o.prep) && !(o.fuera || []).includes(r.n) && r.ing.every(g => g.op || g.niv.some(n => n.some(ok)))); if (!L.length) return null;
  // ninguna cocina manda: cada una pesa lo mismo sin importar cuántas recetas tenga, y la que ya salió cede el turno
  const cuantas = L.reduce((m, r) => (m[r.coc] = (m[r.coc] || 0) + 1, m), {}), turno = r => TOCA[r.coc] / cuantas[r.coc] ** .85 * (o.una ? 1 : .72 ** (us['z:' + r.coc] || 0));
  const peso = r => turno(r) * (o.repite ?? .35) ** (2.2 * (us['r:' + r.n] || 0)) * .6 ** (us['f:' + r.fam] || 0) * gustoR(core, r), saca = l => { const w = l.map(peso); let z = o.rng() * w.reduce((a, b) => a + b, 0); for (let i = 0; i < l.length; i++) if ((z -= w[i]) <= 0) return l[i]; return l[l.length - 1]; };
  const sano = (core.perfil.metas || []).some(x => x === 'sano' || x === 'energia'); let mejor = null, nota = 1e9;
  for (let v = 0; v < 6 && L.length; v++) {
    const r = saca(L); L = L.filter(x => x !== r); const pon = [], ya = new Set();
    for (const g of r.ing) { const extra = o.mixto && g.op; let l = null; for (const n of g.niv) { l = n.filter(i => ok(i) && !ya.has(i) && (!extra || casa.has(i) || us[i])); if (o.mixto && g.niv.length > 1 && !l.some(i => casa.has(i)) && g.niv.flat().some(i => ok(i) && casa.has(i) && !ya.has(i))) continue; if (l.length) break; } if (!l || !l.length) { if (g.op) continue; pon.length = 0; break; }
      const f = elige(core, l.map(i => buscaId(core, i)), g.rol, { ...o, usados: Object.fromEntries(l.map(i => [i, Math.min(2, us[i] || 0)])), ...(o.mixto ? { peso: 12, casa: [...casa, ...l.filter(i => us[i])] } : {}) }); ya.add(f.id); pon.push({ f, rol: g.rol, r: pasoRango(f, g.a, g.b) }); }
    if (!pon.length) continue;
    // si no llena, se acompaña con algo que le quede
    const sinLeg = /ensalada|sopa|pasta/.test(r.fam), lado = (ids, rol) => { const l = ids.filter(i => ok(i) && !(sinLeg && buscaId(core, i).c === 'leg') && !ya.has(i) && !(buscaId(core, i).c === 'leg' && pon.some(x => x.f.c === 'leg')) && !(/queso/.test(i) && pon.some(x => /queso|requeson/.test(x.f.id))) && (!o.mixto || casa.has(i) || us[i])); if (!l.length) return false; const f = elige(core, l.map(i => buscaId(core, i)), rol, o); ya.add(f.id); pon.push({ f, rol, r: f.c === 'cer' ? [60, 180, 10] : f.c === 'leg' ? [80, 170, 10] : rango(f) }); return true; }, tiene = c => pon.some(x => x.f.c === c), base = slot === 'desayuno' || slot === 'colacion', FR = ['platano', 'manzana', 'papaya', 'fresa', 'melon', 'naranja', 'mango', 'pera', 'sandia'], dulce = /avena|dulce|licuado|fruta/.test(r.fam);
    if (slot !== 'colacion') {
      const mx = r.coc === 'mex' || r.coc === 'lat', LEG = mx ? ['frijol-negro-cocido', 'frijol-bayo-cocido', 'frijol-peruano-cocido'] : r.coc === 'asia' && !/indio|masala|curry|Samosa/i.test(r.n) ? ['edamame'] : ['lenteja-cocida', 'garbanzo-cocido', 'alubia-cocida', 'chicharo-cocido'], TOR = mx ? ['tortilla-de-maiz'] : [];
      if (topeP(pon) < T.p * .82) lado(dulce ? ['huevo-entero', 'yogur-griego-natural', 'leche-entera', 'leche-semidescremada', 'requeson'] : base ? ['queso-panela', 'jamon-de-pavo', 'queso-fresco', 'yogur-griego-natural', 'huevo-entero', ...(mx ? ['frijol-negro-cocido'] : [])] : [...LEG, 'queso-panela', 'huevo-entero', 'yogur-natural'], 'P');
      for (let i = 0; i < 2 && topeK(pon) < T.k * 1.08; i++) lado(base ? (dulce || i ? FR : tiene('pan') ? FR : [...TOR, 'pan-integral', 'bolillo']) : sinLeg ? (i || tiene('pan') ? FR : [...TOR, 'pan-integral', 'bolillo', 'baguette']) : !pon.some(x => /arroz|pasta|papa/.test(x.f.id)) && !tiene('pan') ? ['arroz-blanco-cocido', ...TOR, 'arroz-integral-cocido', 'papa-cocida'] : !tiene('leg') && LEG.length ? LEG : FR, 'C');
    }
    if (sano && slot !== 'colacion' && pon.reduce((a, x) => a + (/ver|fru/.test(x.f.c) ? (x.r || rango(x.f))[1] : 0), 0) < 150) lado(base ? FR : ['brocoli-cocido', 'calabacita-cocida', 'pepino', 'jitomate', ...(r.coc === 'mex' ? ['nopal-cocido'] : []), 'zanahoria', 'ejote-cocido', 'lechuga', 'espinaca'], 'V');
    const aj = ajusta(pon, T), m = { slot, items: aj.map(x => ({ id: x.f.id, g: x.g, rol: x.rol, r: x.r })), falta: [], prep: '', rc: r.n }; completa(core, m);
    const nuevos = o.mixto ? aj.filter(x => !casa.has(x.f.id) && !us[x.f.id]).length : 0, k = Math.abs(m.tot.k / T.k - 1), pr = slot === 'colacion' ? 0 : Math.max(0, .92 - m.tot.p / T.p), n = 3 * Math.max(0, k - .05) + 5 * pr + .28 * nuevos + (o.lam || 0) * m.costo / 9 + .5 * (us['r:' + r.n] || 0) + .12 * (us['f:' + r.fam] || 0) + (sano ? pocaV(core, m, { desayuno: .25, comida: .35, cena: .27 }[slot] || .13) : 0) + o.rng() * .12;
    if (n < nota) { nota = n; mejor = m; mejor.err = [k, pr]; } if (n < .16 && v > 0 && !o.lam && !o.mixto) break;
  }
  if (!mejor || (!o.una && (mejor.err[0] > .3 || mejor.err[1] > .3))) return null; delete mejor.err;
  if (o.usados) { mejor.items.forEach(x => us[x.id] = (us[x.id] || 0) + 1); us['r:' + mejor.rc] = (us['r:' + mejor.rc] || 0) + 1; const q = porNombre.get(mejor.rc); for (const f of ['f:' + q.fam, 'z:' + q.coc]) us[f] = (us[f] || 0) + 1; }
  return mejor;
}
// el recetario completo, con lo que te falta de cada una
function recetario(core) {
  const casa = new Set(core.casa || []), ok = i => { const f = buscaId(core, i); return f && permitido(core, f); };
  return RECETAS.map(r => { const q = r.ing.map(g => { const l = g.niv.flat().filter(ok), id = l.find(i => casa.has(i)) || l[0]; return id ? { f: buscaId(core, id), no: !g.op && !casa.has(id) } : null; }); return r.ing.some((g, i) => !g.op && !q[i]) ? null : { r, q, n: nombreR({ r, q }), falta: q.filter(x => x && x.no).map(x => x.f) }; }).filter(Boolean);
}
// una receta en particular, con los gramos para esta persona
function haz(core, n, slot, T, rng) { const r = porNombre.get(n), base = { rng, usados: null, una: n, pool: despensa(core), casa: core.casa, peso: 12, lam: 0 }; return r && (core.casa.length && cocinaR(core, slot, T, { ...base, mixto: true }) || cocinaR(core, slot, T, base)); }
// qué comprar para que salgan más recetas: solo cuenta las que se quedan a un ingrediente
function casi(core, slot, n = 3) {
  const casa = new Set(core.casa || []), R = new Map(), ok = i => { const f = buscaId(core, i); return f && permitido(core, f); }, hay = g => g.niv.flat().find(i => casa.has(i) && ok(i));
  for (const r of RECETAS) { if (!r.s.includes(LETRA[slot])) continue; const f = r.ing.filter(g => !g.op && !hay(g)); if (f.length !== 1) continue; const id = f[0].niv.flat().find(ok); if (!id) continue; const q = r.ing.map(g => { const i = g === f[0] ? id : hay(g); return i ? { f: buscaId(core, i) } : null; }), l = R.get(id) || []; l.push(nombreR({ r, q })); R.set(id, l); }
  return [...R].sort((a, b) => b[1].length - a[1].length).slice(0, n).map(([id, l]) => ({ id, l }));
}
function armar(core, slot, T, o) {
  const rec = cocinaR(core, slot, T, o); if (rec) return rec;
  const P = o.pool, c = (...x) => P.filter(f => x.includes(f.c) && f.id !== 'limon'), d = l => l.filter(f => f.t.includes('d')), pon = [], falta = [];
  const mete = (rol, lista, nombre) => { const f = elige(core, lista.filter(f => !pon.some(x => x.f === f)), rol, o); if (f) pon.push({ f, rol }); else if (nombre) falta.push(nombre); return f; };
  const quesos = c('lac').filter(f => /queso|requeson/.test(f.id)), lacteo = c('lac', 'beb').filter(f => f.t.includes('d') && !/queso|requeson/.test(f.id) && (f.c === 'lac' || /^bebida-de-(soya|almendra|avena|arroz|coco)|leche/.test(f.id)));
  const secos = c('cer').filter(f => f.t.includes('d')), semillas = c('gra').filter(f => f.k > 480 && f.k < 800);
  if (slot === 'colacion') {
    const op = [lacteo, semillas, c('hue'), quesos.filter(f => f.t.includes('d'))].filter(l => l.length);
    if (o.solo && o.rng() < 0.4 && c('pan').length && (quesos.length || c('hue').length)) { mete('C', c('pan')); mete('P', quesos.concat(c('hue'))); const it = ajusta(pon, T).map(x => ({ id: x.f.id, g: x.g, rol: x.rol })); if (o.usados) it.forEach(x => o.usados[x.id] = (o.usados[x.id] || 0) + 1); return completa(core, { slot, items: it, falta, prep: o.prep || '' }); }
    mete('F', d(c('fru')), 'una fruta');
    if (op.length) mete('P', op[Math.floor(o.rng() * op.length)]);
    if (T.k > 240 && !pon.some(x => semillas.includes(x.f)) && o.rng() < 0.7) mete('G', semillas);
    if (T.k > 380 || topeK(pon) < T.k * 1.15) mete('C', secos.length ? secos : c('pan'));
  } else if (slot === 'desayuno') {
    const dulce = secos.length && (lacteo.length || (o.solo && d(c('fru')).length)), sal = d(c('hue', 'ave', 'res', 'lac', 'soy')).filter(f => !lacteo.includes(f)).concat(c('soy').filter(f => f.id === 'tofu-firme'));
    if (dulce && (o.rng() < (lacteo.some(f => f.p >= 3) ? .4 : .12) || (!sal.length && !c('leg').length))) {
      mete('P', lacteo); mete('C', secos); mete('F', d(c('fru'))); mete('G', semillas.filter(f => f.t.includes('d')).length ? d(semillas) : semillas);
      if (T.p > 38) mete('P', c('hue'));
      if (T.k > 750) mete('F', d(c('fru')));
    } else {
      mete('P', sal.length ? sal : c('ave', 'res', 'mar', 'leg'), 'una proteína (huevo, jamón o queso)');
      if (T.p > 38) mete('P', c('hue').length ? c('hue') : sal);
      mete('C', d(c('pan')).length ? d(c('pan')) : c('cer', 'pan'), 'un cereal, pan o tortilla');
      mete('V', d(c('ver')).length ? d(c('ver')) : c('ver'), 'una verdura');
      mete('G', c('gra').filter(f => f.id === 'aguacate' || f.k > 800));
      if (T.k > 480) mete('F', d(c('fru')));
    }
  } else {
    const veg = (core.perfil.dieta || []).includes('vegano') || (core.perfil.dieta || []).includes('vegetariano');
    let prot = c('ave', 'res', 'mar', 'soy').filter(f => !/polvo/.test(f.id) && !(f.t.includes('d') && f.un === 'rebanada'));
    if (!veg) prot = prot.filter(f => f.c !== 'soy' || o.rng() < 0.15 || o.solo);
    if (slot === 'cena' || o.solo || !prot.length) prot = prot.concat(c('hue').filter(f => f.id === 'huevo-entero'), quesos);
    if (!prot.length) prot = c('leg', 'lac');
    if (o.solo && c('leg').length && o.rng() < 0.3) prot = c('leg');
    mete('P', prot, 'una proteína (pollo, huevo, atún, frijol o tofu)');
    mete('C', c('cer', 'pan').filter(f => f.k < 300 || f.c === 'pan').filter(f => !f.t.includes('d') || f.c === 'pan'), 'un cereal, tortilla o tubérculo');
    mete('V', c('ver'), 'una verdura');
    if (o.rng() < 0.6) mete('V', c('ver'));
    if ((T.k > 620 && slot === 'comida') || veg) mete('C', c('leg'));
    mete('G', c('gra').filter(f => f.id === 'aguacate' || f.k > 800 || /ajonjoli|pepita/.test(f.id)));
    if (T.k > 760 && !pon.some(x => x.f.c === 'pan')) mete('C', c('pan').filter(f => !f.t.includes('d') || /tortilla/.test(f.id)));
    if (T.k > 850) mete('F', c('fru'));
  }
  // si una sola fuente no alcanza (como 90 g de queso), se suma otra
  if (slot !== 'colacion') for (let i = 0; i < 2 && topeP(pon) < T.p * .8; i++) { const l = segundaP(slot, pon, P); if (!l.length) break; mete('P', l); }
  if (slot !== 'colacion' && topeK(pon) < T.k * 1.15) mete('C', c('cer', 'pan').filter(f => slot === 'desayuno' ? f.t.includes('d') : f.k < 300 && !f.t.includes('d') || /tortilla/.test(f.id)));
  if (o.solo && (!pon.length || (slot !== 'colacion' && !pon.some(x => x.rol === 'P' || x.rol === 'C')))) { // con poco en casa, arma con lo que haya
    const r = x => P.filter(f => ROLCAT[f.c] === x && f.id !== 'limon'); if (slot === 'colacion') mete('F', r('F')); if (!pon.length || slot !== 'colacion') { mete('P', r('P')); mete('C', r('C')); if (slot !== 'colacion') mete('V', r('V')); } if (!pon.length) mete('G', r('G').filter(f => f.k < 800));
  }
  if (!pon.length) return null;
  const items = ajusta(pon, T).map(x => ({ id: x.f.id, g: x.g, rol: x.rol }));
  if (o.usados) items.forEach(x => o.usados[x.id] = (o.usados[x.id] || 0) + 1);
  return completa(core, { slot, items, falta, prep: o.prep || '' });
}
// refuerza un plato que se quedó corto de proteína: suma otra fuente si hace falta y reparte de nuevo los gramos
function refuerza(core, m, T, rng = Math.random, pool = despensa(core)) {
  const l = m.items.map(x => ({ f: buscaId(core, x.id), rol: x.rol, g: x.g, ...(x.r ? { r: x.r } : {}) })).filter(x => x.f); if (!l.length || m.slot === 'colacion') return false;
  const b = l.reduce((s, x) => s + (fuenteP(x.f) ? x.f.p * x.g / 100 : 0), 0), p = l.reduce((s, x) => s + x.f.p * x.g / 100, 0); if (b >= T.p * .55 && p >= T.p * .88) return false;
  for (let i = 0; i < 2 && topeP(l) < T.p * .8; i++) { const c = segundaP(m.slot, l, pool), z = c.filter(f => (core.casa || []).includes(f.id)), q = z.length ? z : c; if (!q.length) break; q.sort((a, b) => rango(b)[1] * b.p - rango(a)[1] * a.p); l.push({ f: q[Math.floor(rng() * Math.min(3, Math.ceil(q.length / 2)))], rol: 'P' }); }
  l.sort((a, b) => (b.rol === 'P') - (a.rol === 'P')); m.items = ajusta(l, T).map(x => ({ id: x.f.id, g: x.g, rol: x.rol, ...(x.r ? { r: x.r } : {}) })); delete m.n; completa(core, m); return true;
}
function completa(core, m) {
  const fs = m.items.map(x => ({ ...x, f: buscaId(core, x.id) })).filter(x => x.f);
  m.tot = suma(fs.map(x => nutr(x.f, x.g)));
  m.costo = fs.reduce((s, x) => s + costo(core, x.f, x.g), 0);
  if (!m.n) { const d = m.rc && deReceta(core, m); if (d) m.n = nombreR(d); else { delete m.rc; m.n = nombre(fs, m.slot); } }
  return m;
}
function nombre(fs, slot) {
  const de = r => fs.filter(x => x.rol === r).map(x => x.f), y = l => l.map(f => corto(f).toLowerCase()).reduce((s, x, i, a) => !i ? x : s + (i < a.length - 1 ? ', ' : /^h?i(?!e)/.test(x) ? ' e ' : ' y ') + x, '');
  const P = de('P'), C = de('C'), V = de('V'), F = de('F'), c = C[0], p = P[0], M = s => s[0].toUpperCase() + s.slice(1);
  if (!p) return M(y([...C, ...V, ...F, ...de('G')].slice(0, 3)) || 'plato sencillo');
  if (slot === 'colacion') return M(y([...F.slice(0, 1), p]));
  if (c && c.f !== undefined && ['avena-en-hojuelas', 'amaranto-reventado'].includes(c.id)) return M(`${corto(c).toLowerCase()} con ${y([p, ...F.slice(0, 1)])}`);
  const con = V.length ? ' con ' + y(V) : '';
  if (c && c.id === 'tostada-horneada') return 'Tostadas de ' + y(P) + con;
  if (c && c.un === 'tortilla') return 'Tacos de ' + y(P) + con;
  if (c && c.id === 'bolillo') return 'Torta de ' + y(P) + con;
  if (c && c.c === 'pan' && c.id !== 'galletas-de-arroz') return `${corto(c)} con ${y([...P, ...V.slice(0, 1)])}`;
  if (c && /pasta/.test(c.id)) return `${corto(c)} con ${y([...P.slice(0, 2), ...V.slice(0, 1)])}`;
  if (c && c.c === 'cer' && /arroz|quinoa|cuscus|bulgur/.test(c.id)) return `${M(y(P.slice(0, 2)))} con ${y([c, ...V.slice(0, 1)])}`;
  const lado = [c, V[0]].filter(Boolean), mas = lado.length ? lado : [...P.slice(1), ...F, ...de('G')].slice(0, 2);
  return mas.length ? `${M(y(lado.length ? P.slice(0, 2) : [p]))} con ${y(mas)}` : corto(p);
}
function pasos(core, m, prep) {
  const dr = deReceta(core, m); if (dr) return pasosR(core, dr).map(x => x.t);
  const fs = m.items.map(x => ({ ...x, f: buscaId(core, x.id) })).filter(x => x.f), S = [];
  const l = (r, ...cs) => fs.filter(x => (!r || x.rol === r) && (!cs.length || cs.includes(x.f.c))), n = x => `${x.g} g de ${corto(x.f).toLowerCase()}`;
  const cer = fs.filter(x => (x.f.c === 'cer' && x.f.k < 300 && x.f.fa !== 1) || (x.f.c === 'leg' && x.f.fa < 1));
  if (cer.length) S.push('Ten listos y ya cocidos: ' + cer.map(n).join(', ') + '. Pésalos después de cocer.');
  const carne = l('', 'ave', 'res', 'mar').filter(x => !FRIO.test(x.f.id) && !LISTO.test(x.f.id)), t = x => x.f.c === 'ave' ? 74 : /molida|higado|salchicha|corazon|rinon/.test(x.f.id) ? 71 : 63;
  const modo = {
    plancha: 'en sartén o plancha bien caliente, 4 a 6 min por lado', horno: 'al horno a 200 °C, 18 a 25 min', aire: 'en la freidora de aire a 190 °C, 10 a 15 min, volteando a la mitad',
    guisado: 'en trozos con un poco de agua y sal, tapado a fuego medio 15 a 20 min', vapor: 'hervido o al vapor, 12 a 20 min según el grosor', frio: ''
  };
  // cortes duros y mariscos no se hacen como un filete
  const otro = x => /chambarete|costilla|falda|deshebrad|rabo|lengua|panza|pecho-de-res|guisar|patitas|patas-de|mollejas|corazon|cabrito/.test(x.f.id) && prep !== 'horno' ? 'a fuego bajo con agua y sal, tapado de 2 a 3 h (40 a 60 min en olla de presión), hasta que se deshaga' : /pulpo/.test(x.f.id) ? 'en agua hirviendo 45 a 60 min, hasta que un cuchillo entre fácil' : /ostion|camaron|calamar|jaiba|langosta|cangrejo|mejillon|almeja|callo-de/.test(x.f.id) ? 'en sartén caliente 3 a 5 min, hasta que quede firme y ya no se vea transparente' : '';
  for (const x of carne) S.push(prep === 'frio' ? `Usa ${n(x)} que ya tengas cocido y desmenúzalo.` : otro(x) ? `Cocina ${corto(x.f).toLowerCase()} ${otro(x)}. Sirve ${x.g} g ya cocidos.` : `Cocina ${corto(x.f).toLowerCase()} ${modo[prep] || modo.plancha}, hasta que el centro llegue a ${t(x)} °C. Sirve ${x.g} g ya cocidos.`);
  const cal = l('', 'ave', 'res', 'mar').filter(x => LISTO.test(x.f.id)); if (cal.length) S.push('Calienta ' + cal.map(n).join(' y ') + ' hasta que el centro llegue a 74 °C y salga humeando.');
  for (const x of l('', 'soy')) S.push(/polvo/.test(x.f.id) ? `Mezcla ${n(x)} en un vaso con 250 ml de agua fría.` : /natto/.test(x.f.id) ? `Ten a la mano ${n(x)}.` : /tofu|tempeh|seitan|soya/.test(x.f.id) ? `Dora ${n(x)} en cubos 6 a 8 min con sal.` : `Calienta ${n(x)} en sartén 4 a 6 min, volteando a la mitad.`);
  for (const x of l('', 'hue')) { const uno = x.f.u && Math.round(x.g / x.f.u) === 1; S.push(prep === 'vapor' || prep === 'frio' ? `Hierve ${piezas(x.f, x.g)} (${x.g} g) 10 min y ${uno ? 'pélalo' : 'pélalos'}.` : `Cocina ${piezas(x.f, x.g)} (${x.g} g) a fuego medio hasta que ${uno ? 'cuaje' : 'cuajen'} por completo.`); }
  const v = l('', 'ver'), cruda = v.filter(x => prep === 'frio' || CRUDAS.includes(x.f.id) || /^lechuga|hojas-(verdes|de-betabel)|berros|endivia|radicchio|diente-de-leon|en-vinagre|palmito|castana-de-agua|chucrut|kimchi|colinabo/.test(x.f.id)), coc = v.filter(x => !cruda.includes(x));
  if (cruda.length) S.push('Lava, desinfecta y pica ' + cruda.map(n).join(' y ') + '.');
  if (coc.length) S.push((s => coc.every(x => /mixtas/.test(x.f.id)) ? s[0].toUpperCase() + s.slice(1) : 'Lava, pica y ' + s)((prep === 'horno' ? 'hornea 15 a 20 min ' : prep === 'aire' ? 'pon 8 a 10 min en la freidora ' : prep === 'vapor' ? 'cuece al vapor 5 a 8 min ' : 'saltea 3 a 5 min ') + coc.map(n).join(' y ') + '.'));
  const sab = m.slot === 'colacion' || !(v.length || carne.length) ? [] : (core.casa || []).map(i => buscaId(core, i)).filter(f => f && f.c === 'ver' && f.t.includes('y') && !/pepinillo/.test(f.id) && permitido(core, f)).slice(0, 4); if (sab.length) S.push('Dale sabor con lo que ya tienes: ' + sab.map(f => corto(f).toLowerCase()).join(', ') + '. Casi no suma calorías.');
  const pz = p => p.map(x => `${piezas(x.f, x.g)} (${x.g} g)`).join(' y ') + '.', p = l('', 'pan').filter(x => !/galletas/.test(x.f.id)), gl = l('', 'pan').filter(x => /galletas/.test(x.f.id)); if (p.length) S.push('Calienta ' + pz(p)); if (gl.length) S.push('Acompaña con ' + pz(gl));
  const r = fs.filter(x => ['lac', 'gra', 'fru', 'beb'].includes(x.f.c) || (x.f.c === 'cer' && x.f.k > 300) || FRIO.test(x.f.id));
  if (r.length) S.push('Agrega ' + r.map(n).join(', ') + ' y sirve.');
  if (!S.length && fs.length) S.push('Sirve ' + fs.map(n).join(', ') + '.');
  return S;
}
const CRUDAS = ['jitomate-cherry', 'lechuga', 'pepino', 'jicama', 'rabano', 'arugula', 'germen-de-alfalfa', 'apio', 'jitomate', 'col-morada'];
// cambió el objetivo: vuelve a medir cada plato por venir, con todo y proteína, y cambia solo el que ya no da
function realinea(core, days, hoy, hecha, rng = Math.random) {
  const q = { n: 0, nuevos: 0 }; if (!core.plan) return q; const rep = REPARTO[core.perfil.comidas] || REPARTO[4], fu = core.plan.fuente || 'mixto', pool = despensa(core, fu === 'casa' ? core.casa : undefined);
  for (const d of core.plan.dias) {
    if (d.f < hoy) continue; const T = meta(core, d.f, days[d.f]); d.k = T.k;
    d.comidas.forEach((m, i) => {
      if (hecha(m, d.f)) return; const t = parte(T, (rep.find(x => x[0] === m.slot) || [0, .25])[1]), antes = JSON.stringify(m.items), mal = z => Math.max(0, Math.abs(z.tot.k / t.k - 1) - .08) * 3 + (z.slot === 'colacion' ? 0 : Math.max(0, .93 - z.tot.p / t.p) * 5), l = m.items.map(x => ({ f: buscaId(core, x.id), rol: x.rol, ...(x.r ? { r: x.r } : {}) })); if (!l.length || l.some(x => !x.f)) return;
      m.items = ajusta(l, t).map(x => ({ id: x.f.id, g: x.g, rol: x.rol, ...(x.r ? { r: x.r } : {}) })); completa(core, m); let u = mal(m), z = m;
      if (u > .3 && !m.pasos) for (let v = 0; v < 6 && u > .1; v++) { const us = {}; core.plan.dias.forEach(y => y.comidas.forEach(c => { if (c.rc) us['r:' + c.rc] = 1; })); const c = armar(core, m.slot, t, { mixto: fu === 'mixto', pool, rng, lam: 0, usados: us, repite: .5, casa: fu === 'libre' ? [] : core.casa, peso: 2.5, solo: fu === 'casa' }); if (c && c.items.length && mal(c) < u - .05) { u = mal(c); z = c; } }
      if (z !== m) { d.comidas[i] = z; q.nuevos++; q.n++; } else { if (u > .3) refuerza(core, m, t, rng, pool); if (JSON.stringify(m.items) !== antes) q.n++; }
    });
  }
  return q;
}
const REPARTO = {
  3: [['desayuno', .3], ['comida', .4], ['cena', .3]],
  4: [['desayuno', .25], ['comida', .35], ['colacion', .13], ['cena', .27]],
  5: [['desayuno', .22], ['colacion', .11], ['comida', .32], ['colacion', .11], ['cena', .24]]
};
const parte = (T, x) => ({ k: T.k * x, p: T.p * x, h: T.h * x, f: T.f * x });
function planSemana(core, ini, o) {
  let mejor = null; const rep = REPARTO[core.perfil.comidas] || REPARTO[4];
  const barato = (core.perfil.metas || []).includes('ahorrar'); for (const lam of barato ? [.3, .6, 1.2, 2.5] : [0, .04, .08, .15, .3, .6, 1.2, 2.5]) {
    const enCasa = o.fuente === 'casa', rng = azar(o.seed + Math.round(lam * 1000)), usados = {}, pool = despensa(core, enCasa ? core.casa : undefined);
    const dias = [], vistos = {}; let total = 0; const pocos = enCasa || o.fuente === 'mixto';
    for (let i = 0; i < 7; i++) {
      const f = mas(ini, i), T = meta(core, f, null);
      const comidas = rep.map(([s, x]) => { // con pocos ingredientes prueba varias combinaciones y se queda con la menos repetida
        let m = null, u = null, nota = 1e9;
        for (let j = 0; j < (pocos ? 8 : 3); j++) { const us = { ...usados }, z = armar(core, s, parte(T, x), { mixto: o.fuente === 'mixto' || (!!o.repetir && !enCasa), pool, rng, lam, usados: us, repite: pocos ? 0.6 : o.repetir ? 0.85 : 0.35, casa: o.fuente === 'libre' ? [] : core.casa, peso: pocos ? 1.5 : 2.5, solo: enCasa }); if (!z) break; const c = (vistos[z.n] || 0) * 3 + (vistos[z.items.map(y => y.id).sort().join()] || 0) * 3 + Math.abs(z.tot.k / (T.k * x) - 1) * 2 + (s === 'colacion' ? 0 : Math.max(0, .95 - z.tot.p / (T.p * x)) * 5) + z.falta.length * .5; if (c < nota) { m = z; u = us; nota = c; } if (c < (pocos ? .1 : .25)) break; }
        if (m) { Object.assign(usados, u); vistos[m.n] = (vistos[m.n] || 0) + 1; const k = m.items.map(y => y.id).sort().join(); vistos[k] = (vistos[k] || 0) + 1; } return m;
      }).filter(Boolean);
      dias.push({ f, comidas });
    }
    total = compras(core, { dias, personas: o.personas }).reduce((s, x) => s + (x.casa ? 0 : x.$), 0);
    if (!mejor || total < mejor.costo) mejor = { dias, costo: total, ini, personas: o.personas, seed: o.seed };
    if (!o.tope || total <= o.tope) { mejor = { dias, costo: total, ini, personas: o.personas, seed: o.seed }; break; }
  }
  mejor.ok = !o.tope || mejor.costo <= o.tope;
  return mejor;
}
function compras(core, plan) {
  const s = {};
  plan.dias.forEach(d => d.comidas.forEach(m => m.items.forEach(x => s[x.id] = (s[x.id] || 0) + x.g)));
  return Object.entries(s).map(([id, g]) => { const f = buscaId(core, id); if (!f) return null; const q = Math.ceil(g * f.fa * plan.personas / 10) * 10; return { f, g: q, $: q / 1000 * precio(core, f), casa: (core.casa || []).includes(id) }; })
    .filter(Boolean).sort((a, b) => Object.keys(CATS).indexOf(a.f.c) - Object.keys(CATS).indexOf(b.f.c) || a.f.n.localeCompare(b.f.n));
}

/* ---------- estancamiento ---------- */
function tendencia(core, hoy) {
  const l = core.pesos.filter(x => x.a !== 0 && entre(x.d, hoy) <= 28 && entre(x.d, hoy) >= 0), n = l.length;
  if (n < 4 || entre(l[0].d, l[n - 1].d) < 14) return { listo: false, n, dias: n ? entre(l[0].d, l[n - 1].d) : 0 };
  const xs = l.map(x => entre(l[0].d, x.d)), mx = xs.reduce((a, b) => a + b) / n, my = l.reduce((a, b) => a + b.k, 0) / n;
  const b = l.reduce((s, x, i) => s + (xs[i] - mx) * (x.k - my), 0) / xs.reduce((s, x) => s + (x - mx) ** 2, 0);
  const sem = b * 7, kg = my, { r } = rumbo(core, hoy), ult = (core.adjLog || []).slice(-1)[0], espera = ult ? 14 - entre(ult.d, hoy) : 0;
  const res = { listo: true, sem, r, desde: l[0].d, a: my - b * mx, b, espera: Math.max(0, espera), delta: 0 };
  const adj = core.adj || 0, pct = sem / kg * 100, bus = r === 'grasa' || r === 'musculo' ? ritmoDe(core, hoy, kg, r).real / kg * 100 : 0;
  if (r === 'musculo') { if (pct < Math.max(.06, bus * .35)) res.delta = 120, res.msg = 'Tu peso casi no ha subido en estas semanas. Un poco más de comida puede destrabarlo.'; else if (pct > Math.max(.6, bus * 1.5)) res.delta = -100, res.msg = 'Estás subiendo rápido. Bajar un poco ayuda a que la mayor parte sea músculo.'; else res.msg = 'Vas subiendo a buen ritmo. No hace falta mover nada.'; }
  else if (r === 'grasa') { if (pct > -Math.max(.1, bus * .35)) res.delta = -100, res.msg = 'Tu peso lleva semanas estable. Un ajuste pequeño suele bastar.'; else if (pct < -1) res.delta = 150, res.msg = 'Estás bajando muy rápido. Comer un poco más protege tu músculo y tu energía.'; else res.msg = 'Vas bajando a buen ritmo. No hace falta mover nada.'; }
  else { if (pct > 0.35) res.delta = -80, res.msg = 'Tu peso va subiendo un poco.'; else if (pct < -0.35) res.delta = 100, res.msg = 'Tu peso va bajando un poco.'; else res.msg = 'Tu peso está estable, justo lo que buscas.'; }
  if (Math.abs(adj + res.delta) > 400) { res.delta = 0; res.tope = true; res.msg = 'Ya hicimos varios ajustes seguidos. Vale la pena revisarlo con un nutriólogo antes de mover más.'; }
  return res;
}

/* ---------- juego ---------- */
const activo = d => !!d && ((d.e || []).length > 0 || !!d.real);
function racha(days, hoy) {
  let n = 0, f = activo(days[hoy]) ? hoy : mas(hoy, -1);
  while (activo(days[f])) { n++; f = mas(f, -1); }
  let max = 0, r = 0, ant = null;
  for (const k of Object.keys(days).filter(k => activo(days[k])).sort()) { r = ant && entre(ant, k) === 1 ? r + 1 : 1; max = Math.max(max, r); ant = k; }
  return { n, max, hoy: activo(days[hoy]) };
}
// la racha es un bonsái: se riega al registrar y crece con los días
const ETAPAS = [[0, 'Semilla'], [1, 'Brote'], [3, 'Primeras hojas'], [7, 'Retoño'], [14, 'Arbolito'], [30, 'Bonsái'], [60, 'Frondoso'], [100, 'En flor'], [200, 'Con frutos'], [365, 'De oro'], [500, 'Eterno']];
const etapa = n => ETAPAS.reduce((a, [m], i) => n >= m ? i : a, 0);
const gCat = (core, d, ...cs) => (d && d.e || []).reduce((s, e) => { const f = e.id && buscaId(core, e.id), c = f ? f.c : e.c; return s + (cs.includes(c) ? e.g : 0); }, 0);
const totDia = d => suma((d && d.e) || []);
const MISIONES = [
  { id: 'reg', n: 'Registra algo 5 días', m: 5, v: (c, w) => w.filter(x => (x.d.e || []).length).length },
  { id: 'ver', n: 'Come 1.5 kg de verdura y fruta en la semana', m: 1500, u: 'g', v: (c, w) => w.reduce((s, x) => s + gCat(c, x.d, 'ver', 'fru'), 0) },
  { id: 'pro', n: 'Llega a tu proteína 4 días', m: 4, v: (c, w) => w.filter(x => totDia(x.d).p >= meta(c, x.f, x.d).p * .9).length },
  { id: 'agu', n: c => `Toma ${vasosMeta(c)} vasos de agua 4 días`, m: 4, v: (c, w) => w.filter(x => (x.d.agua || 0) >= vasosMeta(c)).length },
  { id: 'leg', n: 'Come leguminosas 3 días', m: 3, v: (c, w) => w.filter(x => gCat(c, x.d, 'leg') >= 60).length },
  { id: 'var', n: 'Prueba 20 alimentos distintos', m: 20, v: (c, w) => new Set(w.flatMap(x => (x.d.e || []).map(e => e.id).filter(Boolean))).size },
  { id: 'pla', n: 'Registra 4 platos armados con Numi', m: 4, v: (c, w) => w.reduce((s, x) => s + new Set((x.d.e || []).filter(e => e.pl).map(e => e.pl)).size, 0) }
];
function misiones(core, days, hoy) {
  const l = lunesDe(hoy), rng = azar(entre('2024-01-01', l)), p = MISIONES.slice(), out = [];
  while (out.length < 3) out.push(p.splice(Math.floor(rng() * p.length), 1)[0]);
  const w = Array.from({ length: 7 }, (_, i) => mas(l, i)).filter(f => f <= hoy).map(f => ({ f, d: days[f] || {} }));
  return out.map(m => { const v = m.v(core, w); return { id: m.id, n: typeof m.n === 'function' ? m.n(core) : m.n, m: m.m, u: m.u || '', v, ok: v >= m.m }; });
}
function juego(core, days, hoy) {
  const r = racha(days, hoy); let xp = 0, reg = 0, reales = 0, ses = 0, ver = 0, da = 0; const vm = vasosMeta(core); const dif = new Set();
  for (const f in days) {
    const d = days[f], n = (d.e || []).length; reg += n; xp += Math.min(n, 5) * 10 + ((d.agua || 0) >= 8 ? 15 : 0) + (d.hecho ? 20 : 0);
    if (d.real) reales++; if ((d.agua || 0) >= vm) da++; if (d.hecho) ses++; ver += gCat(core, d, 'ver', 'fru'); (d.e || []).forEach(e => e.id && dif.add(e.id));
  }
  const sem = {}; for (const f in days) sem[lunesDe(f)] = 1;
  let mis = 0; for (const s in sem) mis += misiones(core, days, mas(s, 6) < hoy ? mas(s, 6) : hoy).filter(x => x.ok).length;
  xp += mis * 40 + core.pesos.length * 10 + (core.publicadas || 0) * 25 + (core.retosOk || []).length * 100;
  const niv = Math.floor(Math.sqrt(xp / 60)) + 1, base = 60 * (niv - 1) ** 2, sig = 60 * niv ** 2;
  const I = [['Primer bocado', 'Registra tu primer alimento', reg >= 1], ['Tres al hilo', 'Racha de 3 días', r.max >= 3], ['Semana completa', 'Racha de 7 días', r.max >= 7], ['Mes completo', 'Racha de 30 días', r.max >= 30], ['Cien días', 'Racha de 100 días', r.max >= 100], ['Una vuelta al sol', 'Racha de 365 días', r.max >= 365], ['La definitiva', 'Racha de 500 días', r.max >= 500],
    ['Paladar curioso', '40 alimentos distintos', dif.size >= 40], ['Mercado entero', '100 alimentos distintos', dif.size >= 100], ['Huerto', '10 kg de verdura y fruta', ver >= 10000], ['Constancia', '20 entrenamientos', ses >= 20], ['Día libre', 'Tómate un día libre', reales >= 1], ['Misionero', '10 misiones cumplidas', mis >= 10]];
  return { racha: r, xp, niv, base, sig, insignias: I.map(([n, d, ok]) => ({ n, d, ok })), misiones: misiones(core, days, hoy), etapa: etapa(r.n), dif: dif.size, cu: { reg, ses, ver, agua: da, dif: dif.size, max: r.max, niv, desc: Object.keys(core.vistos || {}).length } };
}
/* ---------- estadísticas ---------- */
const diaLibre = d => !!d && !!d.real && d.real !== 'Día rescatado';
const prom = l => l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0;
const deLista = (d) => ((d && d.e) || []).filter(e => !e.est);
const fibraDia = (core, d) => deLista(d).reduce((s, e) => { const f = e.id && buscaId(core, e.id); return s + (f ? (f.fi || 0) * e.g / 100 : 0); }, 0);
const PROCESADA = /jamon|salchicha|tocino|chorizo|chicharron|hot-dog/;
// junta cada alimento: gramos, días en que apareció y en qué comida
function cuenta(core, days, fs) {
  const M = new Map();
  for (const f of fs) for (const e of deLista(days[f])) {
    const k = e.id || 'n:' + e.n, b = e.id && buscaId(core, e.id); let x = M.get(k);
    if (!x) M.set(k, x = { k, id: e.id || '', n: b ? b.n : e.n, c: b ? b.c : e.c || 'mex', g: 0, p: 0, kc: 0, fi: 0, ds: new Set(), sl: {} });
    x.g += +e.g || 0; x.p += e.p || 0; x.kc += e.k || 0; x.fi += b ? (b.fi || 0) * e.g / 100 : 0; x.ds.add(f); x.sl[e.s] = (x.sl[e.s] || 0) + 1;
  }
  return [...M.values()].map(({ ds, ...x }) => ({ ...x, dias: ds.size }));
}
const cuentaPlato = x => !['ext', 'beb'].includes(x.c) && !/^aceite|^mantequilla|^mayonesa|^manteca|^margarina|polvo$|^harina|^fecula/.test(x.id);
// todo lo registrado desde el primer día
function vida(core, days, hoy) {
  const fs = Object.keys(days).filter(f => f <= hoy && (((days[f].e || []).length) || days[f].agua)).sort(), l = cuenta(core, days, fs);
  const comida = fs.reduce((s, f) => s + (days[f].e || []).reduce((a, e) => { const b = e.id && buscaId(core, e.id); return a + ((b ? b.c : e.c) === 'beb' ? 0 : +e.g || 0); }, 0), 0);
  return { fs, desde: fs[0] || '', dias: fs.filter(f => (days[f].e || []).length).length, g: comida, agua: fs.reduce((s, f) => s + (days[f].agua || 0), 0) / 4, vf: fs.reduce((s, f) => s + gCat(core, days[f], 'ver', 'fru'), 0), lista: l.sort((a, b) => b.g - a.g) };
}
function estadisticas(core, days, hoy, n) {
  const V = vida(core, days, hoy), prim = V.desde || hoy, ini = n ? mas(hoy, 1 - n) : prim, d0 = ini > prim ? ini : prim, fs = [];
  for (let f = d0; f <= hoy; f = mas(f, 1)) fs.push(f);
  const mide = l => { // promedios de días ya terminados, con comida anotada y sin contar días libres
    const c = l.filter(f => f < hoy && deLista(days[f]).length && !diaLibre(days[f])), a = l.filter(f => f < hoy && days[f] && (days[f].agua || (days[f].e || []).length));
    return { n: c.length, na: a.length, k: prom(c.map(f => totDia(days[f]).k)), mk: prom(c.map(f => meta(core, f, days[f]).k)), pro: prom(c.map(f => totDia(days[f]).p)), mp: prom(c.map(f => meta(core, f, days[f]).p)), vf: prom(c.map(f => gCat(core, days[f], 'ver', 'fru'))), fib: prom(c.map(f => fibraDia(core, days[f]))), agua: prom(a.map(f => (days[f].agua || 0) * 250)) };
  };
  const m = mide(fs), an = n ? mide(Array.from({ length: n }, (_, i) => mas(ini, -1 - i))) : { n: 0, na: 0 };
  const H = [['vf', 400, 'g'], ['fib', 25, 'g'], ['pro', Math.round(m.mp) || meta(core, hoy, {}).p, 'g'], ['agua', vasosMeta(core) * 250, 'ml']].map(([id, ref, u]) => {
    const ok = (id === 'agua' ? m.na : m.n) >= 3, v = m[id], q = v / ref; return { id, ref, u, v, q, ok, est: q >= .95 ? 2 : q >= .7 ? 1 : 0, cam: (id === 'agua' ? an.na : an.n) >= 3 ? v - an[id] : null };
  });
  const todo = cuenta(core, days, fs), rank = todo.filter(cuentaPlato).sort((a, b) => b.dias - a.dias || b.kc - a.kc), slots = {}, plena = x => x.kc / x.dias >= 50, i0 = rank.findIndex(plena);
  if (i0 > 0) rank.unshift(...rank.splice(i0, 1)); // un acompañamiento ligero no gana como favorita
  for (const s in SLOTS) { const t = rank.filter(x => x.sl[s] && plena(x)).sort((a, b) => b.sl[s] - a.sl[s])[0]; if (t && t.sl[s] >= 2) slots[s] = t; }
  const conC = fs.filter(f => deLista(days[f]).length).length, ag = fs.filter(f => days[f] && days[f].agua).map(f => ({ f, v: days[f].agua }));
  const dow = Array.from({ length: 7 }, (_, d) => ag.filter(x => aFecha(x.f).getDay() === d).map(x => x.v)), md = ag.length >= 14 ? dow.map((l, d) => [d, l.length > 1 ? prom(l) : 0]).sort((a, b) => b[1] - a[1])[0] : null;
  // cada columna es un día; en periodos largos, el promedio de una semana
  const largo = fs.length > 45, g0 = mas(hoy, -6) < d0 ? mas(hoy, -6) : d0, cols = [];
  if (!largo) for (let f = g0; f <= hoy; f = mas(f, 1)) { const d = days[f] || {}; cols.push({ f, k: totDia(d).k, a: d.agua || 0, l: diaLibre(d) }); }
  else for (let f = lunesDe(d0); f <= hoy; f = mas(f, 7)) { const w = Array.from({ length: 7 }, (_, i) => mas(f, i)).filter(x => x <= hoy), c = w.filter(x => deLista(days[x]).length && !diaLibre(days[x])), a = w.filter(x => days[x] && days[x].agua); cols.push({ f, sem: 1, k: prom(c.map(x => totDia(days[x]).k)), a: prom(a.map(x => days[x].agua)), l: false }); }
  return { V, ini: d0, fs, m, H, hechos: H.filter(h => h.ok), rank, slots, conC, cols, largo, libres: fs.filter(f => diaLibre(days[f])).length,
    agua: { l: ag, top: ag.slice().sort((a, b) => b.v - a.v || (a.f < b.f ? 1 : -1)).slice(0, 3), meta: ag.filter(x => x.v >= vasosMeta(core)).length, dow: md && md[1] ? md : null },
    peso: core.pesos.filter(x => x.a !== 0 && x.d <= hoy && (!n || x.d >= ini)), comido: core.pesos.filter(x => x.a === 0 && x.d <= hoy && (!n || x.d >= ini)) };
}
// alimentos de casa que tapan un hueco, con gramos exactos
function tapaHueco(core, id, falta) {
  const base = { vf: ['jitomate', 'manzana', 'zanahoria', 'platano', 'pepino', 'papaya'], fib: ['frijol-negro-cocido', 'avena-en-hojuelas', 'pera', 'lenteja-cocida', 'brocoli-cocido'], pro: ['huevo-entero', 'pechuga-de-pollo-cocida', 'atun-en-agua-drenado', 'frijol-negro-cocido', 'lenteja-cocida'] }[id]; if (!base) return [];
  const den = f => id === 'vf' ? 100 : id === 'fib' ? f.fi : f.p, sirve = f => f && permitido(core, f) && !/[xy]/.test(f.t) && cuentaPlato(f) && (id === 'vf' ? ['ver', 'fru'].includes(f.c) : id === 'fib' ? ['leg', 'cer', 'ver', 'fru', 'pan'].includes(f.c) && f.fi >= 2 : ['ave', 'res', 'mar', 'hue', 'lac', 'leg', 'soy'].includes(f.c) && f.p >= 8);
  const casa = core.casa.map(i => buscaId(core, i)).filter(sirve).sort((a, b) => den(b) - den(a)), l = casa.length ? casa : base.map(i => buscaId(core, i)).filter(sirve), out = []; let q = falta;
  for (const f of l) { if (q <= falta * .08 || out.length >= 3) break; let g = Math.min(q / den(f) * 100, id === 'pro' ? 150 : 180); g = f.u ? Math.max(1, Math.round(g / f.u)) * f.u : Math.max(30, Math.round(g / 10) * 10); out.push({ id: f.id, g }); q -= g * den(f) / 100; }
  return { l: out, casa: !!casa.length };
}
// datos inventados para enseñar cómo se ve la sección; nunca se guardan
function ejemplo(core, hoy) {
  const r = azar(77), days = {}, pesos = [], k0 = pesoHoy(core), ru = rumbo(core, hoy).r, dir = ru === 'grasa' ? 2.2 : ru === 'musculo' ? -1.7 : .3, M = 52;
  const D = [[['huevo-entero', 150], ['tortilla-de-maiz', 75], ['frijol-negro-cocido', 90], ['jitomate', 60]], [['avena-en-hojuelas', 60], ['platano', 100], ['nuez', 15]], [['huevo-entero', 100], ['nopal-cocido', 100], ['tortilla-de-maiz', 50]]];
  const C = [[['pechuga-de-pollo-cocida', 170], ['arroz-blanco-cocido', 220], ['brocoli-cocido', 110], ['aguacate', 50]], [['bistec-de-res-cocido', 150], ['papa-cocida', 220], ['calabacita-cocida', 120]], [['tilapia-cocida', 180], ['arroz-blanco-cocido', 200], ['lechuga', 60], ['jitomate', 80]], [['pechuga-de-pollo-cocida', 160], ['pasta-cocida', 230], ['espinaca', 50]]];
  const N = [[['atun-en-agua-drenado', 100], ['tostada-horneada', 48], ['jitomate', 80], ['aguacate', 40]], [['queso-panela', 70], ['tortilla-de-maiz', 100], ['nopal-cocido', 90]], [['huevo-entero', 100], ['pan-integral', 60], ['espinaca', 40]]];
  const K = [[['platano', 100], ['crema-de-cacahuate', 16]], [['manzana', 150]], [['papaya', 180]], [['yogur-griego-natural', 170], ['fresa', 100]]];
  for (let i = M; i >= 0; i--) {
    const f = mas(hoy, -i), e = [], d = days[f] = { e }; if (r() < .07 && i) { delete days[f]; continue; } if (i === 9 || i === 24) d.real = 'Fiesta o reunión';
    for (const [s, l] of [['desayuno', D], ['comida', C], ['cena', N], ['colacion', K]]) { if (s === 'cena' && !i) continue; if (s === 'colacion' && r() < .2) continue; for (const [id, g] of l[Math.floor(r() ** 1.5 * l.length)]) { const x = buscaId(core, id); if (x && permitido(core, x)) e.push({ i: f + e.length, s, id, n: x.n, g: x.u ? g : Math.round(g * (.9 + r() * .3) / 5) * 5 }); } if (s === 'comida' || s === 'cena') e.push({ i: f + s, s, id: 'aceite-de-canola', n: 'Aceite de canola', g: 14 }); }
    // ajusta los carbohidratos para que el día quede cerca de la meta
    const kc = l => l.reduce((a, y) => a + buscaId(core, y.id).k * y.g / 100, 0), es = y => ['cer', 'pan', 'leg'].includes(buscaId(core, y.id).c), T = meta(core, f, d).k * (.9 + r() * .13) * (i ? 1 : .6), z = Math.max(1, Math.min(2.6, (T - kc(e.filter(y => !es(y)))) / Math.max(1, kc(e.filter(es)))));
    e.forEach(y => { const x = buscaId(core, y.id); if (es(y)) y.g = x.u ? Math.round(y.g * z / x.u) * x.u : Math.round(y.g * z / 10) * 10; Object.assign(y, nutr(x, y.g)); });
    d.agua = Math.max(2, Math.min(14, Math.round((5.4 + (M - i) * .035 + (r() - .5) * 5 + (aFecha(f).getDay() === 2 ? 1.6 : 0)) * vasosMeta(core) / 8)));
    if (i % 4 === 0) pesos.push({ d: f, k: Math.round((k0 + dir * i / M + (r() - .5) * .8 * (i ? 1 : 0)) * 10) / 10 });
  }
  return { core: { ...core, pesos, adj: 0, adjLog: [] }, days };
}
if (typeof module !== 'undefined') module.exports = { RECETAS, COCINAS, deReceta, pasosR, casi, refuerza, realinea, gramosP, fuenteP, REPARTO, ponRitmo, seMueve, ACTIV, ENTRENOS, ritmoDe, simula, revisaTiempo, migraF, fuerza, pesoSano, sugiere, revisaMeta, plazo, llego, pesoProm, recalcula, nutr, gastoFormula, diaLibre, prom, totDia, gCat, edadHoy, pesoHoy, pesoMeta, cuentaPlato, rango, vasosMeta, vida, estadisticas, tapaHueco, ejemplo, cuentaPlato, iso, mas, entre, lunesDe, azar, meta, rumbo, armar, despensa, planSemana, compras, tendencia, juego, racha, pasos, piezas, permitido, buscaId, completa, parte, REPARTO, sesionesDe, kcSes, corto, misiones, aFecha, alergia, sustituye, contiene, ALERGENOS, alergiaNombre, recetario, haz };
