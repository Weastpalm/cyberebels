// ============================================================
//  ROUTE LIST — the single source of truth for pre-rendering
//  and sitemap.xml. Both are generated at build time by
//  scripts/prerender.mjs from this file.
//
//  Adding a page? Add its <Route> in App.jsx AND a line here.
//  The build fails if a static route in App.jsx is missing.
//  Blog posts and guides are picked up from src/data/ automatically.
//
//  Fields:
//    path        the URL path
//    src         the page's source file (its last git commit date
//                becomes <lastmod> in the sitemap)
//    priority    sitemap priority, 0.0 – 1.0
//    changefreq  sitemap change frequency
//    sitemap     false = pre-render it, but keep it out of the sitemap
// ============================================================
import { POSTS } from "./data/posts.js";
import { GUIDES } from "./data/guides.js";

const P = "src/pages/";

export const STATIC_ROUTES = [
  { path: "/", src: P + "Home.jsx", priority: 1.0, changefreq: "weekly" },
  { path: "/osint", src: P + "osint/ThreatHub.jsx", priority: 0.9, changefreq: "weekly" },
  { path: "/tools", src: P + "Tools.jsx", priority: 0.9, changefreq: "weekly" },
  { path: "/osint/recon", src: P + "Osint.jsx", priority: 0.9, changefreq: "monthly" },
  { path: "/privacy", src: P + "PrivacyHub.jsx", priority: 0.9, changefreq: "weekly" },
  { path: "/am-i-tracked", src: P + "AmITracked.jsx", priority: 0.9, changefreq: "monthly" },
  { path: "/what-is-my-ip", src: P + "WhatIsMyIp.jsx", priority: 0.8, changefreq: "weekly" },
  { path: "/fingerprint", src: P + "Fingerprint.jsx", priority: 0.9, changefreq: "monthly" },
  { path: "/anti-detect", src: P + "AntiDetect.jsx", priority: 0.7, changefreq: "monthly" },
  { path: "/osint/intel", src: P + "osint/IntelRadar.jsx", priority: 0.8, changefreq: "weekly" },
  { path: "/osint/defacements", src: P + "osint/Defacements.jsx", priority: 0.8, changefreq: "daily" },
  { path: "/osint/defacements/review", src: P + "osint/DefacementsReview.jsx", sitemap: false }, // admin, noindex
  { path: "/osint/email", src: P + "osint/EmailHeaders.jsx", priority: 0.8, changefreq: "monthly" },
  { path: "/osint/domain", src: P + "osint/DomainIntel.jsx", priority: 0.8, changefreq: "monthly" },
  { path: "/osint/redirects", src: P + "osint/Redirects.jsx", priority: 0.8, changefreq: "monthly" },
  { path: "/osint/ssl", src: P + "osint/SSLInspector.jsx", priority: 0.8, changefreq: "monthly" },
  { path: "/osint/qr", src: P + "osint/QRScanner.jsx", priority: 0.7, changefreq: "monthly" },
  { path: "/osint/decoder", src: P + "osint/DecoderBench.jsx", priority: 0.8, changefreq: "monthly" },
  { path: "/osint/base64", src: P + "osint/DecoderBench.jsx", sitemap: false }, // alias of /osint/decoder
  { path: "/osint/username", src: P + "osint/Username.jsx", priority: 0.7, changefreq: "monthly" },
  { path: "/osint/phone", src: P + "osint/Phone.jsx", priority: 0.7, changefreq: "monthly" },
  { path: "/osint/footprint", src: P + "osint/Footprint.jsx", priority: 0.7, changefreq: "monthly" },
  { path: "/osint/exposure", src: P + "osint/Exposure.jsx", priority: 0.7, changefreq: "monthly" },
  { path: "/osint/breach", src: P + "osint/Breach.jsx", priority: 0.8, changefreq: "monthly" },
  { path: "/osint/brokers", src: P + "osint/Brokers.jsx", priority: 0.7, changefreq: "monthly" },
  { path: "/pentest", src: P + "pentest/Hub.jsx", priority: 0.8, changefreq: "monthly" },
  { path: "/pentest/subdomains", src: P + "osint/Subdomains.jsx", priority: 0.7, changefreq: "monthly" },
  { path: "/pentest/nmap", src: P + "pentest/Nmap.jsx", priority: 0.7, changefreq: "monthly" },
  { path: "/pentest/hash-id", src: P + "pentest/HashId.jsx", priority: 0.7, changefreq: "monthly" },
  { path: "/pentest/cidr", src: P + "pentest/Cidr.jsx", priority: 0.7, changefreq: "monthly" },
  { path: "/learn", src: P + "learn/Hub.jsx", priority: 0.8, changefreq: "monthly" },
  { path: "/learn/hashing", src: P + "learn/Hashing.jsx", priority: 0.6, changefreq: "monthly" },
  { path: "/learn/cracking", src: P + "learn/Cracking.jsx", priority: 0.6, changefreq: "monthly" },
  { path: "/learn/ip", src: P + "learn/IpLesson.jsx", priority: 0.6, changefreq: "monthly" },
  { path: "/learn/traffic", src: P + "learn/Traffic.jsx", priority: 0.6, changefreq: "monthly" },
  { path: "/guides", src: "src/data/guides.js", priority: 0.7, changefreq: "weekly" },
  { path: "/blog", src: "src/data/posts.js", priority: 0.7, changefreq: "weekly" },
  { path: "/quantum-vpn-tracker", src: "src/data/pqcVpns.js", priority: 0.8, changefreq: "weekly" },
  { path: "/best-vpns", src: "src/data/vpns.js", priority: 0.8, changefreq: "monthly" },
  { path: "/privacy-tools", src: P + "PrivacyTools.jsx", priority: 0.7, changefreq: "monthly" },
  { path: "/de-google", src: P + "DeGoogle.jsx", priority: 0.6, changefreq: "monthly" },
  { path: "/security-checkup", src: P + "SecurityCheckup.jsx", priority: 0.8, changefreq: "monthly" },
  { path: "/photo-metadata", src: P + "PhotoMetadata.jsx", priority: 0.8, changefreq: "monthly" },
  { path: "/scam-alerts", src: "src/data/scamAlerts.js", priority: 0.8, changefreq: "weekly" },
  { path: "/glossary", src: "src/data/glossary.js", priority: 0.7, changefreq: "monthly" },
  { path: "/self-defense", src: P + "SelfDefense.jsx", priority: 0.6, changefreq: "monthly" },
  { path: "/merch", src: P + "Merch.jsx", priority: 0.5, changefreq: "monthly" },
  { path: "/about", src: P + "About.jsx", priority: 0.4, changefreq: "yearly" },
  { path: "/contact", src: P + "Contact.jsx", priority: 0.4, changefreq: "yearly" },
  { path: "/privacy-policy", src: P + "PrivacyPolicy.jsx", priority: 0.3, changefreq: "yearly" },
  { path: "/disclaimer", src: P + "Disclaimer.jsx", priority: 0.3, changefreq: "yearly" },
];

export function allRoutes() {
  return [
    ...STATIC_ROUTES,
    ...GUIDES.map((g) => ({
      path: `/guides/${g.slug}`,
      src: "src/data/guides.js",
      priority: 0.6,
      changefreq: "monthly",
    })),
    ...POSTS.map((p) => ({
      path: `/blog/${p.slug}`,
      lastmod: p.updated || p.date, // posts carry their own date
      priority: 0.6,
      changefreq: "monthly",
    })),
  ];
}
