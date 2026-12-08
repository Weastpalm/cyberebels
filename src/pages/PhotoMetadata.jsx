import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { readMetadata, stripMetadata, SENSITIVE } from "../lib/exif.js";

function cleanName(name, type) {
  const base = name.replace(/\.[^.]+$/, "");
  return `${base}-clean.${type === "image/png" ? "png" : "jpg"}`;
}

export default function PhotoMetadata() {
  const [file, setFile] = useState(null);
  const [meta, setMeta] = useState(null);
  const [preview, setPreview] = useState("");
  const [clean, setClean] = useState(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [drag, setDrag] = useState(false);

  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  useEffect(() => () => { if (clean) URL.revokeObjectURL(clean.url); }, [clean]);

  async function load(f) {
    setErr(""); setClean(null); setMeta(null);
    if (!f) return;
    if (!f.type.startsWith("image/") && !/\.(jpe?g|png|heic|heif|webp)$/i.test(f.name)) { setErr("That doesn't look like a photo. Try a JPG, PNG, WebP or HEIC file."); return; }
    setFile(f);
    setPreview(URL.createObjectURL(f));
    const buf = await f.arrayBuffer();
    setMeta({ ...readMetadata(buf), buf });
  }

  async function strip() {
    if (!file || !meta) return;
    setBusy(true); setErr("");
    try {
      const { blob, method } = await stripMetadata(meta.buf, file, meta.orientation);
      // Re-read the output to prove it's clean.
      const after = readMetadata(await blob.arrayBuffer());
      const leftover = after.fields.length + after.extras.length + (after.gps ? 1 : 0);
      setClean({ url: URL.createObjectURL(blob), name: cleanName(file.name, blob.type), size: blob.size, method, leftover });
    } catch {
      setErr("Your browser couldn't open this image to clean it. HEIC photos only work in Safari; on other browsers, export the photo as JPG first.");
    }
    setBusy(false);
  }

  const total = meta ? meta.fields.length + meta.extras.length + (meta.gps ? 1 : 0) : 0;
  const ld = {
    "@context": "https://schema.org", "@type": "WebApplication", name: "Photo Metadata Viewer & Remover",
    applicationCategory: "SecurityApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0" },
    description: "See the hidden EXIF data in a photo, including GPS location, camera serial number and timestamps, then download a clean copy. Runs entirely in your browser.",
  };

  return (
    <div className="surveil-grid">
      <Seo
        path="/photo-metadata"
        title="Photo Metadata (EXIF) Viewer & Remover — See and Strip GPS Location"
        description="Check a photo for hidden EXIF data like GPS location, camera serial number and the time it was taken, then download a clean copy with it all removed. 100% in your browser; your photo is never uploaded."
        keywords="exif viewer, remove exif data, photo metadata remover, strip gps from photo, exif remover online, photo location data, image metadata"
        jsonLd={ld}
      />
      <PageHeader
        eyebrow="// privacy · photo metadata"
        title="Photo Metadata"
        accent="Viewer & Remover"
        intro="Photos quietly carry where they were taken, when, and on which device. Drop one in to see exactly what it gives away, then download a clean copy. Your photo never leaves this browser."
      />

      <section className="mx-auto max-w-5xl px-4 pb-16">
        <label
          onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
          onDragLeave={() => setDrag(false)}
          onDrop={(e) => { e.preventDefault(); setDrag(false); load(e.dataTransfer.files[0]); }}
          className={"panel-accent flex cursor-pointer flex-col items-center justify-center gap-2 border-2 border-dashed p-10 text-center transition-colors " + (drag ? "border-brand bg-brand/5" : "")}
        >
          <span className="font-mono text-lg font-bold text-ink">Drop a photo here <span className="text-brand">or tap to choose one</span></span>
          <span className="text-sm text-muted">JPG, PNG, WebP or HEIC · processed on your device, never uploaded</span>
          <input type="file" accept="image/*,.heic,.heif" className="sr-only" onChange={(e) => load(e.target.files[0])} />
        </label>

        {err && <p className="mt-4 rounded-xl border border-danger/40 bg-danger/5 p-4 text-sm text-danger">{err}</p>}

        {meta && (
          <div className="mt-8 grid gap-6 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <div className="panel overflow-hidden p-2">
                <img src={preview} alt="Your photo" className="max-h-80 w-full rounded-md object-contain" />
              </div>
              <p className="mt-2 truncate font-mono text-xs text-faint">{file.name} · {(file.size / 1024).toFixed(0)} KB</p>
            </div>

            <div>
              {meta.gps ? (
                <div className="rounded-xl border border-danger/40 bg-danger/5 p-5">
                  <p className="font-mono text-sm font-bold text-danger">⚠ This photo contains its exact GPS location</p>
                  <p className="mt-2 font-mono text-ink">{meta.gps.lat.toFixed(5)}, {meta.gps.lon.toFixed(5)}{meta.gps.alt !== null ? ` · ${meta.gps.alt} m altitude` : ""}</p>
                  <p className="mt-2 text-sm text-muted">Anyone who gets the original file can see where it was taken, often down to the house.</p>
                  <a href={`https://www.openstreetmap.org/?mlat=${meta.gps.lat}&mlon=${meta.gps.lon}#map=17/${meta.gps.lat}/${meta.gps.lon}`} target="_blank" rel="noopener noreferrer" className="link-accent mt-2 inline-block font-mono text-xs">See it on a map ↗</a>
                </div>
              ) : (
                <div className="rounded-xl border border-brand/40 bg-brand/5 p-4">
                  <p className="font-mono text-sm font-bold text-brand">✓ No GPS location found</p>
                </div>
              )}

              <div className="panel mt-4 p-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-mono text-base font-bold text-ink">Hidden data found</h2>
                  <span className={"chip " + (total ? "border-warn/50 text-warn" : "border-brand/50 text-brand")}>{total} item{total === 1 ? "" : "s"}</span>
                </div>
                {total === 0 && (
                  <p className="mt-3 text-sm text-muted">
                    {meta.kind === "heic" || meta.kind === "webp"
                      ? "This tool can't read metadata inside HEIC or WebP files, but it can still clean them. Press the button below to be safe."
                      : "Nothing found. This photo looks clean already."}
                  </p>
                )}
                {meta.fields.length > 0 && (
                  <dl className="mt-3 divide-y divide-line/70 font-mono text-sm">
                    {meta.fields.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 py-2">
                        <dt className={SENSITIVE.has(k) ? "text-warn" : "text-faint"}>{k}</dt>
                        <dd className="min-w-0 break-words text-right text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {meta.extras.length > 0 && (
                  <ul className="mt-3 space-y-1 text-sm text-muted">
                    {meta.extras.map((x, i) => <li key={i} className="break-words">• {x}</li>)}
                  </ul>
                )}
              </div>

              <button onClick={strip} disabled={busy} className="btn-primary mt-5">{busy ? "Cleaning…" : "Remove all metadata"}</button>

              {clean && (
                <div className="mt-4 rounded-xl border border-brand/40 bg-brand/5 p-5">
                  <p className="font-mono text-sm font-bold text-brand">
                    {clean.leftover === 0 ? "✓ Clean copy ready, with no metadata left" : `Clean copy ready (${clean.leftover} item${clean.leftover === 1 ? "" : "s"} could not be removed)`}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {clean.method === "lossless" ? "Metadata was cut out without touching a single pixel." : "The photo was redrawn as a fresh image, which leaves every bit of metadata behind."} {(clean.size / 1024).toFixed(0)} KB.
                  </p>
                  <a href={clean.url} download={clean.name} className="btn-primary mt-3 inline-flex">Download {clean.name}</a>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <div className="panel p-5">
            <h3 className="font-mono text-sm font-bold text-ink">What is EXIF data?</h3>
            <p className="mt-2 text-sm text-muted">Information your camera or phone writes into every photo: the date and time, device make and model, camera settings, and on many phones the exact GPS spot.</p>
          </div>
          <div className="panel p-5">
            <h3 className="font-mono text-sm font-bold text-ink">Don't social sites remove it?</h3>
            <p className="mt-2 text-sm text-muted">Most big platforms strip it from what the public sees, but email, messaging apps that send "original quality", cloud links and marketplace listings often keep it all.</p>
          </div>
          <div className="panel p-5">
            <h3 className="font-mono text-sm font-bold text-ink">Stop it at the source</h3>
            <p className="mt-2 text-sm text-muted">On iPhone, tap Options in the share sheet and turn off Location. On Android, turn off location tags in the camera app's settings.</p>
          </div>
        </div>

        <p className="mt-8 text-sm text-muted">
          How locked down is the rest of your life? Take the <Link to="/security-checkup" className="link-accent">5-minute security checkup</Link>.
        </p>
      </section>
    </div>
  );
}
