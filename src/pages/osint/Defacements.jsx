import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import Seo from "../../components/Seo.jsx";
import PageHeader from "../../components/PageHeader.jsx";
import BackToConsole from "./_back.jsx";
import {
  listDefacements, notifyDefacement, REASONS, PAGE_SIZE,
  flag, countryName, fmtDate, ipCounts, topBy,
} from "../../lib/defacements.js";

function Badge({ children, title, tone = "brand" }) {
  const tones = { brand: "border-brand/50 text-brand", warn: "border-warn/50 text-warn", danger: "border-danger/50 text-danger" };
  return <span title={title} className={"chip px-1.5 " + tones[tone]}>{children}</span>;
}

function Stat({ label, value }) {
  return (
    <div className="panel p-4">
      <p className="mono-label">{label}</p>
      <p className="mt-1 font-mono text-2xl font-extrabold text-ink">{value}</p>
    </div>
  );
}

function NotifyForm() {
  const [f, setF] = useState({ url: "", attacker: "", team: "", reason: "Not stated", website: "" });
  const [state, setState] = useState({ status: "idle" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setState({ status: "sending" });
    const r = await notifyDefacement(f);
    if (r.ok) { setState({ status: "done", duplicate: r.duplicate }); setF({ url: "", attacker: "", team: "", reason: "Not stated", website: "" }); }
    else setState({ status: "error", error: r.error || "That didn't go through." });
  }

  return (
    <form onSubmit={submit} className="panel p-5 sm:p-6" id="notify">
      <p className="mono-label">// notify</p>
      <h2 className="mt-1 font-mono text-xl font-bold text-ink">Report a defacement</h2>
      <p className="mt-2 text-sm text-muted">
        Spotted a defaced website? Send it in. We capture a copy of the page with urlscan.io, check it,
        and publish it to the archive. Nothing goes live until it's been reviewed.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className="mono-label">Defaced URL *</span>
          <input className="field mt-1" value={f.url} onChange={set("url")} placeholder="http://example.com/" required maxLength={300} inputMode="url" autoComplete="off" />
        </label>
        <label>
          <span className="mono-label">Attacker / notifier *</span>
          <input className="field mt-1" value={f.attacker} onChange={set("attacker")} placeholder="Name signed on the page" required maxLength={40} autoComplete="off" />
        </label>
        <label>
          <span className="mono-label">Team</span>
          <input className="field mt-1" value={f.team} onChange={set("team")} placeholder="Optional" maxLength={40} autoComplete="off" />
        </label>
        <label className="sm:col-span-2">
          <span className="mono-label">Reason given</span>
          <select className="field mt-1" value={f.reason} onChange={set("reason")}>
            {REASONS.map((r) => <option key={r}>{r}</option>)}
          </select>
        </label>
        {/* Honeypot: hidden from people, bots fill it in. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} className="hidden" aria-hidden="true" />
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button className="btn-primary" disabled={state.status === "sending"}>{state.status === "sending" ? "Sending…" : "Submit for review"}</button>
        {state.status === "done" && <p className="font-mono text-sm text-brand">{state.duplicate ? "Already in the review queue. Thanks." : "Received. It'll appear once it's reviewed."}</p>}
        {state.status === "error" && <p className="font-mono text-sm text-danger">{state.error}</p>}
      </div>
      <p className="mt-3 text-xs text-faint">
        Only report pages that are publicly visible. Don't deface sites to get listed: reports are checked, and we won't publish
        anything that looks staged. Site owners can ask for removal at <a href="mailto:info@cyberebels.com" className="link-accent">info@cyberebels.com</a>.
      </p>
    </form>
  );
}

function TopList({ title, rows, param, render }) {
  return (
    <div className="panel p-5">
      <p className="mono-label">{title}</p>
      {rows.length === 0 ? <p className="mt-2 text-sm text-faint">Nothing yet.</p> : (
        <ol className="mt-2 space-y-1">
          {rows.map(([k, n], i) => (
            <li key={k} className="flex items-center gap-2 font-mono text-sm">
              <span className="w-5 text-faint">{i + 1}.</span>
              <Link to={`/osint/defacements?${param}=${encodeURIComponent(k)}`} className="truncate text-ink hover:text-brand">{render ? render(k) : k}</Link>
              <span className="ml-auto text-faint">{n}</span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default function Defacements() {
  const [data, setData] = useState({ status: "loading", items: [] });
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const attacker = params.get("attacker") || "";
  const team = params.get("team") || "";
  const country = params.get("country") || "";
  const only = params.get("only") || "";
  const page = Math.max(1, Number(params.get("page")) || 1);

  useEffect(() => {
    let on = true;
    listDefacements().then((r) => { if (on) setData(r.error ? { status: "error", error: r.error, items: [] } : { status: "done", items: r.items || [] }); });
    return () => { on = false; };
  }, []);

  const items = data.items;
  const ips = useMemo(() => ipCounts(items), [items]);
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return items.filter((e) =>
      (!needle || [e.domain, e.url, e.attacker, e.team, e.ip, e.title].some((v) => v && String(v).toLowerCase().includes(needle))) &&
      (!attacker || e.attacker === attacker) &&
      (!team || e.team === team) &&
      (!country || e.country === country) &&
      (only !== "homepage" || e.homepage) &&
      (only !== "mass" || (e.ip && ips.get(e.ip) > 1)));
  }, [items, ips, q, attacker, team, country, only]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const shown = filtered.slice((Math.min(page, pages) - 1) * PAGE_SIZE, Math.min(page, pages) * PAGE_SIZE);

  const stats = useMemo(() => {
    const day = Date.now() - 864e5;
    return {
      total: items.length,
      today: items.filter((e) => new Date(e.approvedAt).getTime() > day).length,
      attackers: new Set(items.map((e) => e.attacker)).size,
      countries: new Set(items.map((e) => e.country).filter(Boolean)).size,
    };
  }, [items]);

  const setParam = (k, v) => {
    const p = new URLSearchParams(params);
    if (v) p.set(k, v); else p.delete(k);
    if (k !== "page") p.delete("page");
    setParams(p, { replace: k === "q" });
  };
  const filtersOn = q || attacker || team || country || only;

  return (
    <div className="surveil-grid">
      <Seo
        path="/osint/defacements"
        title="Defacement Archive — Live Website Defacement Tracker & Mirrors"
        description="A searchable archive of reported website defacements: attacker and team, target domain, server, country, and a saved mirror of each defaced page. Report a defacement for review."
        keywords="website defacement archive, defacement mirror, defaced websites, zone-h alternative, hacked website list, defacement tracker, hacktivism"
      />
      <PageHeader
        eyebrow="// threat center · defacement archive"
        title="Defacement"
        accent="Archive"
        intro="Website defacements reported to Cyber Rebels, with the attacker's name, the target's server details, and a saved mirror of the defaced page, kept even after the site is cleaned up."
      />
      <section className="mx-auto max-w-[1440px] px-4 pb-16">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Stat label="Archived" value={data.status === "loading" ? "…" : stats.total} />
          <Stat label="Last 24 hours" value={data.status === "loading" ? "…" : stats.today} />
          <Stat label="Attackers" value={data.status === "loading" ? "…" : stats.attackers} />
          <Stat label="Countries" value={data.status === "loading" ? "…" : stats.countries} />
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
          <div className="min-w-0">
            <div className="panel overflow-hidden">
              <div className="console-bar flex-wrap">
                <span className="console-dot bg-danger/70" /><span className="console-dot bg-warn/70" /><span className="console-dot bg-brand/70" />
                <span className="ml-2 font-mono text-xs text-faint">archive{filtersOn ? ` · ${filtered.length} match${filtered.length === 1 ? "" : "es"}` : ""}</span>
              </div>
              <div className="flex flex-wrap gap-2 border-b border-line p-3">
                <input className="field min-w-[200px] flex-1 py-2" placeholder="Search domain, attacker, team, IP…" value={q} onChange={(e) => setParam("q", e.target.value)} aria-label="Search the archive" />
                <select className="field w-auto py-2" value={only} onChange={(e) => setParam("only", e.target.value)} aria-label="Filter">
                  <option value="">All entries</option>
                  <option value="homepage">Homepage only</option>
                  <option value="mass">Mass only</option>
                </select>
                {filtersOn && <button className="btn-ghost px-3 py-2 text-xs" onClick={() => setParams(new URLSearchParams())}>Clear filters</button>}
              </div>
              {(attacker || team || country) && (
                <div className="flex flex-wrap gap-2 border-b border-line px-3 py-2 font-mono text-xs text-muted">
                  {attacker && <span>Attacker: <b className="text-ink">{attacker}</b> <button className="text-faint hover:text-danger" onClick={() => setParam("attacker", "")} aria-label="Remove attacker filter">×</button></span>}
                  {team && <span>Team: <b className="text-ink">{team}</b> <button className="text-faint hover:text-danger" onClick={() => setParam("team", "")} aria-label="Remove team filter">×</button></span>}
                  {country && <span>Country: <b className="text-ink">{flag(country)} {countryName(country)}</b> <button className="text-faint hover:text-danger" onClick={() => setParam("country", "")} aria-label="Remove country filter">×</button></span>}
                </div>
              )}

              {data.status === "loading" && <p className="p-6 font-mono text-sm text-faint">Loading the archive…</p>}
              {data.status === "error" && <p className="p-6 font-mono text-sm text-danger">{data.error}</p>}
              {data.status === "done" && items.length === 0 && (
                <div className="p-6">
                  <p className="font-mono text-sm text-ink">The archive is empty so far.</p>
                  <p className="mt-1 text-sm text-muted">Be the first to <a href="#notify" className="link-accent">report a defacement</a>.</p>
                </div>
              )}
              {data.status === "done" && items.length > 0 && filtered.length === 0 && <p className="p-6 font-mono text-sm text-faint">No entries match those filters.</p>}

              {shown.length > 0 && (
                <ul className="divide-y divide-line/60 sm:hidden">
                  {shown.map((e) => {
                    const mass = e.ip && ips.get(e.ip) > 1;
                    return (
                      <li key={e.id}>
                        <Link to={`/osint/defacements/${e.id}`} className="block px-3 py-3 hover:bg-elevated/40">
                          <span className="flex items-center gap-2">
                            <span className="min-w-0 flex-1 truncate font-mono text-sm font-bold text-ink">{e.domain}</span>
                            {e.homepage && <Badge title="Homepage defacement">H</Badge>}
                            {mass && <Badge tone="warn" title="Mass defacement">M</Badge>}
                            {e.country && <span title={countryName(e.country)}>{flag(e.country)}</span>}
                          </span>
                          <span className="mt-1 flex gap-2 font-mono text-xs text-muted">
                            <span>{fmtDate(e.approvedAt, false)}</span>
                            <span className="text-ink">{e.attacker}</span>
                            {e.team && <span className="truncate">· {e.team}</span>}
                            <span className="ml-auto text-brand">view →</span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
              {shown.length > 0 && (
                <div className="hidden overflow-x-auto sm:block">
                  <table className="w-full min-w-[760px] text-left font-mono text-[13px]">
                    <thead className="border-b border-line text-[11px] uppercase tracking-wider text-faint">
                      <tr>
                        <th className="px-3 py-2 font-medium">Date</th>
                        <th className="px-3 py-2 font-medium">Attacker</th>
                        <th className="px-3 py-2 font-medium">Team</th>
                        <th className="px-3 py-2 font-medium">Flags</th>
                        <th className="px-3 py-2 font-medium">Domain</th>
                        <th className="px-3 py-2 font-medium">Server</th>
                        <th className="px-3 py-2 font-medium text-right">Mirror</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shown.map((e) => {
                        const mass = e.ip && ips.get(e.ip) > 1;
                        return (
                          <tr key={e.id} className="border-b border-line/60 last:border-0 hover:bg-elevated/40">
                            <td className="whitespace-nowrap px-3 py-2 text-muted">{fmtDate(e.approvedAt, false)}</td>
                            <td className="px-3 py-2"><button onClick={() => setParam("attacker", e.attacker)} className="text-ink hover:text-brand">{e.attacker}</button></td>
                            <td className="px-3 py-2">{e.team ? <button onClick={() => setParam("team", e.team)} className="text-muted hover:text-brand">{e.team}</button> : <span className="text-faint">—</span>}</td>
                            <td className="whitespace-nowrap px-3 py-2">
                              <span className="flex gap-1">
                                {e.homepage && <Badge title="Homepage defacement">H</Badge>}
                                {mass && <Badge tone="warn" title={`Mass defacement: ${ips.get(e.ip)} archived sites on this server`}>M</Badge>}
                                {e.country && <button onClick={() => setParam("country", e.country)} title={countryName(e.country)} className="text-base leading-none">{flag(e.country)}</button>}
                              </span>
                            </td>
                            <td className="max-w-[280px] truncate px-3 py-2 text-ink" title={e.url}>{e.domain}</td>
                            <td className="max-w-[140px] truncate px-3 py-2 text-muted" title={e.server || ""}>{e.server || "—"}</td>
                            <td className="px-3 py-2 text-right"><Link to={`/osint/defacements/${e.id}`} className="link-accent">view</Link></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
              {pages > 1 && (
                <div className="flex items-center justify-between border-t border-line px-3 py-2 font-mono text-xs text-muted">
                  <button className="btn-ghost px-3 py-1.5 text-xs" disabled={page <= 1} onClick={() => setParam("page", String(page - 1))}>← Newer</button>
                  <span>Page {Math.min(page, pages)} of {pages}</span>
                  <button className="btn-ghost px-3 py-1.5 text-xs" disabled={page >= pages} onClick={() => setParam("page", String(page + 1))}>Older →</button>
                </div>
              )}
            </div>
            <p className="mt-3 font-mono text-[11px] text-faint">
              H = homepage defaced · M = mass defacement (several archived sites on one server IP) · Domains are shown as text, not links, because a defaced site may still be compromised.
            </p>

            <div className="mt-6"><NotifyForm /></div>
          </div>

          <aside className="space-y-4">
            <TopList title="// top attackers" rows={topBy(items, "attacker")} param="attacker" />
            <TopList title="// top teams" rows={topBy(items, "team")} param="team" />
            <TopList title="// most hit countries" rows={topBy(items, "country")} param="country" render={(c) => `${flag(c)} ${countryName(c)}`} />
            <div className="panel p-5">
              <p className="mono-label">// were you defaced?</p>
              <p className="mt-2 text-sm text-muted">Take the page down, restore from a clean backup, rotate every password and key, and patch whatever let them in. Then check your other exposure:</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Link to="/osint/domain" className="btn-ghost px-3 py-1.5 text-xs">Domain Intel</Link>
                <Link to="/pentest/subdomains" className="btn-ghost px-3 py-1.5 text-xs">Subdomains</Link>
                <Link to="/osint/intel" className="btn-ghost px-3 py-1.5 text-xs">Report it</Link>
              </div>
            </div>
          </aside>
        </div>
        <BackToConsole />
      </section>
    </div>
  );
}
