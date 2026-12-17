import { Link } from "react-router-dom";
import { MERCH, SHOP_URL } from "../data/merch.js";

// A slim "rep the rebellion" strip that points to the merch store.
export default function MerchBanner({ className = "" }) {
  const pics = MERCH.filter((m) => m.image).slice(0, 3);
  return (
    <div className={"panel flex flex-col items-center gap-4 overflow-hidden p-5 sm:flex-row sm:p-6 " + className}>
      <div className="flex flex-none -space-x-4">
        {pics.map((m) => (
          <img key={m.name} src={m.thumb || m.image} alt={m.name} width="72" height="96" loading="lazy" decoding="async" className="h-24 w-[72px] rounded-lg border border-line bg-elevated object-cover shadow-glow" />
        ))}
      </div>
      <div className="flex-1 text-center sm:text-left">
        <p className="mono-label">// merch</p>
        <p className="mt-1 font-mono text-lg font-bold text-ink">Rep the rebellion. <span className="text-brand">Keep the tools free.</span></p>
        <p className="mt-1 text-sm text-muted">Tees, hoodies, hats, mugs and stickers. Every order helps keep Cyber Rebels free and ad-light.</p>
      </div>
      <div className="flex flex-none flex-wrap justify-center gap-2">
        <a href={SHOP_URL} target="_blank" rel="noopener" className="btn-primary">Shop now ↗</a>
        <Link to="/merch" className="btn-ghost">See the gear</Link>
      </div>
    </div>
  );
}
