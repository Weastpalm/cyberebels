import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../../components/Seo.jsx";
import { adminPending, adminAction, listDefacements, REASONS, fmtDate, defang } from "../../lib/defacements.js";

const TOKEN_KEY = "deface-admin-token";

function PendingCard({ p, token, onDone }) {
  const [f, setF] = useState({ attacker: p.attacker, team: p.team || "", reason: p.reason || "Not stated", scan: "" });
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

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
        <span className="ml-auto font-mono text-xs text-faint">reported {fmtDate(p.submittedAt)}</span>
      </div>
      <p className="mt-1 font-mono text-xs text-faint">
        {p.scanId
          ? <>Fresh scan: <a href={`https://urlscan.io/result/${p.scanId}/`} target="_blank" rel="noopener noreferrer" className="link-accent">check it on urlscan.io ↗</a></>
          : <>No fresh scan (no urlscan key). <a href={`https://urlscan.io/search/#page.domain:${encodeURIComponent(p.domain)}`} target="_blank" rel="noopener noreferrer" className="link-accent">Look at existing scans ↗</a></>}
      </p>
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

export default function DefacementsReview() {
  const [token, setToken] = useState("");
  const [input, setInput] = useState("");
  const [pending, setPending] = useState({ status: "idle", items: [] });
  const [live, setLive] = useState([]);

  useEffect(() => { const t = sessionStorage.getItem(TOKEN_KEY); if (t) setToken(t); }, []);

  async function load(t = token) {
    if (!t) return;
    setPending({ status: "loading", items: [] });
    const r = await adminPending(t);
    if (r.error) {
      setPending({ status: "error", error: r.error, items: [] });
      if (r.status === 401) { sessionStorage.removeItem(TOKEN_KEY); setToken(""); }
      return;
    }
    setPending({ status: "done", items: r.items || [], urlscanKey: r.urlscanKey });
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
              <span className="mono-label">Admin token</span>
              <input type="password" className="field mt-1" value={input} onChange={(e) => setInput(e.target.value)} autoComplete="current-password" />
            </label>
            <button className="btn-primary mt-3">Unlock</button>
            {pending.status === "error" && <p className="mt-2 font-mono text-xs text-danger">{pending.error}</p>}
            <p className="mt-3 text-xs text-faint">This is the DEFACE_ADMIN_TOKEN value set in Netlify. It's kept in this browser tab only.</p>
          </form>
        ) : (
          <>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button onClick={() => load()} className="btn-ghost px-3 py-2 text-xs">Refresh</button>
              <button onClick={() => { sessionStorage.removeItem(TOKEN_KEY); setToken(""); setPending({ status: "idle", items: [] }); }} className="btn-ghost px-3 py-2 text-xs">Lock</button>
              {pending.status === "done" && <span className="font-mono text-xs text-faint">{pending.items.length} waiting · urlscan key {pending.urlscanKey ? "set" : "not set"}</span>}
            </div>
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
