import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import PageHeader from "../components/PageHeader.jsx";
import ShareBar from "../components/ShareBar.jsx";
import { ISSUES } from "../data/scamAlerts.js";
import { SITE_URL, SITE_X_URL } from "../lib/site.js";

const fmt = (d) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

function Alert({ a, n }) {
  return (
    <article className="panel p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-sm font-bold text-danger">#{n}</span>
        <h3 className="font-mono text-lg font-bold text-ink">{a.name}</h3>
        <span className="chip ml-auto border-warn/50 text-warn">{a.channel}</span>
      </div>
      <p className="mt-3 text-muted">{a.how}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-danger/30 bg-danger/5 p-4">
          <p className="font-mono text-xs uppercase tracking-wider text-danger">Red flags</p>
          <ul className="mt-2 space-y-1 text-sm text-ink">{a.flags.map((f) => <li key={f}>⚠ {f}</li>)}</ul>
        </div>
        <div className="rounded-xl border border-brand/30 bg-brand/5 p-4">
          <p className="font-mono text-xs uppercase tracking-wider text-brand">What to do</p>
          <p className="mt-2 text-sm text-ink">{a.action}</p>
          {a.to && <Link to={a.to} className="link-accent mt-2 inline-block font-mono text-xs">Use our free tool →</Link>}
        </div>
      </div>
      {a.source && <p className="mt-3 font-mono text-[11px] text-faint">Source: <a href={a.source.url} target="_blank" rel="noopener noreferrer" className="hover:text-brand">{a.source.label} ↗</a></p>}
    </article>
  );
}

export default function ScamAlerts() {
  const [latest, ...older] = ISSUES;
  const ld = {
    "@context": "https://schema.org", "@type": "Article",
    headline: `Scam Alert: week of ${fmt(latest.week)} — ${latest.headline}`,
    datePublished: latest.week, dateModified: latest.week,
    author: { "@type": "Organization", name: "Cyber Rebels" },
    mainEntityOfPage: `${SITE_URL}/scam-alerts`,
  };
  return (
    <div className="surveil-grid">
      <Seo
        path="/scam-alerts"
        title={`Scam Alert This Week (${fmt(latest.week)}) — Latest Scams to Watch For`}
        description={`This week's scams in plain English: ${latest.alerts.map((a) => a.name.replace(/"/g, "")).join(", ")}. Red flags and what to do, updated weekly.`}
        keywords="scam alert, latest scams, new scams this week, scam warning, text message scams, phone scams, holiday scams"
        jsonLd={ld}
      />
      <PageHeader
        eyebrow="// weekly · threat briefing"
        title="Scam"
        accent="Alert"
        intro="The scams actually hitting people right now, with the red flags to spot them and what to do instead. Updated every week."
      />

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <div className="panel-accent p-5 sm:p-6">
          <p className="mono-label">// week of {fmt(latest.week)}</p>
          <h2 className="mt-1 font-mono text-xl font-bold text-ink sm:text-2xl">{latest.headline}</h2>
          <ShareBar url={`${SITE_URL}/scam-alerts`} title={`Scam alert, week of ${fmt(latest.week)}: ${latest.headline}`} className="mt-4" />
        </div>

        <div className="mt-6 space-y-4">
          {latest.alerts.map((a, i) => <Alert key={a.name} a={a} n={i + 1} />)}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="panel p-5">
            <p className="font-mono text-sm font-bold text-ink">Got a suspicious message?</p>
            <p className="mt-1 text-sm text-muted">Check the sender's headers, or unpack a link without clicking it.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Link to="/osint/email" className="btn-ghost px-3 py-1.5 text-xs">Email analyzer</Link>
              <Link to="/osint/redirects" className="btn-ghost px-3 py-1.5 text-xs">Link checker</Link>
              <Link to="/osint/qr" className="btn-ghost px-3 py-1.5 text-xs">QR scanner</Link>
            </div>
          </div>
          <div className="panel p-5">
            <p className="font-mono text-sm font-bold text-ink">Get alerts as they break</p>
            <p className="mt-1 text-sm text-muted">We post new scams on X as soon as we see them.</p>
            <a href={SITE_X_URL} target="_blank" rel="noopener" className="btn-primary mt-3 inline-flex px-3 py-1.5 text-xs">Follow @cyberebels ↗</a>
          </div>
        </div>

        <p className="mt-6 text-sm text-muted">
          Lost money or data to a scam? Report it to the <a href="https://www.ic3.gov/" target="_blank" rel="noopener noreferrer" className="link-accent">FBI's IC3</a> and the <a href="https://reportfraud.ftc.gov/" target="_blank" rel="noopener noreferrer" className="link-accent">FTC</a>, call your bank, and change any password you shared.
        </p>

        {older.length > 0 && (
          <div className="mt-12 border-t border-line/60 pt-8">
            <h2 className="font-mono text-sm uppercase tracking-wider text-faint">Earlier weeks</h2>
            {older.map((iss) => (
              <details key={iss.week} className="panel mt-3 p-4">
                <summary className="cursor-pointer font-mono text-sm text-ink">Week of {fmt(iss.week)}: {iss.headline}</summary>
                <div className="mt-4 space-y-4">{iss.alerts.map((a, i) => <Alert key={a.name} a={a} n={i + 1} />)}</div>
              </details>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
