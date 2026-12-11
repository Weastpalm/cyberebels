// Client helpers for the Defacement Archive (/osint/defacements).
// The API is netlify/functions/defacements.js, served at /api/defacements.
export const API = "/api/defacements";
export const REASONS = ["Not stated", "Political", "Patriotism", "Revenge", "Challenge", "For fun", "Other"];
export const PAGE_SIZE = 25;

export const shotUrl = (id) => `${API}?mirror=${encodeURIComponent(id)}&kind=shot`;
export const domUrl = (id) => `${API}?mirror=${encodeURIComponent(id)}&kind=dom`;

async function call(path, opts = {}) {
  let res;
  try { res = await fetch(path, opts); } catch { return { error: "Couldn't reach the archive. Check your connection and try again." }; }
  let data = null;
  try { data = await res.json(); } catch {}
  if (!data) return { error: `The archive returned ${res.status}.` };
  return { status: res.status, ...data };
}

export const listDefacements = () => call(API);
export const notifyDefacement = (body) =>
  call(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
export const adminPending = (token) => call(`${API}?admin=pending`, { headers: { "x-admin-token": token } });
export const adminLive = (token) => call(`${API}?admin=live`, { headers: { "x-admin-token": token } });
export const adminAction = (token, body) =>
  call(API, { method: "POST", headers: { "Content-Type": "application/json", "x-admin-token": token }, body: JSON.stringify(body) });

// "US" -> 🇺🇸
export function flag(cc) {
  if (!cc || !/^[A-Za-z]{2}$/.test(cc)) return "";
  return String.fromCodePoint(...cc.toUpperCase().split("").map((c) => 0x1f1a5 + c.charCodeAt(0)));
}
export function countryName(cc) {
  if (!cc) return "Unknown";
  try { return new Intl.DisplayNames(["en"], { type: "region" }).of(cc.toUpperCase()) || cc; } catch { return cc; }
}
export function fmtDate(iso, withTime = true) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d)) return "—";
  const date = d.toISOString().slice(0, 10);
  return withTime ? `${date} ${d.toISOString().slice(11, 16)} UTC` : date;
}
// Show a domain without making it a live link: example[.]com
export const defang = (s) => String(s || "").replace(/\./g, "[.]");

// Mass defacement = more than one archived site on the same server IP.
export function ipCounts(items) {
  const m = new Map();
  for (const e of items) if (e.ip) m.set(e.ip, (m.get(e.ip) || 0) + 1);
  return m;
}

export function topBy(items, key, n = 10) {
  const m = new Map();
  for (const e of items) { const k = e[key]; if (k) m.set(k, (m.get(k) || 0) + 1); }
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, n);
}
