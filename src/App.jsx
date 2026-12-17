import { Suspense, useEffect } from "react";
import { Routes, Route, useLocation, Link, createRoutesFromChildren, matchRoutes } from "react-router-dom";
import lazyPage from "./lib/lazyPage.jsx";
import { useTheme } from "./lib/theme.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Seo from "./components/Seo.jsx";
const MatrixRain = lazyPage(() => import("./components/MatrixRain.jsx"));
const Home = lazyPage(() => import("./pages/Home.jsx"));
const VpnComparison = lazyPage(() => import("./pages/VpnComparison.jsx"));
const PrivacyTools = lazyPage(() => import("./pages/PrivacyTools.jsx"));
const DeGoogle = lazyPage(() => import("./pages/DeGoogle.jsx"));
const SelfDefense = lazyPage(() => import("./pages/SelfDefense.jsx"));
const AmITracked = lazyPage(() => import("./pages/AmITracked.jsx"));
const Fingerprint = lazyPage(() => import("./pages/Fingerprint.jsx"));
const AntiDetect = lazyPage(() => import("./pages/AntiDetect.jsx"));
const Osint = lazyPage(() => import("./pages/Osint.jsx"));
const ThreatHub = lazyPage(() => import("./pages/osint/ThreatHub.jsx"));
const PrivacyHub = lazyPage(() => import("./pages/PrivacyHub.jsx"));
const QuantumVpn = lazyPage(() => import("./pages/QuantumVpn.jsx"));
const Tools = lazyPage(() => import("./pages/Tools.jsx"));
const WhatIsMyIp = lazyPage(() => import("./pages/WhatIsMyIp.jsx"));
const OsintPhone = lazyPage(() => import("./pages/osint/Phone.jsx"));
const OsintExposure = lazyPage(() => import("./pages/osint/Exposure.jsx"));
const OsintBreach = lazyPage(() => import("./pages/osint/Breach.jsx"));
const OsintFootprint = lazyPage(() => import("./pages/osint/Footprint.jsx"));
const OsintBrokers = lazyPage(() => import("./pages/osint/Brokers.jsx"));
const OsintUsername = lazyPage(() => import("./pages/osint/Username.jsx"));
const OsintEmail = lazyPage(() => import("./pages/osint/EmailHeaders.jsx"));
const OsintDecoder = lazyPage(() => import("./pages/osint/DecoderBench.jsx"));
const OsintDomain = lazyPage(() => import("./pages/osint/DomainIntel.jsx"));
const OsintRedirects = lazyPage(() => import("./pages/osint/Redirects.jsx"));
const OsintSSL = lazyPage(() => import("./pages/osint/SSLInspector.jsx"));
const OsintQR = lazyPage(() => import("./pages/osint/QRScanner.jsx"));
const OsintIntel = lazyPage(() => import("./pages/osint/IntelRadar.jsx"));
const Defacements = lazyPage(() => import("./pages/osint/Defacements.jsx"));
const DefacementMirror = lazyPage(() => import("./pages/osint/DefacementMirror.jsx"));
const PentestHub = lazyPage(() => import("./pages/pentest/Hub.jsx"));
const PentestSubdomains = lazyPage(() => import("./pages/osint/Subdomains.jsx"));
const PentestNmap = lazyPage(() => import("./pages/pentest/Nmap.jsx"));
const PentestHashId = lazyPage(() => import("./pages/pentest/HashId.jsx"));
const PentestCidr = lazyPage(() => import("./pages/pentest/Cidr.jsx"));
const LearnHub = lazyPage(() => import("./pages/learn/Hub.jsx"));
const LearnHashing = lazyPage(() => import("./pages/learn/Hashing.jsx"));
const LearnIp = lazyPage(() => import("./pages/learn/IpLesson.jsx"));
const LearnCracking = lazyPage(() => import("./pages/learn/Cracking.jsx"));
const LearnTraffic = lazyPage(() => import("./pages/learn/Traffic.jsx"));
const Blog = lazyPage(() => import("./pages/Blog.jsx"));
const BlogPost = lazyPage(() => import("./pages/BlogPost.jsx"));
const Guides = lazyPage(() => import("./pages/Guides.jsx"));
const GuideDetail = lazyPage(() => import("./pages/GuideDetail.jsx"));
const About = lazyPage(() => import("./pages/About.jsx"));
const Contact = lazyPage(() => import("./pages/Contact.jsx"));
const PrivacyPolicy = lazyPage(() => import("./pages/PrivacyPolicy.jsx"));
const Disclaimer = lazyPage(() => import("./pages/Disclaimer.jsx"));
const Merch = lazyPage(() => import("./pages/Merch.jsx"));
const SecurityCheckup = lazyPage(() => import("./pages/SecurityCheckup.jsx"));
const PhotoMetadata = lazyPage(() => import("./pages/PhotoMetadata.jsx"));
const Glossary = lazyPage(() => import("./pages/Glossary.jsx"));
const ScamAlerts = lazyPage(() => import("./pages/ScamAlerts.jsx"));

function ScrollToTop() {
  const { pathname } = useLocation();
  // Braces matter: newer Chrome returns a Promise from scrollTo(), and React
  // would try to call any returned value as a cleanup function and crash.
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div className="surveil-grid">
      <Seo path="/404" title="Page not found" noindex />
      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center">
        <p className="font-mono text-6xl font-extrabold text-brand">404</p>
        <h1 className="mt-4 font-mono text-2xl font-bold">This page went dark.</h1>
        <p className="mt-3 text-muted">
          The page you're after doesn't exist — or it covered its tracks well.
        </p>
        <Link to="/" className="btn-primary mt-8">Back to safety →</Link>
      </div>
    </div>
  );
}

// Every page is its own JS chunk (see lib/lazyPage.jsx), so a visitor only
// downloads the code for the page they open. Keep one Route per line with the
// path attribute first: scripts/prerender.mjs reads them to check src/routes.js.
const ROUTES = (
  <>
    <Route path="/" element={<Home />} />
    <Route path="/tools" element={<Tools />} />
    <Route path="/what-is-my-ip" element={<WhatIsMyIp />} />
    {/* Tools — the focus */}
    <Route path="/am-i-tracked" element={<AmITracked />} />
    <Route path="/fingerprint" element={<Fingerprint />} />
    <Route path="/anti-detect" element={<AntiDetect />} />
    <Route path="/osint" element={<ThreatHub />} />
    <Route path="/osint/recon" element={<Osint />} />
    <Route path="/osint/recon/:indicator" element={<Osint />} />
    <Route path="/osint/exposure" element={<OsintExposure />} />
    <Route path="/osint/breach" element={<OsintBreach />} />
    <Route path="/osint/footprint" element={<OsintFootprint />} />
    <Route path="/osint/brokers" element={<OsintBrokers />} />
    <Route path="/osint/username" element={<OsintUsername />} />
    <Route path="/osint/phone" element={<OsintPhone />} />
    <Route path="/osint/email" element={<OsintEmail />} />
    <Route path="/osint/base64" element={<OsintDecoder />} />
    <Route path="/osint/decoder" element={<OsintDecoder />} />
    <Route path="/osint/domain" element={<OsintDomain />} />
    <Route path="/osint/redirects" element={<OsintRedirects />} />
    <Route path="/osint/ssl" element={<OsintSSL />} />
    <Route path="/osint/qr" element={<OsintQR />} />
    <Route path="/osint/intel" element={<OsintIntel />} />
    <Route path="/osint/defacements" element={<Defacements />} />
    <Route path="/osint/defacements/:id" element={<DefacementMirror />} />
    <Route path="/pentest" element={<PentestHub />} />
    <Route path="/pentest/subdomains" element={<PentestSubdomains />} />
    <Route path="/pentest/nmap" element={<PentestNmap />} />
    <Route path="/pentest/hash-id" element={<PentestHashId />} />
    <Route path="/pentest/cidr" element={<PentestCidr />} />
    <Route path="/osint/:indicator" element={<Osint />} />
    <Route path="/learn" element={<LearnHub />} />
    <Route path="/learn/hashing" element={<LearnHashing />} />
    <Route path="/learn/cracking" element={<LearnCracking />} />
    <Route path="/learn/ip" element={<LearnIp />} />
    <Route path="/learn/traffic" element={<LearnTraffic />} />
    {/* Secondary — kept, out of focus */}
    <Route path="/guides" element={<Guides />} />
    <Route path="/guides/:slug" element={<GuideDetail />} />
    <Route path="/blog" element={<Blog />} />
    <Route path="/blog/:slug" element={<BlogPost />} />
    <Route path="/best-vpns" element={<VpnComparison />} />
    <Route path="/quantum-vpn-tracker" element={<QuantumVpn />} />
    <Route path="/privacy" element={<PrivacyHub />} />
    <Route path="/privacy-tools" element={<PrivacyTools />} />
    <Route path="/de-google" element={<DeGoogle />} />
    <Route path="/self-defense" element={<SelfDefense />} />
    <Route path="/security-checkup" element={<SecurityCheckup />} />
    <Route path="/photo-metadata" element={<PhotoMetadata />} />
    <Route path="/glossary" element={<Glossary />} />
    <Route path="/scam-alerts" element={<ScamAlerts />} />
    {/* Info / legal */}
    <Route path="/merch" element={<Merch />} />
    <Route path="/about" element={<About />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
    <Route path="/disclaimer" element={<Disclaimer />} />
    <Route path="*" element={<NotFound />} />
  </>
);
const ROUTE_TABLE = createRoutesFromChildren(ROUTES);

// Fetch the JS chunk for the page at `pathname` (used before the first render).
export function preloadRoute(pathname) {
  const matches = matchRoutes(ROUTE_TABLE, pathname) || [];
  return Promise.all(matches.map((m) => m.route.element?.type?.preload?.()));
}

// Load every page chunk (build-time prerender only).
export function preloadAllRoutes() {
  return Promise.all(
    ROUTE_TABLE.map((r) => r.element?.type?.preload?.()).concat(MatrixRain.preload())
  );
}

export default function App() {
  const { theme } = useTheme();
  return (
    <>
      {theme === "hacker" && (
        <Suspense fallback={null}>
          <MatrixRain />
        </Suspense>
      )}
      <div className="relative z-10 flex min-h-screen flex-col">
        <div className="scanline" aria-hidden="true" />
        <ScrollToTop />
        <Navbar />
        <main className="flex-1">
          <Suspense fallback={<div className="min-h-[60vh]" />}>
            <Routes>{ROUTES}</Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </>
  );
}
