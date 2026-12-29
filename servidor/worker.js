// IA de Numi: recibe la pregunta de la app y la contesta Gemma en Cloudflare Workers AI.
// No usa claves ni guarda nada. En el plan gratis no puede generar cobros: si se acaba la cuota del día, avisa.
const ORIGENES = ['https://zaidfloreess.github.io', 'https://localhost', 'capacitor://localhost'];
const GEMMA = '@cf/google/gemma-4-26b-a4b-it', RESPALDO = '@cf/mistralai/mistral-small-3.1-24b-instruct';
const SISTEMA = 'Eres Numi, asistente de nutrición de una app mexicana. Respondes en español de México y solo sobre comida, cocina, nutrición, agua y hábitos; si preguntan otra cosa, dilo con amabilidad en una frase. No diagnosticas ni ajustas medicamentos. Si la persona habla de atracones, vómito provocado, restricción fuerte o de hacerse daño, deja los números y anímala con calidez a buscar a alguien de confianza y a un profesional de la salud.';
const MAXIMO = 3e6, POR_MINUTO = 12, visto = new Map();

const mucho = ip => { // tope por persona, para que nadie se acabe la cuota de todos
  const t = Date.now(), l = (visto.get(ip) || []).filter(x => t - x < 6e4); if (l.length >= POR_MINUTO) return Math.ceil((6e4 - (t - l[0])) / 1000);
  l.push(t); visto.set(ip, l); if (visto.size > 2000) visto.clear(); return 0;
};
const aMedianoche = () => { const d = new Date(); return Math.ceil((Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1) - d) / 1000); };

function mensajes(b) {
  if (!Array.isArray(b.mensajes) || !b.mensajes.length || b.mensajes.length > 12) return null;
  const l = b.mensajes.map(m => ({ role: m && m.role === 'assistant' ? 'assistant' : 'user', content: String((m && m.content) || '').slice(0, 14000) }));
  if (l.some(m => !m.content)) return null;
  if (b.foto) { if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(b.foto)) return null; const u = l[l.length - 1]; u.content = [{ type: 'text', text: u.content }, { type: 'image_url', image_url: { url: b.foto } }]; }
  return [{ role: 'system', content: SISTEMA + (b.json ? ' Responde únicamente con un objeto JSON válido, sin texto antes ni después.' : '') }, ...l];
}

export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '', H = { 'Access-Control-Allow-Origin': ORIGENES.includes(o) ? o : ORIGENES[0], 'Vary': 'Origin', 'Cache-Control': 'no-store' };
    const di = (x, status = 200, h = {}) => new Response(JSON.stringify(x), { status, headers: { ...H, 'Content-Type': 'application/json; charset=utf-8', ...h } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: { ...H, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' } });
    if (req.method === 'GET') return di({ numi: 'La IA de Numi está encendida. Copia la dirección de esta página.' });
    if (req.method !== 'POST') return di({ error: 'metodo' }, 405);
    if (!ORIGENES.includes(o)) return di({ error: 'origen' }, 403);
    const s = mucho(req.headers.get('CF-Connecting-IP') || '?'); if (s) return di({ error: 'minuto', espera: s }, 429);
    if (+(req.headers.get('Content-Length') || 0) > MAXIMO) return di({ error: 'grande' }, 413);
    let b; try { const t = await req.text(); if (t.length > MAXIMO) return di({ error: 'grande' }, 413); b = JSON.parse(t); } catch { return di({ error: 'formato' }, 400); }
    const messages = b && mensajes(b); if (!messages) return di({ error: 'formato' }, 400);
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
