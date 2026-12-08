import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { MERCH, SHOP_URL, cleanUrl } from "../data/merch.js";

function MerchCard({ item }) {
  const href = cleanUrl(item.url);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer nofollow"
      referrerPolicy="no-referrer"
      className="panel group flex flex-col overflow-hidden transition-colors hover:border-brand"
    >
      <div className="flex aspect-square items-center justify-center bg-elevated/40">
        {item.image ? (
          <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <span className="font-mono text-4xl text-brand/60" aria-hidden="true">{"</>"}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        {item.type && <p className="font-mono text-[10px] uppercase tracking-wider text-faint">{item.type}</p>}
        <h2 className="font-mono text-lg font-bold text-ink group-hover:text-brand">{item.name}</h2>
        {item.blurb && <p className="text-sm text-muted">{item.blurb}</p>}
        <div className="mt-auto flex items-center justify-between pt-3">
          {item.price ? <span className="font-mono text-base font-bold text-ink">{item.price}</span> : <span />}
          <span className="font-mono text-[13px] text-brand">Get it ↗</span>
        </div>
      </div>
    </a>
  );
}

export default function Merch() {
  return (
    <div>
      <Seo
        path="/merch"
        title="CybeRebels Merch: Shirts, Stickers & More"
        description="Wear the rebellion. Official CybeRebels shirts and merch. Every purchase helps keep our privacy tools free."
      />
      <PageHeader
        eyebrow="// merch"
        title="Wear the"
        accent="rebellion."
        intro="Shirts and gear for people who'd rather not be tracked. Every order helps keep the tools on this site free, ad-light and tracker-free."
      />

      <div className="mx-auto max-w-[1440px] px-4 pb-16">
        <div className="mb-8">
          <a href={SHOP_URL} target="_blank" rel="noopener noreferrer nofollow" referrerPolicy="no-referrer" className="btn-primary">
            Visit the full shop ↗
          </a>
        </div>
        {MERCH.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {MERCH.map((item) => <MerchCard key={item.url} item={item} />)}
          </div>
        ) : (
          <div className="panel p-10 text-center">
            <p className="font-mono text-lg font-bold">Merch is dropping soon.</p>
            <p className="mt-2 text-muted">Check back shortly, or read the <Link to="/blog" className="link-accent">blog</Link> in the meantime.</p>
          </div>
        )}

        <p className="mt-8 font-mono text-[12px] text-faint">
          Orders are printed and shipped by our print partner. Links open their store in a new tab, with no tracking parameters added by us.
        </p>
      </div>
    </div>
  );
}
