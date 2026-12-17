// Build step that runs after `vite build` (client) and
// `vite build --ssr src/entry-server.jsx` (server). It:
//   1. renders every route in src/routes.js to static HTML in dist/
//      (dist/index.html for "/", dist/<path>.html for the rest, which
//      Netlify serves at the clean URL without a trailing slash),
//   2. keeps the original un-rendered shell as dist/spa.html, the
//      fallback for URLs that have no page of their own,
//   3. writes dist/sitemap.xml and dist/sitemap_index.xml,
//   4. writes dist/rss.xml (the blog feed).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");
const SITE_URL = "https://cyberebels.com";

const { render, allRoutes, POSTS, preloadAllRoutes } = await import(
  pathToFileURL(path.join(ssrDir, "entry-server.js")).href
);
// Pages are code-split; load them all so renderToString gets real HTML.
await preloadAllRoutes();
const routes = allRoutes();

// ---- 0. Guard: every static <Route> in App.jsx must be in src/routes.js
const appSrc = fs.readFileSync(path.join(root, "src/App.jsx"), "utf8");
const appPaths = [...appSrc.matchAll(/<Route\s+path="([^"]+)"/g)]
  .map((m) => m[1])
  .filter((p) => !p.includes(":") && p !== "*");
const known = new Set(routes.map((r) => r.path));
const missing = appPaths.filter((p) => !known.has(p));
if (missing.length) {
  console.error(
    `\n[prerender] These routes are in src/App.jsx but not in src/routes.js:\n  ${missing.join(
      "\n  "
    )}\nAdd them to STATIC_ROUTES so they are pre-rendered and listed in the sitemap.\n`
  );
  process.exit(1);
}

// ---- 1. Template
const templatePath = path.join(dist, "index.html");
const template = fs.readFileSync(templatePath, "utf8");
fs.writeFileSync(path.join(dist, "spa.html"), template);

// Tags in index.html that each page's <Seo> replaces.
const HEAD_TAGS_TO_STRIP = [
  /\s*<title>[\s\S]*?<\/title>/,
  /\s*<meta name="description"[^>]*>/,
  /\s*<link rel="canonical"[^>]*>/,
  /\s*<meta property="og:(title|description|type|url)"[^>]*>/g,
];
let base = template;
for (const re of HEAD_TAGS_TO_STRIP) base = base.replace(re, "");

const ROOT_RE = /<div id="root">[\s\S]*?<\/div>(\s*<noscript>)/;
if (!ROOT_RE.test(base)) throw new Error("[prerender] could not find #root in dist/index.html");

function outFile(p) {
  return p === "/" ? path.join(dist, "index.html") : path.join(dist, p.slice(1) + ".html");
}

for (const r of routes) {
  const { html, helmet } = render(r.path);
  const head = ["title", "meta", "link", "script"]
    .map((k) => helmet[k].toString())
    .filter(Boolean)
    .join("\n    ");
  const page = base
    .replace("</head>", `    ${head}\n  </head>`)
    .replace(ROOT_RE, (_m, tail) => `<div id="root">${html}</div>${tail}`);
  const file = outFile(r.path);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page);
}
console.log(`[prerender] rendered ${routes.length} pages`);

// ---- 3. Sitemap
const gitDates = new Map();
function gitDate(file) {
  if (!file) return null;
  if (!gitDates.has(file)) {
    let d = null;
    try {
      d = execFileSync("git", ["log", "-1", "--format=%cs", "--", file], {
        cwd: root,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      }).trim() || null;
    } catch {
      /* no git history available: leave lastmod out */
    }
    gitDates.set(file, d);
  }
  return gitDates.get(file);
}

const urls = routes
  .filter((r) => r.sitemap !== false)
  .map((r) => {
    const loc = SITE_URL + (r.path === "/" ? "" : r.path);
    const lastmod = r.lastmod || gitDate(r.src);
    return (
      `  <url><loc>${loc}</loc>` +
      (lastmod ? `<lastmod>${lastmod}</lastmod>` : "") +
      (r.changefreq ? `<changefreq>${r.changefreq}</changefreq>` : "") +
      (r.priority != null ? `<priority>${Number(r.priority).toFixed(1)}</priority>` : "") +
      `</url>`
    );
  });

fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
);
// robots.txt points here; it lists the one sitemap above.
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, "sitemap_index.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <sitemap><loc>${SITE_URL}/sitemap.xml</loc><lastmod>${today}</lastmod></sitemap>\n</sitemapindex>\n`
);
console.log(`[prerender] sitemap.xml: ${urls.length} URLs`);

// ---- 4. RSS feed for the blog
const esc = (v) =>
  String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rfc822 = (d) => new Date(d + "T12:00:00Z").toUTCString();
const feedPosts = [...POSTS].sort((a, b) => String(b.date).localeCompare(String(a.date)));
const items = feedPosts.map((p) => {
  const link = `${SITE_URL}/blog/${p.slug}`;
  return (
    `    <item>\n` +
    `      <title>${esc(p.title)}</title>\n` +
    `      <link>${link}</link>\n` +
    `      <guid isPermaLink="true">${link}</guid>\n` +
    `      <pubDate>${rfc822(p.date)}</pubDate>\n` +
    `      <description>${esc(p.description)}</description>\n` +
    (p.tags || []).map((t) => `      <category>${esc(t)}</category>\n`).join("") +
    `    </item>`
  );
});
fs.writeFileSync(
  path.join(dist, "rss.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n  <channel>\n` +
    `    <title>Cyber Rebels Blog</title>\n    <link>${SITE_URL}/blog</link>\n` +
    `    <description>Plain-English explainers on online privacy, scams, VPNs and digital self-defense.</description>\n` +
    `    <language>en-us</language>\n` +
    `    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />\n` +
    (feedPosts[0] ? `    <lastBuildDate>${rfc822(feedPosts[0].date)}</lastBuildDate>\n` : "") +
    `${items.join("\n")}\n  </channel>\n</rss>\n`
);
console.log(`[prerender] rss.xml: ${items.length} posts`);

fs.rmSync(ssrDir, { recursive: true, force: true });
