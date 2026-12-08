import { useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { GLOSSARY, slugify } from "../data/glossary.js";
import { SITE_URL } from "../lib/site.js";

const TERMS = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term, "en", { sensitivity: "base" }));
const letterOf = (t) => (/[a-z]/i.test(t[0]) ? t[0].toUpperCase() : "#");

export default function Glossary() {
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const shown = needle ? TERMS.filter((t) => (t.term + " " + t.def).toLowerCase().includes(needle)) : TERMS;
  const letters = [...new Set(TERMS.map((t) => letterOf(t.term)))];

  const groups = [];
  for (const t of shown) {
    const L = letterOf(t.term);
    if (!groups.length || groups[groups.length - 1].L !== L) groups.push({ L, items: [] });
    groups[groups.length - 1].items.push(t);
  }

  const ld = {
    "@context": "https://schema.org", "@type": "DefinedTermSet",
    name: "Cyber Rebels Security Glossary", url: `${SITE_URL}/glossary`,
    hasDefinedTerm: TERMS.map((t) => ({ "@type": "DefinedTerm", name: t.term, description: t.def, url: `${SITE_URL}/glossary#${slugify(t.term)}` })),
  };

  return (
    <div className="surveil-grid">
      <Seo
        path="/glossary"
        title="Cybersecurity Glossary — Plain-English Security Terms"
        description={`${TERMS.length} cybersecurity and privacy terms explained in plain English: phishing, 2FA, passkeys, ransomware, SIM swaps, VPNs, zero-days and more, with links to free tools.`}
        keywords="cybersecurity glossary, security terms explained, what is phishing, what is 2fa, what is a passkey, privacy glossary, infosec dictionary"
        jsonLd={ld}
      />
      <PageHeader
        eyebrow="// reference · plain english"
        title="Security"
        accent="Glossary"
        intro="The words security people throw around, explained the way you'd explain them to a friend. Where we have a tool for it, we link straight to it."
      />

      <section className="mx-auto max-w-4xl px-4 pb-16">
        <div className="panel sticky top-[68px] z-20 p-3">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={`search ${TERMS.length} terms…`} className="field w-full font-mono" aria-label="Search the glossary" />
          {!needle && (
            <div className="mt-2 flex flex-wrap gap-1">
              {letters.map((L) => <a key={L} href={`#letter-${L}`} className="rounded px-2 py-0.5 font-mono text-xs text-muted hover:bg-elevated hover:text-brand">{L}</a>)}
            </div>
          )}
        </div>

        {shown.length === 0 && <p className="mt-8 text-center text-muted">No terms match “{q}”.</p>}

        {groups.map((g) => (
          <div key={g.L} id={`letter-${g.L}`} className="mt-10 scroll-mt-40">
            <h2 className="font-mono text-2xl font-extrabold text-brand">{g.L}</h2>
            <dl className="mt-3 space-y-3">
              {g.items.map((t) => (
                <div key={t.term} id={slugify(t.term)} className="panel scroll-mt-40 p-5 target:border-brand">
                  <dt className="font-mono font-bold text-ink">{t.term}</dt>
                  <dd className="mt-1.5 text-muted">{t.def}</dd>
                  {t.to && <dd className="mt-2"><Link to={t.to} className="link-accent font-mono text-xs">Related on Cyber Rebels →</Link></dd>}
                </div>
              ))}
            </dl>
          </div>
        ))}

        <p className="mt-12 text-sm text-muted">
          Missing a term? <Link to="/contact" className="link-accent">Tell us</Link> and we'll add it. Ready to put it into practice? Take the <Link to="/security-checkup" className="link-accent">5-minute security checkup</Link>.
        </p>
      </section>
    </div>
  );
}
