// Anonymous game counters: no cookies, no identifiers, no IP addresses stored.
// The page sends small beacons to /api/e; everything else is the static site in ./public.
const KINDS = new Set(['start', 'end', 'share', 'challenge', 'ebbfall', 'visit']);
const PAGES = new Set(['game', 'recipe', 'calculator']);
const SOURCE = /^[a-z0-9.-]{1,40}$/;
const LABEL = /^[a-z0-9_-]{1,24}$/;
const num = (v, max) => (Number.isFinite(v) ? Math.max(0, Math.min(max, Math.round(v))) : 0);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/e') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return new Response(null, { status: 405 });
    const text = await request.text();
    if (text.length > 512) return new Response(null, { status: 413 });
    let e;
    try { e = JSON.parse(text); } catch { return new Response(null, { status: 400 }); }
    if (!e || !KINDS.has(e.k)) return new Response(null, { status: 400 });
    const label = typeof e.l === 'string' && LABEL.test(e.l) ? e.l : '';
    const lang = e.lang === 'en' ? 'en' : 'ro';
    env.EVENTS?.writeDataPoint({
      indexes: [e.k],
      // blob5: the page of a visit; blob6: the referring site or app (a host name, never a path).
      blobs: [e.k, label, lang, request.cf?.country || '', PAGES.has(e.p) ? e.p : '', typeof e.r === 'string' && SOURCE.test(e.r) ? e.r : ''],
      doubles: [num(e.n, 999), num(e.kg, 999), num(e.u, 100), num(e.s, 999)]
    });
    return new Response(null, { status: 204 });
  }
};
