// Numi en el navegador: guía para instalarla, respaldo e IA abierta. Los datos se quedan en este teléfono.
(() => {
  const LS = 'numi-v1', CL = 'numi-google', G = 'https://generativelanguage.googleapis.com/v1beta/', SERV = window.NUMI_SERV || 'https://numibeta.zaidavid118.workers.dev/'; // servidor de IA de Numi, vacío mientras no exista
  const GEMMA = ['gemma-4-26b-a4b-it', 'gemma-4-31b-it'];
  const SISTEMA = 'Eres Numi, asistente de nutrición de una app. Respondes en español de México y solo sobre comida, cocina, nutrición, agua y hábitos. Conoces cocinas de todo el mundo y propones comida variada, no solo mexicana; si preguntan otra cosa, dilo con amabilidad en una frase. No diagnosticas ni ajustas medicamentos. Si la persona habla de atracones, vómito provocado, restricción fuerte o de hacerse daño, deja los números y anímala con calidez a buscar a alguien de confianza y a un profesional de la salud.';
  const lee = k => { try { return localStorage.getItem(k) || ''; } catch { return ''; } }, pon = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch { } };
  const fallo = (code, espera) => Object.assign(new Error(code), { code, espera });
  const espera = ms => { const c = new AbortController(); return { c, t: setTimeout(() => c.abort(), ms) }; };

  /* ---------- IA ---------- */
  // límite diario por teléfono, para que la cuota gratis alcance para todos: f = fotos, m = mensajes y recetas
  const TOPE = { f: 10, m: 25 }, usoHoy = () => { const d = new Date().toLocaleDateString('en-CA'); let u; try { u = JSON.parse(lee('numi-uso')); } catch { } return u && u.d === d ? u : { d, f: 0, m: 0 }; };
  const quedaS = k => Math.max(0, TOPE[k] - (usoHoy()[k] || 0)), cuenta = k => { const u = usoHoy(); u[k] = (u[k] || 0) + 1; pon('numi-uso', JSON.stringify(u)); };
  const descansa = {}, b64 = b => new Promise((r, x) => { const f = new FileReader(); f.onload = () => r(String(f.result).split(',')[1]); f.onerror = x; f.readAsDataURL(b); });
  const codigo = (n, t) => n === 401 || n === 403 || (n === 400 && /API_KEY_INVALID|API key/.test(t)) ? 'clave' : n === 429 ? 'rate_limited' : 'unavailable';
  const tarda = (r, t) => +(r && r.headers.get('retry-after')) || +((/"retryDelay"\s*:\s*"(\d+)/.exec(t) || [])[1]) || 0;
  const cuerpoG = (M, sis, img) => ({ systemInstruction: { parts: [{ text: sis }] }, contents: M.map((x, i) => ({ role: x.role === 'assistant' ? 'model' : 'user', parts: [...(img && i === M.length - 1 ? [{ inlineData: { mimeType: img.tipo, data: img.datos } }] : []), { text: x.content }] })), generationConfig: { temperature: .3, maxOutputTokens: 2500, thinkingConfig: { thinkingLevel: 'minimal' } } });
  const cuerpoS = (M, img, json) => ({ mensajes: M, ...(img ? { foto: `data:${img.tipo};base64,${img.datos}` } : {}), ...(json ? { json: 1 } : {}) });
  async function pega(m, M, sis, img, o, json) {
    const g = m.startsWith('gemma'), { c, t } = espera(g ? 40000 : 60000), corta = () => c.abort(); let s = ''; if (o.signal) o.signal.addEventListener('abort', corta);
    try {
      const r = await fetch(g ? `${G}models/${m}:streamGenerateContent?alt=sse` : SERV, { method: 'POST', signal: c.signal, headers: { 'Content-Type': 'application/json', ...(g ? { 'x-goog-api-key': lee(CL) } : {}) }, body: JSON.stringify(g ? cuerpoG(M, sis, img) : cuerpoS(M, img, json)) });
      if (!r.ok) { const x = await r.text(); throw fallo(g ? codigo(r.status, x) : r.status === 429 ? 'rate_limited' : 'unavailable', g ? tarda(r, x) : +(/"espera":(\d+)/.exec(x) || [])[1] || 60); }
      const L = r.body.getReader(), D = new TextDecoder(); let b = '';
      const linea = l => { if (!l.startsWith('data:')) return; let x; try { x = JSON.parse(l.slice(5)); } catch { return; } if (x.error) throw fallo(codigo(+x.error.code, l), tarda(null, l)); const c0 = (g ? x.candidates : x.choices) || [], q = c0[0] || {}; s += g ? (((q.content || {}).parts) || []).filter(y => !y.thought).map(y => y.text || '').join('') : ((q.delta || {}).content || (typeof x.response === 'string' ? x.response : '')); };
      for (;;) { const { done, value } = await L.read(); b += done ? D.decode() : D.decode(value, { stream: true }); const p = b.split(/\r?\n/); b = done ? '' : p.pop(); const n = s.length; p.forEach(linea); if (o.onText && s.length > n) o.onText({ text: s }); if (done) break; }
    } catch (e) {
      if (o.signal && o.signal.aborted) throw new DOMException('cancelado', 'AbortError'); if (e.code && typeof e.code === 'string') throw e;
      if (!s || !o.onText) throw fallo(e.name === 'AbortError' ? 'unavailable' : 'red'); // si se cortó a media respuesta, se entrega lo que llegó
    } finally { clearTimeout(t); if (o.signal) o.signal.removeEventListener('abort', corta); }
    if (!s.trim()) throw fallo('unavailable'); return s;
  }
  async function pide(M, o = {}, json) {
    const i = o.images && o.images[0], img = i ? { tipo: i.type || 'image/jpeg', datos: await b64(i) } : null, sis = SISTEMA + (json ? ' Responde únicamente con un objeto JSON válido, sin texto antes ni después.' : ''), L = [...(lee(CL) ? GEMMA : []), ...(SERV ? ['numi'] : [])]; if (!L.length) throw fallo('sin_ia');
    for (let v = 0; ; v++) {
      let pronto = Infinity, ult = null;
      for (const m of L) {
        const ya = Date.now(); if (descansa[m] > ya) { pronto = Math.min(pronto, descansa[m] - ya); continue; }
        const k = img ? 'f' : 'm'; if (m === 'numi' && !quedaS(k)) throw fallo('tope_' + k);
        try { const r = await pega(m, M, sis, img, o, json); if (m === 'numi') cuenta(k); return r; } catch (e) {
          if (e.name === 'AbortError' || e.code === 'red' && (m === 'numi' || !SERV || navigator.onLine === false) || e.code === 'clave' && !SERV) throw e;
          if (e.code === 'rate_limited') { const s = Math.min((e.espera || 60) * 1000, 864e5); descansa[m] = ya + s; pronto = Math.min(pronto, s); } else ult = e.code === 'clave' ? fallo('unavailable') : e;
        }
      }
      // si se libera pronto, espera sola en lugar de pedirle a la persona que lo intente otra vez
      if (!v && pronto <= 35000) { await new Promise((si, no) => { const t = setTimeout(si, pronto + 400); if (o.signal) o.signal.addEventListener('abort', () => { clearTimeout(t); no(new DOMException('cancelado', 'AbortError')); }); }); continue; }
      throw pronto < Infinity ? fallo('rate_limited', Math.max(1, Math.round(pronto / 1000))) : ult;
    }
  }
  const IA = async (m, o = {}) => ({ text: await pide(typeof m === 'string' ? [{ role: 'user', content: m }] : m, o) });
  IA.json = async (m, o = {}) => { const t = await pide([{ role: 'user', content: m }], { ...o, onText: null }, true); return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)); };
  window.claude = { use: async n => n === 'sample' ? IA : null };
  const google = {
    lista: !!lee(CL), tope: TOPE, quedan: k => lee(CL) ? Infinity : quedaS(k), abre: async () => { if (!window.open('https://aistudio.google.com/apikey', '_blank')) location.href = 'https://aistudio.google.com/apikey'; },
    async pega(k) {
      k = String(k || '').trim(); if (!k) throw fallo('vacia'); if (!/^(AIza|AQ\.)[A-Za-z0-9_.\-]{26,250}$/.test(k)) throw fallo('clave');
      let r, t; try { r = await fetch(`${G}models/${GEMMA[0]}`, { headers: { 'x-goog-api-key': k } }); t = await r.text(); } catch { throw fallo('red'); }
      if (!r.ok) throw fallo(codigo(r.status, t)); pon(CL, k); for (const m in descansa) delete descansa[m]; google.lista = true;
    },
    async quita() { pon(CL, ''); google.lista = false; }
  };

  /* ---------- respaldo ---------- */
  async function respalda(d) {
    const f = new File([JSON.stringify(d)], 'numi-respaldo.json', { type: 'application/json' });
    if (/iPhone|iPad|Android/.test(navigator.userAgent) && navigator.canShare && navigator.canShare({ files: [f] })) try { return await navigator.share({ files: [f] }); } catch (e) { if (e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.append(a); a.click(); a.remove();
  }
  window.NUMI_CONFIG = { nombre: 'Numi' };
  window.NUMI_MOVIL = { nativo: false, sistema: 'web', ia: false, abierta: true, google, servidor: !!SERV, recordatorios: async () => { }, permisoAvisos: async () => false, respalda };

  /* ---------- arranque ---------- */
  const arranca = async () => {
    for (const f of ['alimentos', 'recetas', 'motor', 'aprende', 'dibujos', 'numi', 'app']) await new Promise((r, x) => { const s = document.createElement('script'); s.src = f + '.js'; s.onload = r; s.onerror = x; document.body.append(s); });
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
  };
  if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => { }));

  /* En iPhone, Safari y el ícono de inicio guardan datos por separado: primero se instala y luego se crea el perfil. */
  const ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1), andr = /Android/.test(ua), dentro = navigator.standalone || matchMedia('(display-mode: standalone)').matches, otra = /Instagram|FBAN|FBAV|TikTok|musical_ly|Line\//.test(ua);
  /* Desde el ícono, algunos iPhone le dan a la página menos alto que la pantalla y queda una franja abajo: el menú la cubre y no aparta espacio dos veces. */
  if (ios && navigator.standalone) { const mide = () => { const f = screen.height - innerHeight; document.documentElement.classList.toggle('corta', innerHeight > innerWidth && f > 20 && f < 90); }; mide(); addEventListener('resize', mide); addEventListener('pageshow', mide); setTimeout(mide, 1200); }
  let inst = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); inst = e; const b = document.querySelector('#ins-a'); if (b) b.hidden = false; });
  if (!(ios || andr) || dentro || lee(LS) || lee('numi-nav')) return arranca();
  const L = otra ? [`Toca el menú <b>···</b> de esta pantalla.`, `Elige <b>Abrir en ${ios ? 'Safari' : 'el navegador'}</b>.`] : ios ? ['Toca <b>Compartir</b>. Si no lo ves, está en el botón <b>···</b>', 'Baja y toca <b>Agregar a Inicio</b>.', 'Deja activado <b>Abrir como app web</b> si aparece, y toca <b>Agregar</b>.', 'Abre Numi desde su ícono.'] : ['Toca el menú <b>⋮</b> de tu navegador.', 'Elige <b>Instalar app</b> o <b>Agregar a pantalla principal</b>.', 'Abre Numi desde su ícono.'];
  const d = document.createElement('section'); d.id = 'instala';
  d.innerHTML = `<div><img src="icono-180.png" width="92" height="92" alt=""><h1>${otra ? `Ábrela en ${ios ? 'Safari' : 'tu navegador'}` : 'Agrega Numi a tu inicio'}</h1><p>${otra ? 'Desde aquí no se puede instalar.' : 'Se abre como app, funciona sin internet y tus datos se quedan en tu teléfono.'}</p><div class="tarj"><ol class="pasosIA">${L.map(x => `<li>${x}</li>`).join('')}</ol><button class="b t" id="ins-a" ${inst ? '' : 'hidden'}>Instalar ahora</button></div><button class="liga" id="ins-n">Usarla aquí, sin instalar</button><p class="v">Versión de prueba para mayores de 18 años. No sustituye a un nutriólogo.</p></div>`;
  document.body.append(d); const intro = document.querySelector('#intro'); if (intro) intro.style.display = 'none';
  d.querySelector('#ins-n').onclick = () => { pon('numi-nav', '1'); d.remove(); if (intro) intro.style.display = ''; arranca(); };
  d.querySelector('#ins-a').onclick = () => inst && inst.prompt();
})();
