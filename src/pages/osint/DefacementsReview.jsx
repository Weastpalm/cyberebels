import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../../components/Seo.jsx";
import { adminPending, adminAction, adminLive, listDefacements, REASONS, fmtDate, defang } from "../../lib/defacements.js";

const TOKEN_KEY = "deface-admin-token";

const scanLink = (id) => `https://urlscan.io/result/${id}/`;

// The urlscan result for a queue entry: did the page load, what it showed, the screenshot,
// and the site's other scans (an earlier one may have caught the defacement before it was cleaned up).
function ScanPanel({ token, p, scanId, onUse }) {
  const [info, setInfo] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let stop = false, timer;
    setErr("");
    const t0 = setTimeout(async () => {
      const r = await adminAction(token, { action: "scan-info", id: p.id, scan: scanId || "" });
      if (stop) return;
      if (!r.ok) { setErr(r.error || "Couldn't ask urlscan.io."); return; }
      setInfo(r);
      if (r.scan?.state === "pending" && tick < 18) timer = setTimeout(() => setTick((n) => n + 1), 10000);
    }, 500);
    return () => { stop = true; clearTimeout(t0); clearTimeout(timer); };
  }, [token, p.id, scanId, tick]);

  async function rescan() {
    setBusy(true); setErr("");
    const r = await adminAction(token, { action: "rescan", id: p.id });
    setBusy(false);
    if (!r.ok) return setErr(r.error || "Rescan failed.");
    setTick(0); onUse(r.scanId);
  }

  const sc = info?.scan && info.scan.id === scanId ? info.scan : null;
  return (
    <div className="mt-3 rounded border border-line/60 p-3 font-mono text-xs">
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="mono-label">urlscan result</span>
        {scanId && <a href={scanLink(scanId)} target="_blank" rel="noopener noreferrer" className="link-accent">open on urlscan.io ↗</a>}
        <button type="button" disabled={busy || info?.keySet === false} onClick={rescan} title={info?.keySet === false ? "Needs a urlscan API key" : "Submit a fresh scan of this URL"} className="btn-ghost ml-auto px-2 py-1 text-[11px]">{busy ? "Submitting…" : "Rescan"}</button>
      </div>
      {info?.scanError && !scanId && <p className="mt-2 text-danger">urlscan refused the scan when this was reported: {info.scanError}</p>}
      {!scanId ? <p className="mt-2 text-faint">No scan attached.{info?.others?.length ? " Pick one of the site's scans below, or press Rescan." : " Press Rescan to scan it now."}</p>
        : !sc ? <p className="mt-2 text-faint">{err ? "" : "Asking urlscan.io…"}</p>
        : sc.state === "pending" ? <p className="mt-2 text-muted">urlscan is still scanning (or the scan isn't public yet). Checking again every 10 s…</p>
        : sc.state === "failed" ? <p className="mt-2 text-danger">The page didn't load in this scan{sc.time ? ` (${fmtDate(sc.time)})` : ""}: {sc.error} It has nothing to mirror. Use an earlier scan below, press Rescan, or Publish without mirror.</p>
        : <p className="mt-2 text-muted">
            Loaded {sc.time ? fmtDate(sc.time) : ""} · HTTP {sc.status}{sc.title ? <> · <span className="text-ink">{sc.title}</span></> : null}
            {sc.ip ? ` · ${sc.ip}` : ""}{sc.country ? ` · ${sc.country}` : ""}{sc.server ? ` · ${sc.server}` : ""}
          </p>}
      {err && <p className="mt-2 text-danger">{err}</p>}
      {sc?.state === "ok" && (
        <a key={scanId} href={scanLink(scanId)} target="_blank" rel="noopener noreferrer" className="mt-2 block overflow-hidden rounded border border-line/60 bg-black">
          <img src={`https://urlscan.io/screenshots/${scanId}.png`} alt={`urlscan.io screenshot of ${p.domain}`} loading="lazy" referrerPolicy="no-referrer"
            className="block max-h-[28rem] w-full object-contain object-top" onError={(e) => { e.currentTarget.parentElement.style.display = "none"; }} />
        </a>
      )}
      {info?.others?.length > 0 && (
        <div className="mt-3">
          <p className="text-faint">Other urlscan scans of this site:</p>
          <div className="mt-1 divide-y divide-line/60">
            {info.others.map((o) => (
              <div key={o.id} className="flex flex-wrap items-center gap-2 py-1">
                <span className="text-faint">{o.time ? fmtDate(o.time) : "?"}</span>
                <span className={o.failed ? "text-danger" : o.defaced ? "text-warn" : "text-muted"}>{o.failed ? "didn't load" : `HTTP ${o.status}`}</span>
                <span className="min-w-0 flex-1 truncate text-ink" title={o.url || ""}>{o.title || o.url || ""}</span>
                {o.defaced && <span className="chip border-warn/50 text-warn">looks defaced</span>}
                <a href={scanLink(o.id)} target="_blank" rel="noopener noreferrer" className="link-accent">view ↗</a>
                <button type="button" disabled={o.id === scanId} onClick={() => onUse(o.id)} className="btn-ghost px-2 py-0.5 text-[11px]">{o.id === scanId ? "in use" : "Use"}</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function PendingCard({ p, token, onDone }) {
  const [f, setF] = useState({ attacker: p.attacker, team: p.team || "", reason: p.reason || "Not stated", scan: p.scanId ? `https://urlscan.io/result/${p.scanId}/` : "" });
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  // Screenshot of the scan in the link box (urlscan serves screenshots publicly).
  const shotId = (String(f.scan).match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i) || [])[0]?.toLowerCase() || null;

  async function act(action, extra = {}) {
    setBusy(true); setMsg(null);
    const r = await adminAction(token, { action, id: p.id, ...f, ...extra });
    setBusy(false);
    if (r.ok) onDone(p.id);
    else setMsg({ text: r.error || "Failed.", scan: r.scan });
  }

  return (
    <div className="panel p-5">
      <div className="flex flex-wrap items-baseline gap-2">
        <p className="break-all font-mono text-base font-bold text-ink">{defang(p.url)}</p>
        {p.homepage && <span className="chip border-brand/50 text-brand">homepage</span>}
        {p.auto?.source === "test"
          ? <span className="chip border-danger/50 text-danger">test hit · not real</span>
          : p.auto && <span className="chip border-warn/50 text-warn">auto-detected · {p.auto.source}</span>}
        <span className="ml-auto font-mono text-xs text-faint">reported {fmtDate(p.submittedAt)}</span>
      </div>
      {p.auto?.title && <p className="mt-1 break-all font-mono text-xs text-muted">Page title: {p.auto.title}</p>}
      {(p.auto?.ref || p.auto?.live) && (
        <p className="mt-1 font-mono text-xs text-faint">
          {p.auto.seenAt && <>Reported {fmtDate(p.auto.seenAt, false)}. </>}
          {p.auto.live && <>Live check: <span className={p.auto.live === "defaced" ? "text-danger" : "text-muted"}>{p.auto.live === "defaced" ? "still defaced (copy saved)" : p.auto.live}</span>. </>}
          {p.auto.ref && /^https:\/\/www\.zone-h\.org\//.test(p.auto.ref) && <a href={p.auto.ref} target="_blank" rel="noopener noreferrer" className="link-accent">zone-h mirror ↗</a>}
        </p>
      )}
      <p className="mt-1 font-mono text-xs text-faint">
        {p.scanId
          ? <>Fresh scan: <a href={`https://urlscan.io/result/${p.scanId}/`} target="_blank" rel="noopener noreferrer" className="link-accent">check it on urlscan.io ↗</a></>
          : p.auto?.source === "test"
          ? <>Test hit made from the gov watch panel. It can't be published; press Reject to remove it.</>
          : (p.auto?.source === "zone-h" || p.auto?.source === "import") && p.auto?.live !== "defaced"
          ? <>The page was already cleaned up when checked, so there's no capture. Compare with the zone-h mirror, then use Publish without mirror, or paste a urlscan link if one exists.</>
          : p.auto?.source === "crawl" || p.auto?.live === "defaced"
          ? <>The crawler saved a copy of the page; approving publishes it as the mirror. <a href={`https://urlscan.io/search/#page.domain:${encodeURIComponent(p.domain)}`} target="_blank" rel="noopener noreferrer" className="link-accent">urlscan scans ↗</a></>
          : <>No fresh scan (no urlscan key). <a href={`https://urlscan.io/search/#page.domain:${encodeURIComponent(p.domain)}`} target="_blank" rel="noopener noreferrer" className="link-accent">Look at existing scans ↗</a></>}
      </p>
      {p.auto?.source !== "test" && <ScanPanel token={token} p={p} scanId={shotId} onUse={(id) => setF((x) => ({ ...x, scan: scanLink(id) }))} />}
      <div className="mt-3 grid gap-2 sm:grid-cols-4">
        <input className="field py-2" value={f.attacker} onChange={set("attacker")} aria-label="Attacker" />
        <input className="field py-2" value={f.team} onChange={set("team")} placeholder="Team" aria-label="Team" />
        <select className="field py-2" value={f.reason} onChange={set("reason")} aria-label="Reason">{REASONS.map((r) => <option key={r}>{r}</option>)}</select>
        <input className="field py-2" value={f.scan} onChange={set("scan")} placeholder="urlscan link (optional)" aria-label="urlscan scan link" />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <button disabled={busy} onClick={() => act("approve")} className="btn-primary px-3 py-2 text-xs">{busy ? "Working…" : "Approve + capture mirror"}</button>
        <button disabled={busy} onClick={() => act("approve", { force: true })} className="btn-ghost px-3 py-2 text-xs">Publish without mirror</button>
        <button disabled={busy} onClick={() => act("reject")} className="btn-ghost px-3 py-2 text-xs hover:border-danger hover:text-danger">Reject</button>
      </div>
      {msg && <p className="mt-2 font-mono text-xs text-warn">{msg.text}</p>}
      <p className="mt-2 text-xs text-faint">Before approving, open the scan and confirm the page is really defaced and the name matches what's signed on it.</p>
    </div>
  );
}

function randomTopic() {
  const a = new Uint8Array(12);
  crypto.getRandomValues(a);
  return "cyberebels-" + Array.from(a, (b) => b.toString(36).padStart(2, "0")).join("").slice(0, 20);
}

function Bar({ value, className = "" }) {
  const v = Math.max(0, Math.min(100, value || 0));
  return (
    <div className={"h-2 w-full overflow-hidden rounded bg-line/50 " + className} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(v)}>
      <div className="h-full rounded bg-brand transition-[width] duration-500" style={{ width: `${v}%` }} />
    </div>
  );
}

// Next scheduled run: the cron is "0 * * * *" (UTC), on the hour.
function nextRun(now = new Date()) {
  const d = new Date(now); d.setUTCMinutes(0, 0, 0);
  d.setUTCHours(d.getUTCHours() + 1);
  return d;
}
const PHASES = { starting: "Starting", urlscan: "Searching urlscan.io", "zone-h": "Reading the zone-h feed", "watch list": "Checking the watch list", crawl: "Crawling", done: "Finished" };

// Live view of the gov watch: polls every 1.5 s while a run is going, every 15 s otherwise.
function WatchProgress({ token, watch, fast }) {
  const [d, setD] = useState(null);
  const running = Boolean(d?.live?.running && Date.now() - Date.parse(d.live.updatedAt) < 20000);
  useEffect(() => {
    let stop = false, timer;
    const tick = async () => {
      const r = await adminLive(token);
      if (stop) return;
      if (!r.error) setD(r);
      const live = !r.error && r.live?.running && Date.now() - Date.parse(r.live.updatedAt) < 20000;
      timer = setTimeout(tick, live || fast ? 1500 : 15000);
    };
    tick();
    return () => { stop = true; clearTimeout(timer); };
  }, [token, fast]);

  const L = d?.live;
  const hostCount = (running ? L?.hostCount : d?.hostCount) || watch?.hostCount || watch?.listSize || 0;
  const cursor = running && L?.phase === "crawl" ? (L.start || 0) + (L.done || 0) : (d?.cursor ?? watch?.cursor ?? 0);
  const pass = hostCount ? (Math.min(cursor, hostCount) / hostCount) * 100 : 0;
  const runPct = L?.total ? (L.done / L.total) * 100 : 0;
  const elapsed = running ? Math.max(0, (Date.now() - Date.parse(L.startedAt)) / 1000) : 0;

  return (
    <div className="mt-4 rounded border border-line/60 p-3 font-mono text-xs">
      <div className="flex flex-wrap items-baseline gap-2">
        <span className={running ? "text-brand" : "text-faint"}>{running ? "● Running" : "○ Idle"}</span>
        {running
          ? <span className="text-muted">{PHASES[L.phase] || L.phase} · {L.trigger} · {elapsed.toFixed(0)}s of {Math.round((L.budgetMs || 24000) / 1000)}s</span>
          : <span className="text-faint">
              {L?.finishedAt ? <>Last run finished {fmtDate(L.finishedAt)}{L.trigger ? ` (${L.trigger})` : ""}. </> : null}
              Next scheduled run {fmtDate(nextRun().toISOString())}.
            </span>}
      </div>
      {running && (
        <div className="mt-2">
          <div className="flex flex-wrap justify-between gap-2 text-faint">
            <span>This run{L.total ? `: ${L.done.toLocaleString()} / ${L.total.toLocaleString()}` : ""}{L.hits ? ` · ${L.hits} hit(s)` : ""}</span>
            <span>{runPct.toFixed(0)}%</span>
          </div>
          <Bar value={runPct} className="mt-1" />
          <p className="mt-2 truncate text-muted">Now scanning: <span className="text-ink">{L.host || "…"}</span></p>
        </div>
      )}
      <div className="mt-3">
        <div className="flex flex-wrap justify-between gap-2 text-faint">
          <span>Full pass: {Math.min(cursor, hostCount).toLocaleString()} / {hostCount.toLocaleString()} hosts · passes done {d?.passes ?? watch?.passes ?? 0}</span>
          <span>{pass.toFixed(1)}%</span>
        </div>
        <Bar value={pass} className="mt-1" />
      </div>
    </div>
  );
}

// The key goes to the site's own storage and is never shown again; the page only learns whether one is set.
function UrlscanKeyForm({ token, keySet, source, onSaved }) {
  const [key, setKey] = useState("");
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState("");
  async function save(value) {
    setBusy(value ? "save" : "remove"); setMsg(null);
    const r = await adminAction(token, { action: "urlscan-key", key: value });
    setBusy("");
    if (!r.ok) return setMsg({ bad: true, text: r.error || "Failed." });
    setKey("");
    setMsg({ text: value ? "Saved. urlscan.io accepted the key." : "Key removed." });
    onSaved();
  }
  async function test() {
    setBusy("test"); setMsg(null);
    const r = await adminAction(token, { action: "urlscan-test" });
    setBusy("");
    if (!r.ok) return setMsg({ bad: true, text: r.error || "Failed." });
    const t = r.test || {};
    if (!t.accepted) return setMsg({ bad: true, text: `urlscan.io rejected the key (HTTP ${t.quotaStatus}). Paste a new one.` });
    const parts = [`Key works (${t.scope === "user" ? "your account" : t.scope || "?"} limits)`];
    if (t.search) parts.push(`searches left today ${t.search}`);
    if (t.retrieve) parts.push(`result downloads left ${t.retrieve}`);
    if (t.scans) parts.push(`scans left ${t.scans}`);
    parts.push(t.resultStatus === 200 ? "full scan results: OK" : `full scan results: HTTP ${t.resultStatus ?? "?"}`);
    setMsg({ bad: t.resultStatus !== 200, text: parts.join(" · ") });
  }
  return (
    <div className="panel mt-6 p-5">
      <p className="mono-label">// urlscan.io API key</p>
      <p className="mt-2 text-sm text-muted">
        {keySet
          ? source === "netlify" ? "Set in the site's Netlify settings (URLSCAN_API_KEY)." : "Saved. Approvals get full urlscan captures (screenshot + page copy), and new reports get a fresh scan."
          : "Not set. Without a key, approvals use urlscan's public screenshot only."}
      </p>
      {source !== "netlify" && (
        <form className="mt-3 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); if (key.trim()) save(key.trim()); }}>
          <input type="password" autoComplete="off" spellCheck={false} className="field max-w-sm py-2 font-mono text-xs" value={key} onChange={(e) => setKey(e.target.value)} placeholder={keySet ? "paste a new key to replace it" : "paste your urlscan API key"} aria-label="urlscan API key" />
          <button disabled={!!busy || !key.trim()} className="btn-primary px-3 py-2 text-xs">{busy === "save" ? "Checking…" : "Save key"}</button>
          {keySet && <button type="button" disabled={!!busy} onClick={() => save("")} className="btn-ghost px-3 py-2 text-xs hover:border-danger hover:text-danger">Remove</button>}
        </form>
      )}
      {keySet && (
        <button type="button" disabled={!!busy} onClick={test} className="btn-ghost mt-2 px-3 py-2 text-xs">{busy === "test" ? "Testing…" : "Test urlscan key"}</button>
      )}
      {msg && <p className={`mt-2 font-mono text-xs ${msg.bad ? "text-danger" : "text-brand"}`}>{msg.text}</p>}
      <p className="mt-2 text-xs text-faint">Get a key from your urlscan.io account under Settings &amp; API. It's stored on the site's server, never in the code, and isn't shown on this page again.</p>
    </div>
  );
}

function ImportPanel({ token, onDone }) {
  const [text, setText] = useState("");
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  async function go(e) {
    e.preventDefault(); setBusy(true); setMsg(null);
    const r = await adminAction(token, { action: "import", text });
    setBusy(false);
    if (!r.ok) return setMsg({ bad: true, text: r.error || "Failed." });
    const live = r.added.filter((a) => a.live === "defaced").length;
    const lines = [`Added ${r.added.length} to the queue (${live} still defaced, copy saved).`];
    if (r.known.length) lines.push(`${r.known.length} already in the queue or archive.`);
    if (r.truncated.length) lines.push(`${r.truncated.length} skipped because the URL was cut short with "...": ${r.truncated.join(", ")}. Open the mirror on zone-h and paste the full URL.`);
    setMsg({ text: lines.join(" ") });
    if (r.added.length) { setText(""); onDone(); }
  }
  return (
    <form className="panel mt-6 p-5" onSubmit={go}>
      <p className="mono-label">// import reported defacements</p>
      <p className="mt-2 text-sm text-muted">
        Paste rows copied from zone-h's archive (or any list of URLs, one per line). Each URL is checked live: if it's still
        defaced a copy is saved, otherwise it's queued as reported. Notifier and date are taken from zone-h rows.
      </p>
      <textarea className="field mt-3 h-32 py-2 font-mono text-xs" value={text} onChange={(e) => setText(e.target.value)}
        placeholder={"2026/12/10\tmagelang6etar\t\tM\t\tUnited States\t\tallowances.state.gov/m6.txt\tWin 2016\tmirror\nhttps://example.gov/hacked.html"} />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button disabled={busy || !text.trim()} className="btn-primary px-3 py-2 text-xs">{busy ? "Checking…" : "Import"}</button>
        {msg && <p className={`font-mono text-xs ${msg.bad ? "text-danger" : "text-brand"}`}>{msg.text}</p>}
      </div>
    </form>
  );
}

function WatchPanel({ token, watch, settings, onRan }) {
  const extraText = (settings?.extra || []).join("\n");
  const [f, setF] = useState({ ntfy: settings?.ntfy || "", email: settings?.email || "", extra: extraText });
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState("");
  useEffect(() => { setF({ ntfy: settings?.ntfy || "", email: settings?.email || "", extra: extraText }); }, [settings?.ntfy, settings?.email, extraText]);

  async function act(action, extra = {}) {
    setBusy(action); setMsg(null);
    const r = await adminAction(token, { action, ...extra });
    setBusy("");
    if (!r.ok) return setMsg({ bad: true, text: r.error || "Failed." });
    if (action === "watch-settings") {
      setMsg({ text: `Saved. ${r.extra?.length ?? 0} site(s) on the watch list.` });
      onRan();
    }
    if (action === "watch-test") setMsg({ text: "Test alert sent. It should show up within a few seconds." });
    if (action === "watch-test-hit") {
      setMsg({ text: `Test hit added to the queue below${r.alerted ? " and an alert was sent" : settings?.ntfy ? " (the alert didn't go through)" : " (save an ntfy topic to get an alert too)"}. Press Reject on it when you're done.` });
      onRan();
    }
    if (action === "watch-run") {
      const u = r.run?.urlscan, c = r.run?.crawl, x = r.run?.extra, z = r.run?.zoneh;
      setMsg({ text: `Done: urlscan ${u?.error ? "failed (" + u.error + ")" : `${u?.hits ?? 0} gov hit(s)`}, crawled ${c?.checked ?? 0} sites${x ? `, watch list ${x.checked} checked` : ""}${z && !z.error ? `, zone-h ${z.hits} new gov` : ""}, ${r.run?.added ?? 0} new in the queue.` });
      onRan();
    }
  }

  const last = watch?.lastRun;
  const rotation = watch?.hostCount || watch?.listSize || 0;
  const pct = rotation ? Math.round(((watch.cursor || 0) / rotation) * 100) : 0;
  return (
    <div className="panel mt-6 p-5">
      <p className="mono-label">// gov watch</p>
      <p className="mt-2 text-sm text-muted">
        Every hour the site checks urlscan.io for government pages titled like a defacement
        ("Hacked by …"), reads zone-h's public feed of notable defacements, and crawls a slice of the {watch?.listSize ? watch.listSize.toLocaleString() : "~17,000"} US
        .gov domains in CISA's list plus their subdomains from certificate logs (https, falling back to http), picking up
        where the last run stopped. Sites on the watch list below are checked every run. Hits land in this queue and send an alert.
      </p>
      <div className="mt-3 grid gap-1 font-mono text-xs text-faint">
        {last ? <>
          <span>Last run {fmtDate(last.at)} · {last.added} new · urlscan {last.urlscan?.error ? `error: ${last.urlscan.error}` : `${last.urlscan?.hits ?? 0} gov hit(s) in ${last.urlscan?.results ?? 0} results`}</span>
          {last.crawl && <span>Crawl: {last.crawl.checked} sites ({last.crawl.reachable} answered), {last.crawl.hits} hit(s) · {rotation.toLocaleString()} hosts in rotation · position {pct}% · full passes {watch.passes || 0}</span>}
          {watch.subsLookedUp > 0 && <span>Subdomains looked up for {watch.subsLookedUp.toLocaleString()} of {(watch.listSize || 0).toLocaleString()} .gov domains so far</span>}
          {last.extra && <span>Watch list: {last.extra.checked} checked, {last.extra.hits} hit(s)</span>}
          {last.zoneh && <span>zone-h feed: {last.zoneh.error ? `error: ${last.zoneh.error}` : `${last.zoneh.gov} government of ${last.zoneh.items} latest, ${last.zoneh.hits} new (${last.zoneh.defaced} still defaced)`}</span>}
        </> : <span>Hasn't run yet. It runs on the live site every hour, on the hour (UTC), or press Run now.</span>}
      </div>
      <WatchProgress token={token} watch={watch} fast={busy === "watch-run"} />
      {watch?.recent?.length > 0 && (
        <div className="mt-3 divide-y divide-line/60 border-t border-line/60 font-mono text-xs">
          {watch.recent.slice(0, 8).map((d) => (
            <div key={d.url + d.at} className="flex flex-wrap gap-2 py-1">
              <span className="text-faint">{fmtDate(d.at)}</span><span className="break-all text-ink">{defang(d.url)}</span><span className="text-muted">{d.attacker}</span><span className="text-faint">{d.source}</span>
            </div>
          ))}
        </div>
      )}

      <form className="mt-5 grid gap-2 sm:grid-cols-[1fr_1fr_auto]" onSubmit={(e) => { e.preventDefault(); act("watch-settings", f); }}>
        <label>
          <span className="mono-label">ntfy topic (push alerts)</span>
          <div className="mt-1 flex gap-2">
            <input className="field py-2" value={f.ntfy} onChange={(e) => setF({ ...f, ntfy: e.target.value })} placeholder="press New" />
            <button type="button" className="btn-ghost px-3 py-2 text-xs" onClick={() => setF({ ...f, ntfy: randomTopic() })}>New</button>
          </div>
        </label>
        <label>
          <span className="mono-label">Email (optional)</span>
          <input type="email" className="field mt-1 py-2" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="you@example.com" />
        </label>
        <label className="sm:col-span-3">
          <span className="mono-label">Watch list: extra sites to check every run (one per line, up to 100)</span>
          <textarea className="field mt-1 h-24 py-2 font-mono text-xs" value={f.extra} onChange={(e) => setF({ ...f, extra: e.target.value })} placeholder={"apps.agency.example.gov\nhttp://www.example.gov/index.html"} />
        </label>
        <div className="flex items-end gap-2">
          <button disabled={!!busy} className="btn-primary px-3 py-2 text-xs">{busy === "watch-settings" ? "Saving…" : "Save"}</button>
          <button type="button" disabled={!!busy || !settings?.ntfy} onClick={() => act("watch-test")} className="btn-ghost px-3 py-2 text-xs">Test</button>
          <button type="button" disabled={!!busy} onClick={() => act("watch-test-hit")} className="btn-ghost px-3 py-2 text-xs" title="Put a fake defacement in the review queue">{busy === "watch-test-hit" ? "Adding…" : "Test hit"}</button>
          <button type="button" disabled={!!busy} onClick={() => act("watch-run")} className="btn-ghost px-3 py-2 text-xs">{busy === "watch-run" ? "Running…" : "Run now"}</button>
        </div>
      </form>
      {msg && <p className={`mt-2 font-mono text-xs ${msg.bad ? "text-danger" : "text-brand"}`}>{msg.text}</p>}
      <p className="mt-2 text-xs text-faint">
        Alerts go through ntfy.sh (free, no account). Install the ntfy app on your phone, or open{" "}
        {settings?.ntfy
          ? <a href={`https://ntfy.sh/${settings.ntfy}`} target="_blank" rel="noopener noreferrer" className="link-accent">ntfy.sh/{settings.ntfy} ↗</a>
          : "ntfy.sh/<your topic>"}{" "}
        in a browser, and subscribe to the topic. Anyone who knows the topic name can read the alerts, so keep it random.
        If you add an email address, ntfy.sh also emails each alert to it.
      </p>
    </div>
  );
}

export default function DefacementsReview() {
  const [token, setToken] = useState("");
  const [input, setInput] = useState("");
  const [pending, setPending] = useState({ status: "idle", items: [] });
  const [live, setLive] = useState([]);

  useEffect(() => { const t = sessionStorage.getItem(TOKEN_KEY); if (t) setToken(t); }, []);

  async function load(t = token) {
    if (!t) return;
    setPending((p) => (p.status === "done" ? p : { status: "loading", items: [] }));
    const r = await adminPending(t);
    if (r.error) {
      setPending({ status: "error", error: r.error, items: [] });
      if (r.status === 401) { sessionStorage.removeItem(TOKEN_KEY); setToken(""); }
      return;
    }
    setPending({ status: "done", items: r.items || [], urlscanKey: r.urlscanKey, urlscanKeySource: r.urlscanKeySource, watch: r.watch, watchSettings: r.watchSettings });
    const l = await listDefacements();
    setLive(l.items || []);
  }
  useEffect(() => { load(); }, [token]); // eslint-disable-line react-hooks/exhaustive-deps

  async function remove(id) {
    if (!window.confirm("Remove this entry and its mirror from the archive?")) return;
    const r = await adminAction(token, { action: "delete", id });
    if (r.ok) setLive((l) => l.filter((e) => e.id !== id));
  }

  return (
    <div className="surveil-grid">
      <Seo path="/osint/defacements/review" title="Defacement Archive review" noindex />
      <section className="mx-auto max-w-5xl px-4 pb-16 pt-12">
        <Link to="/osint/defacements" className="font-mono text-sm text-faint hover:text-brand">← back to the archive</Link>
        <h1 className="mt-6 font-mono text-3xl font-extrabold text-ink">Review queue</h1>

        {!token ? (
          <form className="panel mt-6 max-w-md p-5" onSubmit={(e) => { e.preventDefault(); sessionStorage.setItem(TOKEN_KEY, input.trim()); setToken(input.trim()); setInput(""); }}>
            <label>
              <span className="mono-label">Review password</span>
              <input type="password" className="field mt-1" value={input} onChange={(e) => setInput(e.target.value)} autoComplete="current-password" />
            </label>
            <button className="btn-primary mt-3">Unlock</button>
            {pending.status === "error" && <p className="mt-2 font-mono text-xs text-danger">{pending.error}</p>}
            <p className="mt-3 text-xs text-faint">It's kept in this browser tab only and cleared when you close it.</p>
          </form>
        ) : (
          <>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button onClick={() => load()} className="btn-ghost px-3 py-2 text-xs">Refresh</button>
              <button onClick={() => { sessionStorage.removeItem(TOKEN_KEY); setToken(""); setPending({ status: "idle", items: [] }); }} className="btn-ghost px-3 py-2 text-xs">Lock</button>
              {pending.status === "done" && <span className="font-mono text-xs text-faint">{pending.items.length} waiting · urlscan key {pending.urlscanKey ? "set" : "not set"}</span>}
            </div>
            {pending.status === "done" && <UrlscanKeyForm token={token} keySet={pending.urlscanKey} source={pending.urlscanKeySource} onSaved={() => load()} />}
            {pending.status === "done" && <ImportPanel token={token} onDone={() => load()} />}
            {pending.status === "done" && <WatchPanel token={token} watch={pending.watch} settings={pending.watchSettings} onRan={() => load()} />}
            {pending.status === "loading" && <p className="mt-6 font-mono text-sm text-faint">Loading…</p>}
            {pending.status === "error" && <p className="mt-6 font-mono text-sm text-danger">{pending.error}</p>}
            {pending.status === "done" && pending.items.length === 0 && <p className="mt-6 font-mono text-sm text-muted">Nothing waiting for review.</p>}
            <div className="mt-6 space-y-4">
              {pending.items.map((p) => (
                <PendingCard key={p.id} p={p} token={token} onDone={(id) => { setPending((s) => ({ ...s, items: s.items.filter((x) => x.id !== id) })); load(); }} />
              ))}
            </div>

            <h2 className="mt-12 font-mono text-xl font-bold text-ink">Published ({live.length})</h2>
            <div className="panel mt-3 divide-y divide-line/60">
              {live.length === 0 && <p className="p-4 font-mono text-sm text-faint">Nothing published yet.</p>}
              {live.map((e) => (
                <div key={e.id} className="flex flex-wrap items-center gap-3 px-4 py-2 font-mono text-sm">
                  <span className="text-faint">{fmtDate(e.approvedAt, false)}</span>
                  <Link to={`/osint/defacements/${e.id}`} className="text-ink hover:text-brand">{e.domain}</Link>
                  <span className="text-muted">{e.attacker}</span>
                  <button onClick={() => remove(e.id)} className="ml-auto text-xs text-faint hover:text-danger">remove</button>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
