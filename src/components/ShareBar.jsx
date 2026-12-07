import { useEffect, useState } from "react";

// Plain share links: no third-party scripts or trackers load on the page.
// The browser's own share sheet is offered where it exists (mostly phones).
export default function ShareBar({ url, title, className = "" }) {
  const [copied, setCopied] = useState(false);
  // Set after mount so the pre-rendered HTML and the first client render match.
  const [canNativeShare, setCanNativeShare] = useState(false);
  useEffect(() => setCanNativeShare(typeof navigator.share === "function"), []);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const targets = [
    ["X", `https://x.com/intent/post?url=${u}&text=${t}`],
    ["Reddit", `https://www.reddit.com/submit?url=${u}&title=${t}`],
    ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${u}`],
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ["Email", `mailto:?subject=${t}&body=${u}`],
  ];

  async function nativeShare() {
    try {
      await navigator.share({ title, url });
    } catch {
      /* user closed the sheet */
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  }

  const btn =
    "rounded border border-line px-2.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-brand hover:text-brand";

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span className="font-mono text-[10px] uppercase tracking-wider text-faint">Share</span>
      {canNativeShare && (
        <button type="button" onClick={nativeShare} className={btn}>Share…</button>
      )}
      {targets.map(([label, href]) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={btn}>
          {label}
        </a>
      ))}
      <button type="button" onClick={copy} className={btn}>
        {copied ? "Copied ✓" : "Copy link"}
      </button>
    </div>
  );
}
