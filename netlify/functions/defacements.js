// Defacement Archive API — a zone-h style archive of reported website defacements.
//
//   GET  /api/defacements                     -> approved entries (newest first)
//   GET  /api/defacements?mirror=ID&kind=shot -> stored screenshot (PNG)
//   GET  /api/defacements?mirror=ID&kind=dom  -> stored page copy (HTML, scripts blocked by CSP sandbox)
//   POST /api/defacements  {url, attacker, team, reason}  -> public "notify" (goes to the review queue)
//
// Admin (header x-admin-token = the review password, see ADMIN_HASH below):
//   GET  /api/defacements?admin=pending       -> review queue
//   POST /api/defacements  {action:"approve", id, scan?, force?}   capture mirror + publish
//   POST /api/defacements  {action:"reject", id}                   drop from the queue
//   POST /api/defacements  {action:"delete", id}                   unpublish an approved entry
//   POST /api/defacements  {action:"watch-settings", ntfy, email, extra}  alert settings and custom watch list (extra: sites/URLs, one per line, up to 100) for the gov watch
//   POST /api/defacements  {action:"watch-test"}                   send a test alert
//   POST /api/defacements  {action:"scan-info", id, scan?}         urlscan status of a queue entry's scan + other scans of the site
//   POST /api/defacements  {action:"rescan", id}                   submit a fresh urlscan scan for a queue entry (needs a key)
//   POST /api/defacements  {action:"import", text}                 queue defacements pasted as rows/URLs (e.g. from zone-h's archive)
//   POST /api/defacements  {action:"watch-test-hit"}               put a fake detection in the review queue (+ alert)
//   GET  /api/defacements?admin=live                              live progress of the gov watch (admin)
//   POST /api/defacements  {action:"watch-run"}                    run a short watch pass now
//
//   POST /api/defacements  {action:"urlscan-key", key}             save the urlscan API key ("" clears it)
//   POST /api/defacements  {action:"urlscan-test"}                 check the saved key against urlscan.io
//
// Mirrors come from urlscan.io. With an API key (URLSCAN_API_KEY on Netlify, or saved on the review page), every notify triggers a fresh
// unlisted scan. Without it, approval uses the newest public urlscan scan of the domain
// (or a scan UUID / URL the admin pastes in).
//
// Data lives in Netlify Blobs (store "defacements"): index (approved list), pending/<id>,
// shot/<id> (png), dom/<id> (html).
import { createHash, timingSafeEqual } from "node:crypto";
import { getStore } from "@netlify/blobs";
import { blockedOrigin } from "./_guard.js";
import { runWatch, sendAlert, addTestHit, importList, parseExtra, TOPIC_RE, EMAIL_RE } from "./lib/watch.js";

export const config = {
  path: "/api/defacements",
  rateLimit: { windowSize: 60, windowLimit: 30, aggregateBy: ["ip", "domain"] },
};

const ORIGIN = process.env.SITE_ORIGIN || "*";
const MAX_LIVE = 2000;
const MAX_PENDING = 300;
const DAILY_NOTIFY_CAP = 150;
const MAX_SHOT = 6 * 1024 * 1024;
const MAX_DOM = 2 * 1024 * 1024;
export const REASONS = ["Not stated", "Political", "Patriotism", "Revenge", "Challenge", "For fun", "Other"];

const store = () => getStore({ name: "defacements", consistency: "strong" });

function headers(extra = {}) {
  return {
    "Access-Control-Allow-Origin": ORIGIN,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, x-admin-token",
    ...extra,
  };
}
const json = (status, body, extra) =>
  new Response(JSON.stringify(body), { status, headers: headers({ "Content-Type": "application/json", "Cache-Control": "no-store", ...extra }) });

// ---------- validation ----------
const PRIVATE_HOST = /^(localhost|.*\.local|.*\.internal|.*\.localhost)$/i;
function isPrivateIp(h) {
  const m = h.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (m) {
    const [a, b] = [Number(m[1]), Number(m[2])];
    return a === 10 || a === 127 || a === 0 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || a >= 224;
  }
  return h.includes(":"); // no IPv6 literals
}
export function cleanUrl(raw) {
  if (typeof raw !== "string") return null;
  let s = raw.trim();
  if (!s || s.length > 300) return null;
  if (!/^https?:\/\//i.test(s)) s = "http://" + s;
  let u;
  try { u = new URL(s); } catch { return null; }
  if (!/^https?:$/.test(u.protocol) || u.username || u.password) return null;
  const host = u.hostname.toLowerCase().replace(/\.$/, "").replace(/^\[|\]$/g, "");
  if (!host.includes(".") || PRIVATE_HOST.test(host) || isPrivateIp(host)) return null;
  u.hash = "";
  return { url: u.toString(), domain: host.replace(/^www\./, ""), homepage: u.pathname === "/" && !u.search };
}
const NAME_RE = /^[\p{L}\p{N} ._\-@#!$*+~'|]{1,40}$/u;
export function cleanName(raw, required) {
  const s = typeof raw === "string" ? raw.trim().replace(/\s+/g, " ") : "";
  if (!s) return required ? null : "";
  return NAME_RE.test(s) ? s : null;
}
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const okId = (id) => typeof id === "string" && /^[a-z0-9]{8,20}$/.test(id);

// Review-page password. The DEFACE_ADMIN_TOKEN env var wins if it's set in Netlify.
// Otherwise the password is checked against this SHA-256 hash, so it works with no
// Netlify settings. The password itself is 32 random characters and is never committed.
// To rotate: hash a new random password (sha256, hex) and replace the value below.
const ADMIN_HASH = "fb4b89c9146404a1f7eac07813c215372d466427ec81136761f8f747233a8cc0";
// Review and the gov watch run in the Cloudflare Worker (workers.dev, behind Cloudflare Access),
// not on Netlify: every admin action here is refused. Netlify only serves the public archive.
const ADMIN_ON_NETLIFY = false;
function isAdmin(req) {
  if (!ADMIN_ON_NETLIFY) return false;
  const got = req.headers.get("x-admin-token") || "";
  if (!got || got.length > 200) return false;
  const env = process.env.DEFACE_ADMIN_TOKEN || "";
  const want = env.length >= 12
    ? createHash("sha256").update(env).digest()
    : Buffer.from(ADMIN_HASH, "hex");
  const have = createHash("sha256").update(got).digest();
  return want.length === have.length && timingSafeEqual(want, have);
}

// ---------- urlscan ----------
const US = "https://urlscan.io";
// The urlscan API key comes from the URLSCAN_API_KEY setting on Netlify or, without one, from
// the key saved on the review page (blob secrets/urlscan-key, never sent back to the browser).
const KEY_BLOB = "secrets/urlscan-key";
export const URLSCAN_KEY_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
let usKey = process.env.URLSCAN_API_KEY || "";
let usKeySource = usKey ? "netlify" : "";
export async function loadUrlscanKey(s) {
  if (process.env.URLSCAN_API_KEY) { usKey = process.env.URLSCAN_API_KEY; usKeySource = "netlify"; return usKey; }
  try { usKey = (await s.get(KEY_BLOB, { type: "text" })) || ""; } catch { usKey = ""; }
  usKeySource = usKey ? "saved" : "";
  return usKey;
}
// 401/403 means urlscan doesn't accept the key; anything else (or a network error) is not held against it.
async function checkUrlscanKey(key) {
  try {
    const r = await fetchT(`${US}/user/quotas/`, { headers: { "API-Key": key } }, 8000);
    return !(r.status === 401 || r.status === 403);
  } catch { return true; }
}
function usHeaders() { return usKey ? { "API-Key": usKey } : {}; }
// End-to-end check of the saved key: quotas, a search, and fetching one scan result (needs a key).
async function testUrlscanKey() {
  const out = { key: Boolean(usKey), source: usKeySource };
  const q = await fetchT(`${US}/user/quotas/`, { headers: usHeaders() }, 8000);
  out.quotaStatus = q.status;
  if (q.status === 401 || q.status === 403) return { ...out, accepted: false };
  const d = q.ok ? await q.json().catch(() => ({})) : {};
  const L = d.limits || {};
  const left = (x) => (x?.day ? `${x.day.remaining} of ${x.day.limit}` : null);
  Object.assign(out, { accepted: true, scope: d.scope || null, search: left(L.search), retrieve: left(L.retrieve), scans: left(L.unlisted || L.public) });
  const s = await fetchT(`${US}/api/v1/search/?q=${encodeURIComponent("page.domain:urlscan.io")}&size=1`, { headers: usHeaders() });
  out.searchStatus = s.status;
  const id = s.ok ? ((await s.json().catch(() => ({}))).results || [])[0]?._id : null;
  if (id) { const r = await fetchT(`${US}/api/v1/result/${id}/`, { headers: usHeaders() }); out.resultStatus = r.status; try { await r.body?.cancel(); } catch {} }
  return out;
}
async function fetchT(url, opts = {}, ms = 9000) {
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), ms);
  try { return await fetch(url, { ...opts, signal: ctrl.signal }); } finally { clearTimeout(t); }
}
// Returns { uuid } or { error } (urlscan refuses some URLs up front, e.g. DNS errors or blocked domains).
export async function submitScanDetailed(url) {
  if (!usKey) return { error: "No urlscan API key is set." };
  try {
    const r = await fetchT(`${US}/api/v1/scan/`, {
      method: "POST",
      headers: { ...usHeaders(), "Content-Type": "application/json" },
      body: JSON.stringify({ url, visibility: "unlisted", tags: ["defacement"] }),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok || !d.uuid) return { error: String(d.description || d.message || `urlscan returned ${r.status}`).slice(0, 200) };
    return { uuid: d.uuid };
  } catch (e) { return { error: `Couldn't reach urlscan.io: ${e.message || e}` }; }
}
export async function submitScan(url) { return (await submitScanDetailed(url)).uuid || null; }

// A scan "failed" when urlscan couldn't load the page: no HTTP status and no data received.
const scanFailed = (page, stats) => !page?.status || stats?.dataLength === 0;
// What the review card shows about a scan. state: ok | failed | pending
export async function scanSummary(uuid) {
  let page, stats, task, error = null, state;
  const r = await fetchT(`${US}/api/v1/result/${uuid}/`, { headers: usHeaders() });
  if (r.ok) {
    const d = await r.json();
    ({ page = {}, stats = {}, task = {} } = d);
    const first = (d.data?.requests || [])[0];
    error = first?.response?.failed?.errorText || null;
  } else if (r.status === 401 || r.status === 403 || r.status === 404) {
    // No key (or not finished): the public search knows finished scans.
    const q = await fetchT(`${US}/api/v1/search/?q=${encodeURIComponent(`task.uuid:${uuid}`)}&size=1`, { headers: usHeaders() });
    const x = q.ok ? ((await q.json()).results || [])[0] : null;
    if (!x) return { id: uuid, state: "pending" };
    ({ page = {}, stats = {}, task = {} } = x);
  } else throw new Error(`urlscan result returned ${r.status}`);
  state = scanFailed(page, stats) ? "failed" : "ok";
  return {
    id: uuid, state, error: state === "failed" ? (error || "The site didn't answer urlscan (DNS or network problem, or it blocks scanners).") : null,
    url: page.url || task.url || null, status: page.status || null, title: (page.title || "").slice(0, 200) || null,
    ip: page.ip || null, country: page.country || null, server: page.server || null, time: task.time || null,
  };
}
// Other urlscan scans of the same site, newest first, so an earlier scan that caught the defacement can be used.
export async function otherScans(domain, exclude) {
  const q = `page.domain:"${domain}" OR page.domain:"www.${domain}" OR task.domain:"${domain}"`;
  const r = await fetchT(`${US}/api/v1/search/?q=${encodeURIComponent(q)}&size=12`, { headers: usHeaders() });
  if (!r.ok) return [];
  return ((await r.json()).results || []).filter((x) => x._id !== exclude).slice(0, 8).map((x) => ({
    id: x._id, time: x.task?.time || null, url: x.page?.url || x.task?.url || null,
    status: x.page?.status || null, title: (x.page?.title || "").slice(0, 120) || null,
    failed: scanFailed(x.page, x.stats),
    defaced: /h[a4]ck[e3]d|d[e3]f[a4]c[e3]d|pwn[e3]d|0wn[e3]d/i.test(x.page?.title || ""),
  }));
}
async function latestScan(domain) {
  try {
    const q = `page.domain:"${domain}" OR page.domain:"www.${domain}"`;
    const r = await fetchT(`${US}/api/v1/search/?q=${encodeURIComponent(q)}&size=20`, { headers: usHeaders() });
    if (!r.ok) return null;
    const res = (await r.json()).results || [];
    // Prefer the newest scan that shows the defacement over a later one of the cleaned-up site.
    const hit = res.find((x) => /h[a4]ck[e3]d|d[e3]f[a4]c[e3]d|pwn[e3]d|0wn[e3]d/i.test(x.page?.title || ""));
    return (hit || res[0])?._id || null;
  } catch { return null; }
}
export function scanIdFrom(raw) {
  const m = String(raw || "").match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
  return m ? m[0].toLowerCase() : null;
}
async function fetchShot(url) {
  try {
    const s = await fetchT(url, { headers: usHeaders() }, 12000);
    if (s.ok) { const b = await s.arrayBuffer(); if (b.byteLength > 0 && b.byteLength <= MAX_SHOT) return b; }
  } catch {}
  return null;
}
// urlscan's result and DOM endpoints need an API key (they answer 401/403 without one),
// but its search API and screenshots are public. This rebuilds the capture from those.
async function captureFromSearch(uuid) {
  const q = `task.uuid:${uuid}`;
  const r = await fetchT(`${US}/api/v1/search/?q=${encodeURIComponent(q)}&size=1`, { headers: usHeaders() });
  if (!r.ok) throw new Error(`urlscan search returned ${r.status}`);
  const x = ((await r.json()).results || [])[0];
  if (!x) return null;
  const page = x.page || {}, task = x.task || {};
  if (scanFailed(page, x.stats)) return { failed: true };
  return {
    scannedAt: task.time || null,
    ip: page.ip || null,
    country: page.country || null,
    server: page.server || null,
    network: page.asnname || null,
    title: (page.title || "").slice(0, 200) || null,
    finalUrl: page.url || null,
    shot: await fetchShot(x.screenshot || `${US}/screenshots/${uuid}.png`),
    dom: null,
  };
}
// Fetch the urlscan result plus screenshot + DOM. Returns null while the scan is still running.
async function capture(uuid) {
  const r = await fetchT(`${US}/api/v1/result/${uuid}/`, { headers: usHeaders() });
  if (r.status === 404) return null;
  if (r.status === 401 || r.status === 403) return captureFromSearch(uuid);
  if (!r.ok) throw new Error(`urlscan result returned ${r.status}`);
  const d = await r.json();
  const page = d.page || {};
  const task = d.task || {};
  if (scanFailed(page, d.stats)) return { failed: true };
  const shot = await fetchShot(task.screenshotURL || `${US}/screenshots/${uuid}.png`);
  let dom = null;
  try {
    const h = await fetchT(task.domURL || `${US}/dom/${uuid}/`, { headers: usHeaders() }, 12000);
    if (h.ok) { const t = await h.text(); if (t && t.length <= MAX_DOM) dom = t; }
  } catch {}
  return {
    scannedAt: task.time || null,
    ip: page.ip || null,
    country: page.country || null,
    server: page.server || null,
    network: page.asnname || null,
    title: (page.title || "").slice(0, 200) || null,
    finalUrl: page.url || null,
    shot, dom,
  };
}

// Strip anything that could navigate or phone home from the stored page copy.
export function sanitizeDom(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script\s*>/gi, "")
    .replace(/<script\b[^>]*>/gi, "")
    .replace(/<meta[^>]+http-equiv\s*=\s*["']?refresh[^>]*>/gi, "")
    .replace(/<base\b[^>]*>/gi, "")
    .replace(/<(iframe|frame|frameset|object|embed|applet|form)\b[\s\S]*?(<\/\1\s*>|\/?>)/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");
}

// ---------- index helpers ----------
async function readIndex(s) { return (await s.get("index", { type: "json" })) || []; }
async function writeIndex(s, list) { await s.setJSON("index", list.slice(0, MAX_LIVE)); }

async function spendNotify(s) {
  const key = `budget/${new Date().toISOString().slice(0, 10)}`;
  const used = Number(await s.get(key)) || 0;
  if (used >= DAILY_NOTIFY_CAP) return false;
  await s.set(key, String(used + 1));
  return true;
}

// ---------- handler ----------
export default async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: headers() });
  if (blockedOrigin({ headers: Object.fromEntries(req.headers) })) return json(403, { error: "Forbidden origin." });
  const s = store();
  await loadUrlscanKey(s);
  const q = new URL(req.url).searchParams;

  try {
    if (req.method === "GET") {
      const mirror = q.get("mirror");
      if (mirror) {
        if (!okId(mirror)) return json(400, { error: "Bad id." });
        if (q.get("kind") === "dom") {
          const html = await s.get(`dom/${mirror}`, { type: "text" });
          if (!html) return json(404, { error: "No page copy stored." });
          return new Response(html, {
            status: 200,
            headers: headers({
              "Content-Type": "text/html; charset=utf-8",
              "Content-Security-Policy": "sandbox; default-src 'none'; img-src * data:; style-src * 'unsafe-inline'; font-src * data:; media-src 'none'; frame-ancestors 'self'",
              "X-Content-Type-Options": "nosniff",
              "Referrer-Policy": "no-referrer",
              "X-Robots-Tag": "noindex, nofollow",
              "Cache-Control": "public, max-age=86400",
            }),
          });
        }
        const png = await s.get(`shot/${mirror}`, { type: "arrayBuffer" });
        if (!png) return json(404, { error: "No screenshot stored." });
        return new Response(png, { status: 200, headers: headers({ "Content-Type": "image/png", "X-Content-Type-Options": "nosniff", "X-Robots-Tag": "noindex", "Cache-Control": "public, max-age=604800, immutable" }) });
      }

      if (q.get("admin") === "live") {
        if (!isAdmin(req)) return json(401, { error: "Wrong or missing admin token." });
        const [live, st] = await Promise.all([s.get("watch/live", { type: "json" }), s.get("watch/state", { type: "json" })]);
        return json(200, { live: live || null, cursor: st?.cursor || 0, hostCount: st?.hostCount || st?.listSize || 0, passes: st?.passes || 0 }, { "Cache-Control": "no-store" });
      }
      if (q.get("admin") === "pending") {
        if (!isAdmin(req)) return json(401, { error: "Wrong or missing admin token." });
        const { blobs } = await s.list({ prefix: "pending/" });
        const items = (await Promise.all(blobs.map((b) => s.get(b.key, { type: "json" })))).filter(Boolean);
        items.sort((a, b) => (b.submittedAt || "").localeCompare(a.submittedAt || ""));
        const [watch, watchSettings] = await Promise.all([s.get("watch/state", { type: "json" }), s.get("watch/settings", { type: "json" })]);
        return json(200, { items, urlscanKey: Boolean(usKey), urlscanKeySource: usKeySource, watch: watch || null, watchSettings: watchSettings || {} });
      }

      const items = await readIndex(s);
      return json(200, { items, total: items.length }, { "Cache-Control": "public, max-age=60" });
    }

    if (req.method !== "POST") return json(405, { error: "Method not allowed." });
    let body;
    try { body = await req.json(); } catch { return json(400, { error: "Send JSON." }); }
    if (!body || typeof body !== "object") return json(400, { error: "Send JSON." });

    // ----- admin actions -----
    if (body.action) {
      if (!isAdmin(req)) return json(401, { error: "Wrong or missing admin token." });

      // ----- gov watch -----
      const reviewUrl = `${process.env.SITE_ORIGIN || process.env.URL || new URL(req.url).origin}/osint/defacements/review`;
      if (body.action === "watch-settings") {
        const ntfy = typeof body.ntfy === "string" ? body.ntfy.trim() : "";
        const email = typeof body.email === "string" ? body.email.trim() : "";
        if (ntfy && !TOPIC_RE.test(ntfy)) return json(400, { error: "The topic must be 12 to 64 letters, numbers, - or _." });
        if (email && !EMAIL_RE.test(email)) return json(400, { error: "That email address doesn't look right." });
        if (email && !ntfy) return json(400, { error: "Email alerts are sent through ntfy, so a topic is needed too." });
        const extra = parseExtra(typeof body.extra === "string" || Array.isArray(body.extra) ? body.extra : "");
        await s.setJSON("watch/settings", { ntfy, email, extra });
        return json(200, { ok: true, extra });
      }
      if (body.action === "urlscan-test") {
        if (!usKey) return json(400, { error: "No urlscan key is set. Paste one and press Save key." });
        try { return json(200, { ok: true, test: await testUrlscanKey() }); }
        catch (e) { return json(502, { error: `Couldn't reach urlscan.io: ${e.message || e}` }); }
      }
      if (body.action === "urlscan-key") {
        const key = typeof body.key === "string" ? body.key.trim() : "";
        if (!key) { await s.delete(KEY_BLOB); await loadUrlscanKey(s); return json(200, { ok: true, urlscanKey: Boolean(usKey), urlscanKeySource: usKeySource }); }
        if (!URLSCAN_KEY_RE.test(key)) return json(400, { error: "A urlscan API key looks like xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx." });
        if (!(await checkUrlscanKey(key))) return json(400, { error: "urlscan.io didn't accept that key." });
        await s.set(KEY_BLOB, key);
        await loadUrlscanKey(s);
        return json(200, { ok: true, urlscanKey: true, urlscanKeySource: usKeySource });
      }
      if (body.action === "scan-info") {
        const entry = okId(body.id) ? await s.get(`pending/${body.id}`, { type: "json" }) : null;
        if (!entry) return json(404, { error: "Not in the review queue." });
        const scan = scanIdFrom(body.scan) || entry.scanId;
        try {
          const [summary, others] = await Promise.all([scan ? scanSummary(scan) : null, otherScans(entry.domain, scan)]);
          return json(200, { ok: true, scan: summary, others, scanError: entry.scanError || null, keySet: Boolean(usKey) });
        } catch (e) { return json(502, { error: String(e.message || e) }); }
      }
      if (body.action === "rescan") {
        const entry = okId(body.id) ? await s.get(`pending/${body.id}`, { type: "json" }) : null;
        if (!entry) return json(404, { error: "Not in the review queue." });
        const sc = await submitScanDetailed(entry.url);
        if (sc.error) { entry.scanError = sc.error; await s.setJSON(`pending/${entry.id}`, entry); return json(400, { error: `urlscan refused the scan: ${sc.error}` }); }
        entry.scanId = sc.uuid; delete entry.scanError;
        await s.setJSON(`pending/${entry.id}`, entry);
        return json(200, { ok: true, scanId: sc.uuid });
      }
      if (body.action === "import") {
        if (typeof body.text !== "string" || !body.text.trim()) return json(400, { error: "Paste some rows or URLs first." });
        if (body.text.length > 100000) return json(400, { error: "That's too long. Paste at most a few hundred rows at a time." });
        const r = await importList(s, body.text, { submitScan, budgetMs: 7000 });
        return json(200, { ok: true, ...r });
      }
      if (body.action === "watch-test-hit") {
        const r = await addTestHit(s, reviewUrl);
        if (r.error) return json(409, { error: r.error });
        return json(200, { ok: true, id: r.entry.id, url: r.entry.url, alerted: r.alerted });
      }
      if (body.action === "watch-test") {
        const settings = await s.get("watch/settings", { type: "json" });
        if (!settings?.ntfy) return json(400, { error: "Save a topic first." });
        const ok = await sendAlert(settings, [{ url: "https://example.gov/test", domain: "example.gov", title: "Test alert from the Defacement Archive", attacker: "nobody", source: "test" }], reviewUrl);
        return ok ? json(200, { ok: true }) : json(502, { error: "ntfy.sh didn't accept the alert. Try again in a minute." });
      }
      if (body.action === "watch-run") {
        const { run } = await runWatch(s, { budgetMs: 6500, submitScan, reviewUrl, trigger: "run now", urlscanKey: usKey });
        return json(200, { ok: true, run });
      }

      if (!okId(body.id)) return json(400, { error: "Bad id." });

      if (body.action === "reject") {
        await Promise.all([s.delete(`pending/${body.id}`), s.delete(`pdom/${body.id}`)]);
        return json(200, { ok: true });
      }

      if (body.action === "delete") {
        const list = await readIndex(s);
        await writeIndex(s, list.filter((e) => e.id !== body.id));
        await Promise.all([s.delete(`shot/${body.id}`), s.delete(`dom/${body.id}`)]);
        return json(200, { ok: true });
      }

      if (body.action === "approve") {
        const entry = await s.get(`pending/${body.id}`, { type: "json" });
        if (!entry) return json(404, { error: "Not in the review queue." });
        if (entry.auto?.source === "test") return json(400, { error: "This is a test hit, so it can't be published. Press Reject to remove it." });
        // zone-h / imported reports name an exact URL that's usually gone by now, so a scan of
        // some other page of the domain would be the wrong picture: only use one that was pasted or taken at the time.
        const reported = entry.auto?.source === "zone-h" || entry.auto?.source === "import";
        const scan = scanIdFrom(body.scan) || entry.scanId || (reported ? null : await latestScan(entry.domain));
        const own = await s.get(`pdom/${entry.id}`, { type: "text" }); // page copy saved by the gov watch crawl
        let cap = null;
        if (scan) {
          try { cap = await capture(scan); } catch (e) { if (!body.force) return json(502, { error: String(e.message || e) }); }
          if (!cap && !body.force) return json(202, { error: "The urlscan.io capture isn't finished yet. Try again in a minute.", scan });
          if (cap?.failed) {
            if (!body.force && !own) return json(409, { error: "That urlscan scan couldn't load the page, so it has nothing to mirror. Use an earlier scan from the list, press Rescan, or Publish without mirror.", scan });
            cap = null;
          }
        } else if (!body.force && !own) {
          return json(404, { error: "No urlscan.io capture found for this domain. Paste a scan link, or publish without a mirror." });
        }
        const live = {
          id: entry.id, url: entry.url, domain: entry.domain, homepage: entry.homepage,
          attacker: cleanName(body.attacker, false) || entry.attacker,
          team: cleanName(body.team, false) ?? entry.team,
          reason: REASONS.includes(body.reason) ? body.reason : entry.reason,
          submittedAt: entry.submittedAt, approvedAt: new Date().toISOString(),
          scanId: cap ? scan : null, scannedAt: cap?.scannedAt || null, ref: entry.auto?.ref || null,
          ip: cap?.ip || null, country: cap?.country || null, server: cap?.server || null,
          network: cap?.network || null, title: cap?.title || entry.auto?.title || null,
          mirror: { shot: Boolean(cap?.shot), dom: Boolean(cap?.dom || own) },
        };
        if (!cap?.dom && own) cap = { ...(cap || {}), dom: own };
        if (cap?.shot) await s.set(`shot/${entry.id}`, cap.shot);
        if (cap?.dom) await s.set(`dom/${entry.id}`, sanitizeDom(cap.dom));
        const list = await readIndex(s);
        await writeIndex(s, [live, ...list.filter((e) => e.id !== live.id)]);
        await Promise.all([s.delete(`pending/${entry.id}`), s.delete(`pdom/${entry.id}`)]);
        return json(200, { ok: true, item: live });
      }
      return json(400, { error: "Unknown action." });
    }

    // ----- public notify -----
    if (body.website) return json(200, { ok: true }); // honeypot field: bots fill it, people never see it
    const u = cleanUrl(body.url);
    if (!u) return json(400, { error: "Enter a full public website address, like http://example.com/." });
    const attacker = cleanName(body.attacker, true);
    if (!attacker) return json(400, { error: "Enter the attacker or notifier name (1 to 40 letters, numbers or simple symbols)." });
    const team = cleanName(body.team, false);
    if (team === null) return json(400, { error: "The team name has characters we can't accept." });
    const reason = REASONS.includes(body.reason) ? body.reason : "Not stated";

    const { blobs } = await s.list({ prefix: "pending/" });
    if (blobs.length >= MAX_PENDING) return json(429, { error: "The review queue is full right now. Try again later." });
    const pending = (await Promise.all(blobs.map((b) => s.get(b.key, { type: "json" })))).filter(Boolean);
    if (pending.some((p) => p.url === u.url)) return json(200, { ok: true, duplicate: true });
    if (!(await spendNotify(s))) return json(429, { error: "We've hit today's limit for new reports. Try again tomorrow." });

    const entry = {
      id: newId(), ...u, attacker, team, reason,
      submittedAt: new Date().toISOString(),
    };
    if (usKey) { const sc = await submitScanDetailed(u.url); entry.scanId = sc.uuid || null; if (sc.error) entry.scanError = sc.error; }
    else entry.scanId = null;
    await s.setJSON(`pending/${entry.id}`, entry);
    return json(200, { ok: true, id: entry.id });
  } catch (e) {
    return json(500, { error: "Something went wrong on our side." });
  }
};
