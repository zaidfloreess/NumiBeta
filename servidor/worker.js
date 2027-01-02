// IA de Numi: recibe la pregunta de la app y la contesta Gemma en Cloudflare Workers AI.
// No usa claves ni guarda mensajes ni fotos. En el plan gratis no puede generar cobros: si se acaba la cuota del día, avisa.
const ORIGENES = ['https://zaidfloreess.github.io', 'https://localhost', 'capacitor://localhost'];
const GEMMA = '@cf/google/gemma-4-26b-a4b-it', RESPALDO = '@cf/mistralai/mistral-small-3.1-24b-instruct';
const SISTEMA = 'Eres Numi, asistente de nutrición de una app mexicana. Respondes en español de México y solo sobre comida, cocina, nutrición, agua y hábitos; si preguntan otra cosa, dilo con amabilidad en una frase. No diagnosticas ni ajustas medicamentos. Si la persona habla de atracones, vómito provocado, restricción fuerte o de hacerse daño, deja los números y anímala con calidez a buscar a alguien de confianza y a un profesional de la salud.';
const MAXIMO = 3e6, MAX_TEXTO = 60000, POR_MINUTO = 12, POR_DIA = 150; // el día es por conexión: una casa o una red celular comparten dirección
const SEGURAS = { 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Referrer-Policy': 'no-referrer', 'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'", 'Strict-Transport-Security': 'max-age=31536000', 'Permissions-Policy': 'camera=(), microphone=(), geolocation=()' };

// en IPv6 cada persona tiene miles de direcciones: se cuenta la red (/64), no la dirección
const red = ip => { if (!ip.includes(':') || ip.includes('.')) return ip; const [a, b] = ip.split('::'), x = a ? a.split(':') : [], y = b ? b.split(':') : []; return (b === undefined ? x : [...x, ...Array(Math.max(0, 8 - x.length - y.length)).fill('0'), ...y]).slice(0, 4).map(h => h.replace(/^0+(?=.)/, '').toLowerCase()).join(':'); };
// primera barrera, en memoria: frena ráfagas sin gastar nada. Si se llena, sale lo más viejo, nunca todo.
const visto = new Map(), mucho = ip => {
  const t = Date.now(), l = (visto.get(ip) || []).filter(x => t - x < 6e4); visto.delete(ip); visto.set(ip, l);
  if (l.length >= POR_MINUTO) return Math.ceil((6e4 - (t - l[0])) / 1000);
  l.push(t); if (visto.size > 5000) visto.delete(visto.keys().next().value); return 0;
};
// segunda barrera, guardada en Cloudflare: una cuenta por conexión, igual para todos los servidores. Se borra sola al terminar el día.
export class Limite {
  constructor(estado) { this.g = estado.storage; }
  async fetch() {
    const t = Date.now(), d = new Date(t).toISOString().slice(0, 10), v = await this.g.get('v'), c = v && v.d === d ? v : { d, n: 0, m: [] };
    c.m = c.m.filter(x => t - x < 6e4);
    if (c.n >= POR_DIA) return Response.json({ error: 'dia', espera: aMedianoche() });
    if (c.m.length >= POR_MINUTO) return Response.json({ error: 'minuto', espera: Math.ceil((6e4 - (t - c.m[0])) / 1000) });
    c.n++; c.m.push(t); await this.g.put('v', c); if (!v || v.d !== d) await this.g.setAlarm(t + aMedianoche() * 1000);
    return Response.json({});
  }
  async alarm() { await this.g.deleteAll(); }
}
const cuenta = async (env, ip) => { try { return env.LIMITE ? await (await env.LIMITE.get(env.LIMITE.idFromName(ip)).fetch('https://limite/')).json() : {}; } catch (e) { console.log('fallo del límite', String(e && e.message).slice(0, 120)); return {}; } };
const aMedianoche = () => { const d = new Date(); return Math.ceil((Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1) - d) / 1000); };

function mensajes(b) {
  if (!Array.isArray(b.mensajes) || !b.mensajes.length || b.mensajes.length > 12) return null;
  if (b.mensajes.some(m => !m || typeof m !== 'object' || typeof m.content !== 'string' || !['user', 'assistant'].includes(m.role))) return null;
  const l = b.mensajes.map(m => ({ role: m.role, content: m.content.slice(0, 14000) }));
  if (l.some(m => !m.content.trim()) || l.reduce((n, m) => n + m.content.length, 0) > MAX_TEXTO || l[l.length - 1].role !== 'user') return null;
  if (b.foto) { if (typeof b.foto !== 'string' || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(b.foto)) return null; const u = l[l.length - 1]; u.content = [{ type: 'text', text: u.content }, { type: 'image_url', image_url: { url: b.foto } }]; }
  return [{ role: 'system', content: SISTEMA + (b.json ? ' Responde únicamente con un objeto JSON válido, sin texto antes ni después.' : '') }, ...l];
}

// lee el cuerpo por partes y corta en cuanto se pasa, aunque la petición mienta sobre su tamaño
async function cuerpo(req) {
  if (!req.body) return ''; const L = req.body.getReader(), P = []; let n = 0;
  for (;;) { const { done, value } = await L.read(); if (done) break; n += value.length; if (n > MAXIMO) { await L.cancel().catch(() => { }); return null; } P.push(value); }
  const t = new Uint8Array(n); let i = 0; for (const p of P) { t.set(p, i); i += p.length; } return new TextDecoder().decode(t);
}

export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '', H = { ...SEGURAS, ...(ORIGENES.includes(o) ? { 'Access-Control-Allow-Origin': o } : {}), 'Vary': 'Origin', 'Cache-Control': 'no-store' };
    const di = (x, status = 200, h = {}) => new Response(JSON.stringify(x), { status, headers: { ...H, 'Content-Type': 'application/json; charset=utf-8', ...h } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...H, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
    if (req.method === 'GET') return di({ numi: 'La IA de Numi está encendida. Copia la dirección de esta página.' });
    if (req.method !== 'POST') return di({ error: 'metodo' }, 405);
    if (!ORIGENES.includes(o)) return di({ error: 'origen' }, 403);
    if (!/^application\/json\b/i.test(req.headers.get('Content-Type') || '')) return di({ error: 'tipo' }, 415);
    const ip = red(req.headers.get('CF-Connecting-IP') || '?'), s = mucho(ip); if (s) return di({ error: 'minuto', espera: s }, 429);
    if (+(req.headers.get('Content-Length') || 0) > MAXIMO) return di({ error: 'grande' }, 413);
    let b; try { const t = await cuerpo(req); if (t === null) return di({ error: 'grande' }, 413); b = JSON.parse(t); } catch { return di({ error: 'formato' }, 400); }
    const messages = b && mensajes(b); if (!messages) return di({ error: 'formato' }, 400);
    const q = await cuenta(env, ip); if (q.error) return di(q, 429);
    for (const m of [GEMMA, RESPALDO]) {
      try {
        const r = await env.AI.run(m, { messages, stream: true, temperature: .3, ...(m === GEMMA ? { max_completion_tokens: 1500, chat_template_kwargs: { enable_thinking: false } } : { max_tokens: 1500 }) });
        return new Response(r, { headers: { ...H, 'Content-Type': 'text/event-stream; charset=utf-8' } });
      } catch (e) {
        const t = String((e && e.message) || e); if (/3036|4006|neurons|daily free allocation/i.test(t)) return di({ error: 'dia', espera: aMedianoche() }, 429);
        console.log('fallo de la IA', m, t.slice(0, 160).replace(/data:image[^"\s]*/g, ''));
      }
    }
    return di({ error: 'ia' }, 503);
  }
};
