import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Seo from "../../components/Seo.jsx";
import { listDefacements, shotUrl, domUrl, flag, countryName, fmtDate, ipCounts } from "../../lib/defacements.js";

function Row({ k, children }) {
  return (
    <div className="flex gap-3 border-b border-line/60 py-2 last:border-0">
      <dt className="w-28 shrink-0 font-mono text-[11px] uppercase tracking-wider text-faint">{k}</dt>
      <dd className="min-w-0 break-words font-mono text-sm text-ink">{children}</dd>
    </div>
  );
}

export default function DefacementMirror() {
  const { id } = useParams();
  const [state, setState] = useState({ status: "loading" });
  const [view, setView] = useState("shot");

  useEffect(() => {
    let on = true;
    listDefacements().then((r) => {
      if (!on) return;
      if (r.error) return setState({ status: "error", error: r.error });
      const items = r.items || [];
      const e = items.find((x) => x.id === id);
      if (!e) return setState({ status: "missing" });
      const same = e.ip ? ipCounts(items).get(e.ip) || 1 : 1;
      setState({ status: "done", e, same });
      setView(e.mirror?.shot ? "shot" : e.mirror?.dom ? "dom" : "none");
    });
    return () => { on = false; };
  }, [id]);

  const e = state.e;
  return (
    <div className="surveil-grid">
      <Seo
        path={`/osint/defacements/${id}`}
        title={e ? `Defacement mirror: ${e.domain} by ${e.attacker}` : "Defacement mirror"}
        description={e ? `Archived mirror of the defacement of ${e.domain} by ${e.attacker}${e.team ? ` (${e.team})` : ""}, recorded ${fmtDate(e.approvedAt, false)}.` : "Archived defacement mirror."}
        noindex
      />
      <section className="mx-auto max-w-[1440px] px-4 pb-16 pt-12">
        <Link to="/osint/defacements" className="inline-flex items-center gap-2 font-mono text-sm text-faint hover:text-brand">← back to the archive</Link>

        {state.status === "loading" && <p className="mt-8 font-mono text-sm text-faint">Loading…</p>}
        {state.status === "error" && <p className="mt-8 font-mono text-sm text-danger">{state.error}</p>}
        {state.status === "missing" && (
          <div className="panel mt-8 p-6">
            <p className="font-mono text-lg font-bold text-ink">This entry isn't in the archive.</p>
            <p className="mt-1 text-sm text-muted">It may have been removed at the site owner's request.</p>
          </div>
        )}

        {e && (
          <>
            <div className="mt-8"><p className="eyebrow">// defacement mirror</p></div>
            <h1 className="mt-2 break-all font-mono text-2xl font-extrabold text-ink sm:text-4xl">{e.domain}</h1>
            <p className="mt-2 font-mono text-sm text-muted">
              defaced by <Link to={`/osint/defacements?attacker=${encodeURIComponent(e.attacker)}`} className="link-accent">{e.attacker}</Link>
              {e.team && <> of <Link to={`/osint/defacements?team=${encodeURIComponent(e.team)}`} className="link-accent">{e.team}</Link></>}
            </p>

            <div className="mt-6 grid gap-6 lg:grid-cols-[340px_1fr]">
              <dl className="panel h-fit p-5">
                <Row k="URL"><span className="text-muted">{e.url}</span></Row>
                {e.title && <Row k="Page title">{e.title}</Row>}
                <Row k="Reported">{fmtDate(e.submittedAt)}</Row>
                <Row k="Captured">{fmtDate(e.scannedAt)}</Row>
                <Row k="Published">{fmtDate(e.approvedAt)}</Row>
                <Row k="Reason">{e.reason || "Not stated"}</Row>
                <Row k="IP address">{e.ip || "—"}</Row>
                <Row k="Country">{e.country ? <Link to={`/osint/defacements?country=${e.country}`} className="hover:text-brand">{flag(e.country)} {countryName(e.country)}</Link> : "—"}</Row>
                <Row k="Web server">{e.server || "—"}</Row>
                {e.network && <Row k="Network">{e.network}</Row>}
                <Row k="Type">
                  {e.homepage ? "Homepage" : "Inner page"}
                  {state.same > 1 && <> · <span className="text-warn">mass ({state.same} sites on this IP)</span></>}
                </Row>
                {!e.scanId && e.ref && /^https:\/\/www\.zone-h\.org\/mirror\/id\/\d+$/.test(e.ref) && <Row k="Source"><a href={e.ref} target="_blank" rel="noopener noreferrer" className="link-accent">zone-h.org mirror ↗</a></Row>}
                {e.scanId && <Row k="Source"><a href={`https://urlscan.io/result/${e.scanId}/`} target="_blank" rel="noopener noreferrer" className="link-accent">urlscan.io scan ↗</a></Row>}
                <p className="mt-4 text-xs text-faint">
                  Is this your site? We'll remove it on request: <a href="mailto:info@cyberebels.com?subject=Defacement%20archive%20removal" className="link-accent">info@cyberebels.com</a>.
                  {e.ip && <> Check the server with our <Link to={`/osint/recon/${encodeURIComponent(e.ip)}`} className="link-accent">Threat Lookup</Link>.</>}
                </p>
              </dl>

              <div className="panel order-first min-w-0 overflow-hidden lg:order-none">
                <div className="console-bar">
                  <span className="console-dot bg-danger/70" /><span className="console-dot bg-warn/70" /><span className="console-dot bg-brand/70" />
                  <div className="ml-3 flex gap-1">
                    {e.mirror?.shot && <button onClick={() => setView("shot")} className={"rounded px-2 py-1 font-mono text-xs " + (view === "shot" ? "bg-brand/15 text-brand" : "text-muted hover:text-ink")}>Screenshot</button>}
                    {e.mirror?.dom && <button onClick={() => setView("dom")} className={"rounded px-2 py-1 font-mono text-xs " + (view === "dom" ? "bg-brand/15 text-brand" : "text-muted hover:text-ink")}>Page copy</button>}
                  </div>
                  <span className="ml-auto hidden font-mono text-[11px] text-faint sm:inline">{view === "dom" ? "scripts disabled" : "captured by urlscan.io"}</span>
                </div>
                {view === "shot" && <img src={shotUrl(e.id)} alt={`Screenshot of the defaced page on ${e.domain}`} className="block w-full bg-black" />}
                {view === "dom" && (
                  <iframe
                    title={`Saved copy of the defaced page on ${e.domain}`}
                    src={domUrl(e.id)}
                    sandbox=""
                    referrerPolicy="no-referrer"
                    className="block h-[75vh] w-full bg-white"
                  />
                )}
                {view === "none" && <p className="p-6 font-mono text-sm text-faint">No mirror was captured for this entry. The details on the left were recorded when it was reported.</p>}
              </div>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
