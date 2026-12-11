// Extra defacement sources for the defacement worker (defacements.cyberebels.com).
// Drop-in module: plain fetch, no imports, works in a Cloudflare Worker and in Node 18+.
// Every source returns { hits, ...stats }, where each hit is
//   { url, title, attacker, source, seenAt, scanId?, ref? }
// the same shape the worker's urlscan/zone-h sources produce, so they can be pushed onto
// the same "found" list (dedup + live check + auto-publish happen there).
//
//   urlscanGovSearch(env)  urlscan.io search of government domains, several languages,
//                          30 days, paginated (needs the urlscan API key for the domain filter).
//   googleSource(env, n)   Google Programmable Search (intitle:"hacked by" site:gov …),
//                          rotates through GOOGLE_QUERIES, n queries per run (free: 100/day).
//   ownzyouSource()        ownzyou.com "special" list (public mirror archive). Lead only:
//                          the worker must confirm each URL live before publishing.

const UA = "Mozilla/5.0 (compatible; CyberebelsDefacementWatch/1.0; +https://cyberebels.com/osint/defacements)";

// Government hostnames: .gov, .mil, and country-code forms such as .gov.uk, .gob.mx, .go.id, .gouv.fr.
const GOV_RE = /(^|\.)(gov|mil)(\.[a-z]{2})?$|(^|\.)(gob|gouv|go|govt|mil)\.[a-z]{2}$/i;
export const isGovHost = (h) => GOV_RE.test(String(h || "").toLowerCase().replace(/\.$/, ""));
const hostOf = (u) => { try { return new URL(u).hostname.toLowerCase(); } catch { return ""; } };

// "Hacked by X" in several languages. Plain "owned by" is left out: it matches company pages.
const SIGN = /(?:h[a4]ck[e3]d|d[e3]f[a4]c[e3]d|pwn[e3]d|0wn[e3]d|hacklendi|hackead[oa]|di\s*hack|pirat[ée])\s*(?:by|8y|por|par|oleh)?\s*[:\-–—]?\s*([^\n<|]{1,60})/i;
const cleanName = (raw) => String(raw || "").replace(/\s+[-–—|:].*$/, "").replace(/[^\p{L}\p{N} ._\-@#!$*+~']/gu, " ").replace(/\s+/g, " ").trim().slice(0, 40) || "Unknown";
const attackerFrom = (title) => { const m = String(title || "").match(SIGN); return m ? cleanName(m[1]) : "Unknown"; };

async function fetchT(url, opts = {}, ms = 9000) {
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), ms);
  try { return await fetch(url, { ...opts, signal: ctrl.signal }); } finally { clearTimeout(t); }
}

// ---------- 1. urlscan.io, government domains only ----------
const US_TERMS = '"hacked by" OR "defaced by" OR "pwned by" OR "h4ck3d" OR "hacked" OR "defaced" OR hacklendi OR hackeado OR hackeada OR "di hack"';
const US_DOMAINS = "*.gov OR *.mil OR *.gov.* OR *.gob.* OR *.go.* OR *.gouv.* OR *.govt.* OR *.mil.*";
// env: { URLSCAN_API_KEY }. opts: { days = 30, pages = 5 } (each page = 1 search from the daily quota).
export async function urlscanGovSearch(env = {}, { days = 30, pages = 5 } = {}) {
  const key = env.URLSCAN_API_KEY || "";
  const headers = { "User-Agent": UA }; if (key) headers["API-Key"] = key;
  // Leading wildcards (*.gov) need an account; without a key, search all domains and filter here.
  const q = key
    ? `page.title:(${US_TERMS}) AND page.domain:(${US_DOMAINS}) AND date:>now-${days}d`
    : `page.title:(${US_TERMS}) AND date:>now-${Math.min(days, 7)}d`;
  const hits = []; let results = 0, after = null, page = 0;
  for (; page < (key ? pages : 1); page++) {
    const u = new URL("https://urlscan.io/api/v1/search/");
    u.searchParams.set("q", q); u.searchParams.set("size", "100");
    if (after) u.searchParams.set("search_after", after);
    const r = await fetchT(u, { headers });
    if (!r.ok) { if (page === 0) throw new Error(`urlscan search returned ${r.status}`); break; }
    const d = await r.json();
    const list = d.results || [];
    results += list.length;
    for (const x of list) {
      const p = x.page || {};
      if (!isGovHost(p.domain) || !p.status) continue;               // skip failed loads
      const title = String(p.title || "").replace(/\s+/g, " ").trim().slice(0, 200);
      if (!SIGN.test(title) && !/^\s*(?:hacked|defaced|h4ck3d)\b/i.test(title)) continue;
      hits.push({ url: p.url || x.task?.url, title, attacker: attackerFrom(title), scanId: x._id || null, source: "urlscan", seenAt: x.task?.time || null });
    }
    if (!d.has_more || !list.length) { page++; break; }
    after = (list[list.length - 1].sort || []).join(",");
  }
  return { hits, results, searches: page };
}

// ---------- 2. Google Programmable Search ----------
// Finds defacement pages Google has indexed, hidden-path files included. env: { GOOGLE_API_KEY, GOOGLE_CX }.
// Free quota: 100 queries a day. With an hourly run, n = 4 uses 96 a day.
export const GOOGLE_QUERIES = [
  'intitle:"hacked by" site:gov', 'intitle:"defaced by" site:gov', '"hacked by" site:gov filetype:txt',
  'intitle:"hacked by" site:gov.br', 'intitle:"hacked by" site:gob.mx', 'intitle:"hacked by" site:go.id',
  'intitle:"hacked by" site:gov.in', 'intitle:"hacked by" site:gov.my', 'intitle:"hacked by" site:gob.ar',
  'intitle:"hacked by" site:gov.ph', 'intitle:"hacked by" site:gov.co', 'intitle:"hacked by" site:mil',
  'intitle:hacklendi site:gov.tr', 'intitle:hackeado site:gob.mx', 'intitle:"hacked by" site:gov.vn',
  'intitle:"hacked by" site:gov.za',
];
// state: { cursor } is kept by the caller between runs (e.g. in its state blob/KV/D1).
export async function googleSource(env = {}, n = 4, state = {}) {
  if (!env.GOOGLE_API_KEY || !env.GOOGLE_CX) return { hits: [], skipped: "no GOOGLE_API_KEY / GOOGLE_CX" };
  const hits = []; let used = 0, errors = 0;
  let c = (state.cursor || 0) % GOOGLE_QUERIES.length;
  for (let i = 0; i < n; i++, c = (c + 1) % GOOGLE_QUERIES.length) {
    const u = new URL("https://www.googleapis.com/customsearch/v1");
    u.searchParams.set("key", env.GOOGLE_API_KEY); u.searchParams.set("cx", env.GOOGLE_CX);
    u.searchParams.set("q", GOOGLE_QUERIES[c]); u.searchParams.set("num", "10");
    u.searchParams.set("dateRestrict", "d14");       // indexed or changed in the last 14 days
    const r = await fetchT(u, { headers: { "User-Agent": UA } });
    used++;
    if (!r.ok) { errors++; if (r.status === 429 || r.status === 403) break; continue; }
    const d = await r.json();
    for (const it of d.items || []) {
      if (!isGovHost(hostOf(it.link))) continue;
      const title = String(it.title || "").slice(0, 200);
      const text = `${title} ${it.snippet || ""}`;
      if (!SIGN.test(text)) continue;
      hits.push({ url: it.link, title, attacker: attackerFrom(text), source: "google", seenAt: null });
    }
  }
  state.cursor = c;
  return { hits, queries: used, errors, cursor: c };
}

// ---------- 3. ownzyou.com special list ----------
// Public mirror archive (robots.txt allows it, no bot wall). Read at most once a day.
// Lead only: some of its entries are doubtful, so the worker must confirm each URL live.
export function parseOwnzyou(html) {
  const out = [];
  for (const row of String(html).matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)) {
    const cells = [...row[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => m[1]);
    if (cells.length < 5) continue;
    const text = (h) => h.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
    const url = (row[1].match(/https?:\/\/[^\s"'<>]+/) || [])[0];
    if (!url || /ownzyou\.com/i.test(url)) continue;
    const country = (row[1].match(/country-flag-code">([A-Za-z]{2})</) || row[1].match(/flag-icon-([a-z]{2})/i) || [])[1] || null;
    const date = (text(row[1]).match(/\d{4}-\d{2}-\d{2}(?: \d{2}:\d{2}(?::\d{2})?)?/) || [])[0] || null;
    const mirror = (row[1].match(/href="((?:https:\/\/ownzyou\.com\/)?(?:mirror|zone)\/\d+)"/i) || [])[1] || null;
    const attacker = text(cells[1] || "") || "Unknown";
    out.push({ url: url.replace(/[).,]+$/, ""), attacker, country: country && country.toUpperCase(), date, mirror: mirror && new URL(mirror, "https://ownzyou.com/").href });
  }
  return out;
}
export async function ownzyouSource({ govOnly = true } = {}) {
  const r = await fetchT("https://ownzyou.com/special", { headers: { "User-Agent": UA } }, 15000);
  if (!r.ok) throw new Error(`ownzyou returned ${r.status}`);
  const rows = parseOwnzyou(await r.text());
  const hits = rows
    .filter((x) => !govOnly || isGovHost(hostOf(x.url)))
    .map((x) => ({ url: x.url, title: "", attacker: cleanName(x.attacker), source: "ownzyou", seenAt: x.date ? new Date(x.date.replace(" ", "T") + "Z").toISOString() : null, ref: x.mirror, needsLiveCheck: true }));
  return { hits, rows: rows.length, newest: rows.map((x) => x.date).filter(Boolean).sort().pop() || null };
}
