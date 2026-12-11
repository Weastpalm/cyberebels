// Gov defacement watch: finds defaced government sites and puts them in the
// Defacement Archive review queue, then sends a push/email alert.
//
// Four sources, run by netlify/functions/deface-watch.js every hour:
//  1. urlscan.io search: recent scans (by anyone) of government pages whose title reads
//     like a defacement ("Hacked by …"). Catches defaced sub-pages too, as long as
//     somebody has scanned them.
//  2. Crawl: the front page of every US .gov domain in CISA's public list
//     (github.com/cisagov/dotgov-data) plus their subdomains found in
//     certificate-transparency logs (crt.sh), https first with a plain-http
//     fallback. Each run checks as many hosts as fit in its time budget and the
//     next run resumes where it stopped. A crawl only sees front pages: a
//     defacement dropped on a hidden path (like /b0yz.html) is only found through
//     source 1, source 3 or a report sent in through the notify form.
//  3. Custom watch list (watch/settings.extra): sites or exact URLs checked every run.
//  4. zone-h's public "special defacements" feed: government URLs reported there (mostly
//     files dropped on hidden paths), checked live and linked to zone-h's mirror.
// Rows copied from zone-h's archive can also be pasted into the review page (importList).
//
// Blobs (store "defacements"): watch/live (progress of the current run), watch/state, watch/domains, watch/subs, watch/seen, watch/settings,
// watch/budget/<day>, pending/<id> (queue entries), pdom/<id> (crawled page copy).
// This file only imports Node built-ins, so it can be tested with plain node.

// Hostname lookups for fetch() run on libuv's thread pool (4 threads by default), which
// starves a crawl with many parallel requests. Raise it before the pool starts, and look
// names up with c-ares (no thread pool) first so names that don't exist are skipped at once.
if (!process.env.UV_THREADPOOL_SIZE) process.env.UV_THREADPOOL_SIZE = "64";
import { Resolver } from "node:dns/promises";

export const DOTGOV_CSV = "https://raw.githubusercontent.com/cisagov/dotgov-data/main/current-full.csv";
const US = "https://urlscan.io";
const UA = "Mozilla/5.0 (compatible; CyberebelsDefacementWatch/1.0; +https://cyberebels.com/osint/defacements)";
const CHUNK = 2000;           // most sites per run; the run stops at its time budget and resumes there next time
const CONCURRENCY = 200;
const SUB_PER_RUN = 40;       // .gov domains whose subdomains are looked up per run (crt.sh)
const SUB_CONCURRENCY = 8;    // parallel crt.sh lookups (it rate-limits bursts)
const SUB_MAX = 40;           // subdomains kept per .gov domain
const SUB_REFRESH_DAYS = 30;  // look a domain up again after this long
const MAX_EXTRA = 100;        // sites on the custom watch list
const PAGE_TIMEOUT = 5000;
const DNS_TIMEOUT = 2500;
const MAX_READ = 160 * 1024;  // bytes read per homepage
const DAILY_CAP = 60;         // new detections per day (keeps a false-positive storm small)
const SEEN_DAYS = 45;
const MAX_PENDING = 300;

// Government hostnames: .gov, .mil, and country-code forms such as .gov.uk, .gob.mx,
// .go.id, .gouv.fr, .mil.id.
const GOV_RE = /(^|\.)(gov|mil)(\.[a-z]{2})?$|(^|\.)(gob|gouv|go|govt|mil)\.[a-z]{2}$/i;
export const isGovHost = (h) => GOV_RE.test(String(h || "").toLowerCase().replace(/\.$/, ""));

// ---------- detection ----------
const SIGN = /(?:h[a4]ck[e3]d|d[e3]f[a4]c[e3]d|pwn[e3]d|0wn[e3]d)\s*(?:by|8y)\s*[:\-–—]?\s*([^\n<|]{1,60})/i;
const TITLE_ONLY = /^\s*(?:hacked|defaced|h4ck3d)\b/i;
const NAME_CHARS = /[^\p{L}\p{N} ._\-@#!$*+~'|]/gu;

function decodeEntities(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => safeChar(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => safeChar(Number(d)))
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'");
}
function safeChar(n) { try { return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : ""; } catch { return ""; } }

export function cleanAttacker(raw) {
  const s = decodeEntities(String(raw || ""))
    .replace(/\s+[-–—|:].*$/, "")      // "Hacked by X – Site name" -> "X"
    .replace(NAME_CHARS, " ").replace(/\s+/g, " ").trim().slice(0, 40).trim();
  return s || "Unknown";
}
const named = (raw) => { const n = cleanAttacker(raw); return n === "Unknown" ? "" : n; };

export function titleOf(html) {
  const m = String(html || "").match(/<title[^>]*>([\s\S]{0,400}?)<\/title>/i);
  return m ? decodeEntities(m[1]).replace(/\s+/g, " ").trim().slice(0, 200) : "";
}

export function visibleText(html) {
  return decodeEntities(String(html || "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ").trim();
}

// Returns { title, attacker } when the page looks defaced, else null.
// The title is trusted on its own. Body text only counts on a short page, so a news
// article on a real site that mentions "hacked by" doesn't trigger it.
export function detect(html) {
  const title = titleOf(html);
  let m = title.match(SIGN);
  if (m) return { title, attacker: cleanAttacker(m[1]) };
  if (TITLE_ONLY.test(title)) return { title, attacker: "Unknown" };
  const text = visibleText(html);
  if (text.length <= 3000 && (m = text.match(SIGN))) return { title, attacker: cleanAttacker(m[1]) };
  return null;
}

export function parseDomains(csv) {
  const out = [];
  for (const line of String(csv).split(/\r?\n/).slice(1)) {
    const d = line.split(",")[0].trim().toLowerCase();
    if (/^[a-z0-9.-]+\.gov$/.test(d)) out.push(d);
  }
  return [...new Set(out)];
}

function normUrl(raw) {
  let u;
  try { u = new URL(raw); } catch { return null; }
  if (!/^https?:$/.test(u.protocol) || u.username || u.password) return null;
  const host = u.hostname.toLowerCase().replace(/\.$/, "");
  if (!host.includes(".") || /^[\d.]+$/.test(host) || host.includes(":")) return null;
  u.hash = "";
  return { url: u.toString().slice(0, 300), domain: host.replace(/^www\./, ""), homepage: u.pathname === "/" && !u.search };
}

// ---------- fetch helpers ----------
async function fetchT(url, opts = {}, ms = 9000) {
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), ms);
  try { return await fetch(url, { ...opts, signal: ctrl.signal }); } finally { clearTimeout(t); }
}
async function readCapped(res, max) {
  if (!res.body) return "";
  const reader = res.body.getReader();
  const chunks = []; let n = 0;
  try {
    while (n < max) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value); n += value.length;
    }
  } finally { try { await reader.cancel(); } catch {} }
  const buf = new Uint8Array(Math.min(n, max)); let o = 0;
  for (const c of chunks) { const part = c.subarray(0, buf.length - o); buf.set(part, o); o += part.length; if (o >= buf.length) break; }
  return new TextDecoder("utf-8", { fatal: false }).decode(buf);
}
async function pool(items, n, fn, deadline) {
  let i = 0;
  const work = async () => { while (i < items.length && Date.now() < deadline) { const it = items[i++]; await fn(it); } };
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, work));
  return i;
}

// ---------- sources ----------
const US_QUERY = 'page.title:("hacked by" OR "defaced by" OR "h4ck3d" OR "pwned by" OR hacked OR defaced) AND date:>now-3d';

export async function urlscanSource(key = process.env.URLSCAN_API_KEY) {
  const headers = { "User-Agent": UA };
  if (key) headers["API-Key"] = key;
  const r = await fetchT(`${US}/api/v1/search/?q=${encodeURIComponent(US_QUERY)}&size=100`, { headers }, 9000);
  if (!r.ok) throw new Error(`urlscan search returned ${r.status}`);
  const d = await r.json();
  const hits = [];
  for (const x of d.results || []) {
    const p = x.page || {};
    if (!isGovHost(p.domain)) continue;
    const t = decodeEntities(String(p.title || "")).replace(/\s+/g, " ").trim().slice(0, 200);
    const m = t.match(SIGN);
    if (!m && !TITLE_ONLY.test(t)) continue;
    hits.push({ url: p.url || x.task?.url, title: t, attacker: m ? cleanAttacker(m[1]) : "Unknown", scanId: x._id || null, source: "urlscan", seenAt: x.task?.time || null });
  }
  return { results: (d.results || []).length, hits };
}

// Does the name exist? false only when DNS says it doesn't (NXDOMAIN / no address);
// a slow or failing resolver gives true so the host is still tried.
const resolver = new Resolver({ timeout: DNS_TIMEOUT, tries: 1 });
export async function hostExists(host) {
  try { await resolver.resolve4(host); return true; } catch (e) {
    if (e.code !== "ENOTFOUND" && e.code !== "ENODATA") return true;
  }
  try { await resolver.resolve6(host); return true; } catch (e) { return !(e.code === "ENOTFOUND" || e.code === "ENODATA"); }
}

// stop: optional AbortSignal that ends every request of the run at its deadline.
// ---------- zone-h "special defacements" feed ----------
// zone-h's public RSS of its latest (about 20) notable defacements, many of them government
// sites and most of them files dropped on hidden paths that a front-page crawl can't see.
// Used as a lead only: each new government URL is fetched to check it and save our own copy,
// and the queue entry links back to zone-h's mirror. Its archive pages sit behind an anti-bot
// check, so they're not read; paste rows from them into the import box instead.
export const ZONEH_FEED = "https://www.zone-h.org/rss/specialdefacements";
const cdata = (s) => String(s || "").replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, "").trim();
export function parseZoneH(xml) {
  const out = [];
  for (const m of String(xml).matchAll(/<item>([\s\S]*?)<\/item>/g)) {
    const tag = (n) => cdata((m[1].match(new RegExp(`<${n}>([\\s\\S]*?)</${n}>`)) || [])[1]);
    const url = tag("title"), desc = tag("description");
    const by = (desc.match(/notified by\s+(.+)$/i) || [])[1] || "";
    const at = Date.parse(tag("pubDate"));
    if (/^https?:\/\//i.test(url)) out.push({ url, mirror: tag("link").replace(/^http:/, "https:"), notifier: by.trim(), at: isNaN(at) ? null : new Date(at).toISOString() });
  }
  return out;
}
async function zonehSource(seen, deadline) {
  const stopCtrl = new AbortController(); const stop = stopCtrl.signal;
  const timer = setTimeout(() => stopCtrl.abort(), Math.max(0, deadline - Date.now()));
  try {
  const r = await fetchT(ZONEH_FEED, { headers: { "User-Agent": UA } }, Math.min(8000, Math.max(1000, deadline - Date.now())));
  if (!r.ok) throw new Error(`zone-h feed returned ${r.status}`);
  const items = parseZoneH(await r.text());
  const gov = items.filter((x) => { try { return isGovHost(new URL(x.url).hostname); } catch { return false; } });
  const fresh = gov.filter((x) => !seen[x.url.replace(/#.*$/, "")]);
  const hits = [];
  await pool(fresh, 10, async (x) => {
    const c = await checkUrl(x.url, "zone-h", stop);
    hits.push({
      url: x.url, source: "zone-h", ref: x.mirror, seenAt: x.at,
      attacker: named(x.notifier) || c.hit?.attacker || "Unknown",
      title: c.hit?.title || "", html: c.hit?.html, noScan: !c.hit,
      live: c.hit ? "defaced" : c.ok ? `gone (HTTP ${c.status})` : "no answer",
    });
  }, deadline - 500);
  return { items: items.length, gov: gov.length, hits };
  } finally { clearTimeout(timer); }
}

// ---------- pasted list (rows copied from zone-h's archive or any list of URLs) ----------
// One defacement per line. Takes the URL from each line; for tab-separated zone-h rows
// (Date, Notifier, H, M, R, L, flag, Domain, OS, View) also the notifier and date.
// URLs that zone-h shortened with "..." can't be used and are reported back.
export function parseImport(text) {
  const rows = [], truncated = [];
  for (let line of String(text || "").split(/\r?\n/).slice(0, 300)) {
    line = line.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").trim();   // markdown links -> their text
    if (!line || /^date\s+notifier/i.test(line)) continue;
    const cols = line.split("\t").map((c) => c.trim());
    const cand = (cols.length > 2 ? cols : line.split(/\s+/)).find((c) => /^(https?:\/\/)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(c.replace(/(\.\.\.|…)$/, "")) && /\.[a-z]{2,}(\/|$|\.\.\.|…)/i.test(c));
    if (!cand) continue;
    if (/(\.\.\.|…)$/.test(cand)) { truncated.push(cand); continue; }
    const url = /^https?:\/\//i.test(cand) ? cand : `http://${cand}`;
    const date = cols.length > 2 && /^\d{4}\/\d{2}\/\d{2}$/.test(cols[0]) ? new Date(cols[0].replace(/\//g, "-") + "T00:00:00Z").toISOString() : null;
    const notifier = cols.length > 2 && cols[1] && cols[1] !== "-1" ? cols[1] : "";
    rows.push({ url, notifier, date });
  }
  return { rows, truncated };
}
export async function importList(s, text, { submitScan, budgetMs = 7000 } = {}) {
  const deadline = Date.now() + budgetMs;
  const { rows, truncated } = parseImport(text);
  const stop = new AbortController(); const st = setTimeout(() => stop.abort(), Math.max(0, budgetMs - 1500));
  const checked = new Map();
  await pool(rows, 20, async (r) => { checked.set(r.url, await checkUrl(r.url, "import", stop.signal)); }, deadline - 2000);
  clearTimeout(st);
  const seen = (await s.get("watch/seen", { type: "json" })) || {};
  const added = [], known = [];
  for (const r of rows) {
    const c = checked.get(r.url) || {};
    const entry = await addToQueue(s, {
      url: r.url, source: "import", seenAt: r.date, attacker: named(r.notifier) || c.hit?.attacker || "Unknown",
      title: c.hit?.title || "", html: c.hit?.html, noScan: !c.hit,
      live: c.hit ? "defaced" : c.ok ? `gone (HTTP ${c.status})` : checked.has(r.url) ? "no answer" : "not checked",
    }, c.hit ? submitScan : undefined);
    seen[r.url] = new Date().toISOString();
    if (entry) added.push({ url: entry.url, live: entry.auto.live }); else known.push(r.url);
  }
  await s.setJSON("watch/seen", seen);
  return { added, known, truncated };
}

async function checkUrl(url, source, stop) {
  // One timer covers the request and the body read, so a slow server can't stall the run.
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), PAGE_TIMEOUT);
  const signal = stop ? AbortSignal.any([ctrl.signal, stop]) : ctrl.signal;
  try {
    const r = await fetch(url, { headers: { "User-Agent": UA, Accept: "text/html,*/*;q=0.5" }, redirect: "follow", signal });
    const type = r.headers.get("content-type") || "";
    // A non-OK status still counts as reachable: the host answered.
    if (!r.ok || (type && !/html|text\/plain/i.test(type))) { try { await r.body?.cancel(); } catch {} return { ok: true, status: r.status }; }
    const html = await readCapped(r, MAX_READ);
    const hit = detect(html);
    return { ok: true, status: r.status, hit: hit && { url: r.url || url, ...hit, source, html } };
  } catch { return { ok: false, timedOut: ctrl.signal.aborted || Boolean(stop?.aborted) }; } finally { clearTimeout(t); }
}
// Try https first; many small government servers only answer on plain http. A host that
// refuses or breaks the https connection is retried on http; one that never answers isn't
// (that would cost a second full timeout).
export async function checkHost(host, source = "crawl", stop) {
  const r = await checkUrl(`https://${host}/`, source, stop);
  if (r.ok || r.timedOut || stop?.aborted) return r;
  return checkUrl(`http://${host}/`, source, stop);
}
const SKIP_SUB = /^(mail|smtp|mx\d*|autodiscover|lyncdiscover|sip|enterpriseenrollment|enterpriseregistration|_dmarc|selector\d*|webmail|owa|exchange|vpn|remote|adfs|sts)\./i;
// Pull hostnames out of crt.sh JSON text. Works on a truncated response too.
export function parseCrtNames(text, domain) {
  const out = new Set();
  const re = /"(?:name_value|common_name)"\s*:\s*"([^"]+)"/g;
  let m;
  while ((m = re.exec(text))) {
    for (let h of m[1].split(/\\n|\n/)) {
      h = h.trim().toLowerCase().replace(/^\*\./, "").replace(/\.$/, "");
      if (!h || h === domain || h === "www." + domain || !h.endsWith("." + domain)) continue;
      if (!/^[a-z0-9.-]+$/.test(h) || SKIP_SUB.test(h)) continue;
      out.add(h);
    }
  }
  return [...out].sort((a, b) => a.split(".").length - b.split(".").length || a.localeCompare(b)).slice(0, SUB_MAX);
}
export async function findSubdomains(domain, ms = 14000) {
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const r = await fetch(`https://crt.sh/?q=${encodeURIComponent("%." + domain)}&output=json`, { headers: { "User-Agent": UA }, signal: ctrl.signal });
    if (!r.ok) throw new Error(`crt.sh ${r.status}`);
    return parseCrtNames(await readCapped(r, 1.5 * 1024 * 1024), domain);
  } finally { clearTimeout(t); }
}
// Custom watch list: one site or URL per line. Bare hostnames become http://host/.
export function parseExtra(raw) {
  const lines = (Array.isArray(raw) ? raw : String(raw || "").split(/[\r\n,]+/)).map((x) => String(x).trim()).filter(Boolean);
  const out = [];
  for (const l of lines) {
    const u = normUrl(/^https?:\/\//i.test(l) ? l : `http://${l}`);
    if (u && !out.includes(u.url)) out.push(u.url);
    if (out.length >= MAX_EXTRA) break;
  }
  return out;
}

// ---------- notifications (ntfy.sh: phone/desktop push, optional email) ----------
export const TOPIC_RE = /^[A-Za-z0-9_-]{12,64}$/;
export const EMAIL_RE = /^[^\s@<>()",;:]{1,64}@[A-Za-z0-9.-]{1,190}\.[A-Za-z]{2,24}$/;
const ascii = (s) => String(s).replace(/[^\x20-\x7e]/g, "?").slice(0, 200);

export async function sendAlert(settings, hits, reviewUrl) {
  if (!settings?.ntfy || !TOPIC_RE.test(settings.ntfy) || !hits.length) return false;
  const first = hits[0];
  const title = hits.length === 1 ? `Defaced: ${first.domain}` : `${hits.length} defaced government sites`;
  const body = hits.slice(0, 10).map((h) => `${h.url}\n  ${h.title || "(no title)"} · ${h.attacker} · via ${h.source}`).join("\n")
    + (hits.length > 10 ? `\n…and ${hits.length - 10} more` : "")
    + "\n\nReview queue: " + reviewUrl;
  const headers = { Title: ascii(title), Tags: "rotating_light", Priority: "high", Click: reviewUrl };
  if (settings.email && EMAIL_RE.test(settings.email)) headers.Email = settings.email;
  try {
    const r = await fetchT(`https://ntfy.sh/${settings.ntfy}`, { method: "POST", headers, body }, 8000);
    return r.ok;
  } catch { return false; }
}

// ---------- the run ----------
const day = () => new Date().toISOString().slice(0, 10);

async function loadDomains(s, state) {
  const cached = await s.get("watch/domains", { type: "json" });
  if (cached && Date.now() - Date.parse(cached.at) < 24 * 3600e3 && cached.list?.length) return cached.list;
  try {
    const r = await fetchT(DOTGOV_CSV, { headers: { "User-Agent": UA } }, 12000);
    if (!r.ok) throw new Error(String(r.status));
    const list = parseDomains(await r.text());
    if (list.length > 1000) {
      await s.setJSON("watch/domains", { at: new Date().toISOString(), list });
      state.listAt = new Date().toISOString();
      return list;
    }
  } catch (e) { state.listError = String(e.message || e); }
  return cached?.list || [];
}

export async function addToQueue(s, hit, submitScan) {
  const u = normUrl(hit.url);
  if (!u) return null;
  const { blobs } = await s.list({ prefix: "pending/" });
  if (blobs.length >= MAX_PENDING) return null;
  const pending = (await Promise.all(blobs.map((b) => s.get(b.key, { type: "json" })))).filter(Boolean);
  if (pending.some((p) => p.url === u.url)) return null;
  const live = (await s.get("index", { type: "json" })) || [];
  if (live.some((e) => e.url === u.url)) return null;
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const entry = {
    id, ...u, attacker: hit.attacker || "Unknown", team: "", reason: "Not stated",
    submittedAt: new Date().toISOString(),
    // A fresh scan only helps while the page is still defaced; don't capture a cleaned-up page.
    scanId: hit.scanId || (submitScan && !hit.noScan ? await submitScan(u.url) : null),
    auto: { source: hit.source, title: hit.title || "", seenAt: hit.seenAt || null, ref: hit.ref || null, live: hit.live || null },
  };
  if (hit.html) await s.set(`pdom/${id}`, hit.html);
  await s.setJSON(`pending/${id}`, entry);
  return entry;
}

// A fake detection, so the review queue, the "found" list and the alert can be tried out.
// It goes through the same queue code as a real hit; approving it is refused (see defacements.js).
export const TEST_HOST = "defacement-test.cyberebels.example";
export async function addTestHit(s, reviewUrl) {
  const at = new Date().toISOString();
  const url = `https://${TEST_HOST}/test-${Date.now().toString(36)}.html`;
  const title = "Hacked By Cyberebels-Test | TEST TEAM";
  const html = `<!doctype html><html><head><title>${title}</title></head><body style="background:#000;color:#0f0;font-family:monospace;text-align:center;padding:4em">`
    + `<h1>Hacked By Cyberebels-Test</h1><p>TEST TEAM</p><p>This is a test hit made from the review page at ${at}. It is not a real defacement.</p></body></html>`;
  const hit = { url, title, attacker: "Cyberebels-Test", source: "test", html };
  const entry = await addToQueue(s, hit);
  if (!entry) return { error: "The review queue is full." };
  entry.team = "TEST TEAM";
  await s.setJSON(`pending/${entry.id}`, entry);
  const state = (await s.get("watch/state", { type: "json" })) || { cursor: 0, recent: [] };
  state.recent = [{ url, domain: entry.domain, title, attacker: hit.attacker, source: "test", at }, ...(state.recent || [])].slice(0, 25);
  await s.setJSON("watch/state", state);
  const settings = await s.get("watch/settings", { type: "json" });
  const alerted = await sendAlert(settings, [{ ...hit, html: undefined, domain: entry.domain }], reviewUrl);
  return { entry, alerted };
}

// Live progress for the review page (blob watch/live), written at most every 1.5 s while
// a run is going, plus once at the end.
function liveReporter(s, base) {
  const live = { running: true, startedAt: new Date().toISOString(), phase: "starting", host: null, done: 0, total: 0, ...base };
  let last = 0, writing = null;
  const write = () => (writing = s.setJSON("watch/live", { ...live, updatedAt: new Date().toISOString() }).catch(() => {}).finally(() => { writing = null; }));
  return {
    live,
    update(patch) {
      Object.assign(live, patch);
      if (!writing && Date.now() - last >= 1500) { last = Date.now(); write(); }
    },
    async end(patch) {
      if (writing) await writing;
      Object.assign(live, patch, { running: false, finishedAt: new Date().toISOString() });
      await write();
    },
  };
}

// opts: { budgetMs, crawl (bool), submitScan (fn|undefined), reviewUrl, trigger, urlscanKey }
export async function runWatch(s, opts = {}) {
  const started = Date.now();
  const deadline = started + (opts.budgetMs || 24000);
  const state = (await s.get("watch/state", { type: "json" })) || { cursor: 0, recent: [] };
  const seen = (await s.get("watch/seen", { type: "json" })) || {};
  const run = { at: new Date().toISOString(), urlscan: null, crawl: null, added: 0 };
  const found = [];
  const rep = liveReporter(s, { trigger: opts.trigger || "schedule", budgetMs: opts.budgetMs || 24000 });
  rep.update({ phase: "urlscan" });

  try {
    const u = await urlscanSource(opts.urlscanKey || process.env.URLSCAN_API_KEY);
    run.urlscan = { results: u.results, hits: u.hits.length };
    found.push(...u.hits);
  } catch (e) { run.urlscan = { error: String(e.message || e) }; }

  if (opts.zoneh !== false) {
    rep.update({ phase: "zone-h" });
    try {
      const z = await zonehSource(seen, Math.min(deadline - 3000, Date.now() + 10000));
      run.zoneh = { items: z.items, gov: z.gov, hits: z.hits.length, defaced: z.hits.filter((h) => h.live === "defaced").length };
      found.push(...z.hits);
    } catch (e) { run.zoneh = { error: String(e.message || e) }; }
  }

  const settings = (await s.get("watch/settings", { type: "json" })) || {};
  const extra = parseExtra(settings.extra);
  if (extra.length && Date.now() < deadline - 4000) {
    const extraHits = []; let ok = 0, n = 0;
    rep.update({ phase: "watch list", total: extra.length, done: 0 });
    await pool(extra, 20, async (url) => {
      rep.update({ host: url });
      const r = await checkUrl(url, "watch list"); if (r.ok) ok++; if (r.hit) extraHits.push(r.hit);
      rep.update({ done: ++n });
    }, deadline - 3000);
    run.extra = { checked: extra.length, reachable: ok, hits: extraHits.length };
    found.push(...extraHits);
  }

  if (opts.crawl !== false && Date.now() < deadline - 4000) {
    const list = await loadDomains(s, state);
    const subs = (await s.get("watch/subs", { type: "json" })) || {};
    let discovery = Promise.resolve(null);
    if (list.length && opts.discover !== false) {
      const now = Date.now(); const todo = [];
      let c = (state.subCursor || 0) % list.length;
      for (let n = 0; n < list.length && todo.length < SUB_PER_RUN; n++, c = (c + 1) % list.length) {
        const d = list[c]; const rec = subs[d];
        if (!rec || now - Date.parse(rec.at) > SUB_REFRESH_DAYS * 864e5) todo.push(d);
      }
      state.subCursor = c;
      let okSubs = 0;
      discovery = pool(todo, SUB_CONCURRENCY, async (d) => {
        try { subs[d] = { at: new Date().toISOString(), hosts: await findSubdomains(d, Math.min(14000, Math.max(1000, deadline - 3000 - Date.now()))) }; okSubs++; } catch {}
      }, deadline - 4000).then((n) => ({ tried: n, ok: okSubs }));
    }
    const hosts = [...list];
    for (const d of list) if (subs[d]?.hosts?.length) hosts.push(...subs[d].hosts);
    state.listSize = list.length;
    state.hostCount = hosts.length;
    if (hosts.length) {
      const start = (state.cursor || 0) % hosts.length;
      const slice = hosts.slice(start, start + CHUNK);
      let ok = 0, n = 0, noDns = 0; const crawlHits = [];
      rep.update({ phase: "crawl", total: slice.length, done: 0, start, hostCount: hosts.length });
      // Every request still open at the deadline is cut off, so the run ends on time
      // (Netlify stops a scheduled function at 30 s, and then nothing would be saved).
      const stopCtrl = new AbortController();
      const stopTimer = setTimeout(() => stopCtrl.abort(), Math.max(0, deadline - 2000 - Date.now()));
      const done = await pool(slice, CONCURRENCY, async (h) => {
        rep.update({ host: h });
        if (!(await hostExists(h))) noDns++;
        else { const r = await checkHost(h, "crawl", stopCtrl.signal); if (r.ok) ok++; if (r.hit) crawlHits.push(r.hit); }
        rep.update({ done: ++n, hits: crawlHits.length });
      }, deadline - 2500);
      clearTimeout(stopTimer);
      state.cursor = (start + done) % hosts.length;
      if (state.cursor < start || start + done >= hosts.length) state.passes = (state.passes || 0) + 1;
      run.crawl = { checked: done, reachable: ok, noDns, hits: crawlHits.length, from: slice[0], to: slice[done - 1] };
      found.push(...crawlHits);
    }
    const disc = await discovery;
    if (disc) { run.subdomains = disc; await s.setJSON("watch/subs", subs); state.subsLookedUp = Object.keys(subs).length; }
  }

  // New detections only, within today's cap.
  const fresh = [];
  const budgetKey = `watch/budget/${day()}`;
  let used = Number(await s.get(budgetKey)) || 0;
  for (const h of found) {
    const key = String(h.url || "").replace(/#.*$/, "");
    if (!key || seen[key]) continue;
    seen[key] = run.at;
    if (used >= DAILY_CAP) continue;
    const entry = await addToQueue(s, h, opts.submitScan);
    if (entry) { used++; fresh.push({ ...h, html: undefined, id: entry.id, domain: entry.domain }); }
  }
  if (fresh.length) await s.set(budgetKey, String(used));
  run.added = fresh.length;

  // Forget old URLs so a site defaced again later is reported again.
  const cutoff = Date.now() - SEEN_DAYS * 864e5;
  for (const k of Object.keys(seen)) if (Date.parse(seen[k]) < cutoff) delete seen[k];

  if (fresh.length) {
    run.alerted = await sendAlert(settings, fresh, opts.reviewUrl || "https://cyberebels.com/osint/defacements/review");
  }
  state.lastRun = run;
  state.recent = [...fresh.map(({ url, domain, title, attacker, source }) => ({ url, domain, title, attacker, source, at: run.at })), ...(state.recent || [])].slice(0, 25);
  run.ms = Date.now() - started;
  await s.setJSON("watch/seen", seen);
  await s.setJSON("watch/state", state);
  await rep.end({ phase: "done", added: fresh.length, cursor: state.cursor || 0, hostCount: state.hostCount || state.listSize || 0 });
  return { run, fresh };
}
