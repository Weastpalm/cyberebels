import { useState } from "react";
import { Link } from "react-router-dom";
import Seo from "../components/Seo.jsx";
import PageHeader from "../components/PageHeader.jsx";
import ShareBar from "../components/ShareBar.jsx";

// Each answer carries points (0 = risky, 2 = solid). The fix shows on the
// results screen for any answer under 2 points.
const QUESTIONS = [
  {
    q: "How do you create passwords for your accounts?",
    area: "Passwords",
    a: [
      ["A password manager makes a unique one for each site", 2],
      ["I have a few I rotate between sites", 1],
      ["Mostly the same password everywhere", 0],
    ],
    fix: "Use a password manager so every account gets its own long, random password. One breach then can't unlock the rest.",
    to: "/privacy-tools", link: "Pick a password manager",
  },
  {
    q: "Is two-factor authentication (2FA) on for your email?",
    area: "Accounts",
    a: [
      ["Yes, with an authenticator app, passkey or security key", 2],
      ["Yes, with text-message codes", 1],
      ["No, or I'm not sure", 0],
    ],
    fix: "Turn on 2FA for your email first, since it resets every other account. An authenticator app or passkey beats SMS, which can be hijacked with a SIM swap.",
    to: "/guides", link: "Read the account guides",
  },
  {
    q: "Have you checked whether your passwords showed up in a breach?",
    area: "Passwords",
    a: [
      ["Yes, recently, and I changed anything that leaked", 2],
      ["A long time ago", 1],
      ["Never", 0],
    ],
    fix: "Check your passwords against known breaches, privately, and change any that turn up.",
    to: "/osint/breach", link: "Run the breach check",
  },
  {
    q: "How do your phone and computer install updates?",
    area: "Devices",
    a: [
      ["Automatically, as soon as they're out", 2],
      ["I install them when I get around to it", 1],
      ["I usually postpone or skip them", 0],
    ],
    fix: "Turn on automatic updates for your operating system, browser and apps. Most real-world hacks use bugs that already have a fix.",
    to: null,
  },
  {
    q: "Is your phone locked with a PIN, password or biometrics?",
    area: "Devices",
    a: [
      ["Yes, with a 6+ digit PIN or longer passcode", 2],
      ["Yes, with a 4-digit PIN or pattern", 1],
      ["No lock", 0],
    ],
    fix: "Use at least a 6-digit PIN (or a passcode) with Face ID or a fingerprint on top. A lost unlocked phone is a key to every account on it.",
    to: null,
  },
  {
    q: "You get a text saying a package is held, with a link to pay a small fee. What do you do?",
    area: "Scams",
    a: [
      ["Ignore the link and check the carrier's app or site myself", 2],
      ["Look at the link closely before deciding", 1],
      ["Tap it, since it's only a small fee", 0],
    ],
    fix: "Never pay or log in from a link in an unexpected text or email. Go to the company's site or app yourself. If you're curious where a link leads, unpack it safely first.",
    to: "/osint/redirects", link: "Check a link without clicking it",
  },
  {
    q: "How do you handle public Wi-Fi at cafés, hotels and airports?",
    area: "Network",
    a: [
      ["I use a VPN or my phone's hotspot", 2],
      ["I connect but avoid banking and logins", 1],
      ["I connect and use it like home Wi-Fi", 0],
    ],
    fix: "On public Wi-Fi, use a trusted VPN or your phone's hotspot so the network owner can't see or tamper with your traffic.",
    to: "/best-vpns", link: "Compare VPNs",
  },
  {
    q: "Have you changed the default admin password on your home router?",
    area: "Network",
    a: [
      ["Yes, and its firmware is up to date", 2],
      ["I changed the Wi-Fi password, not the admin one", 1],
      ["No idea", 0],
    ],
    fix: "Log into your router, set a unique admin password, turn off WPS and remote management, and update its firmware.",
    to: null,
  },
  {
    q: "Do you have a backup of your important files and photos?",
    area: "Backups",
    a: [
      ["Yes, automatic, with a copy offline or in a second place", 2],
      ["Some things are in the cloud", 1],
      ["No backup", 0],
    ],
    fix: "Follow the 3-2-1 rule: three copies, on two kinds of storage, one kept offline or off-site. It's your best defence against ransomware and a dead drive.",
    to: null,
  },
  {
    q: "When did you last review which apps can see your location, contacts, camera and mic?",
    area: "Privacy",
    a: [
      ["In the last few months", 2],
      ["Over a year ago", 1],
      ["Never", 0],
    ],
    fix: "Open your phone's privacy settings and remove any permission an app doesn't clearly need. Set location to \"while using\" at most.",
    to: "/self-defense", link: "Work through the 10-step checklist",
  },
  {
    q: "Do you check photos for hidden location data before sharing them?",
    area: "Privacy",
    a: [
      ["Yes, or my camera doesn't save location", 2],
      ["Only sometimes", 1],
      ["I didn't know photos could carry that", 0],
    ],
    fix: "Photos can carry the exact GPS spot they were taken, plus your device model. Check and strip that metadata before posting or sending originals.",
    to: "/photo-metadata", link: "Open the photo metadata tool",
  },
  {
    q: "How much of your personal info (birthday, pet's name, hometown) is public on social media?",
    area: "Privacy",
    a: [
      ["Very little, and my profiles are private", 2],
      ["Some of it is visible", 1],
      ["Most of it is public", 0],
    ],
    fix: "Those details answer common security questions and fuel targeted scams. Lock profiles down and trim what's public. Then see what an investigator could find about you.",
    to: "/osint/footprint", link: "Audit your public footprint",
  },
];

const MAX = QUESTIONS.length * 2;

function grade(pct) {
  if (pct >= 90) return { label: "Locked down", tone: "text-brand", note: "You're ahead of almost everyone. Keep your habits and revisit this every few months." };
  if (pct >= 70) return { label: "Solid", tone: "text-brand", note: "Good foundations with a few gaps. Knock out the fixes below and you're in great shape." };
  if (pct >= 45) return { label: "Exposed", tone: "text-warn", note: "Some big doors are still open. Start with the first fixes below, which matter most." };
  return { label: "At risk", tone: "text-danger", note: "You'd be an easy target right now, but most of these fixes take minutes. Start at the top." };
}

export default function SecurityCheckup() {
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState(0); // 0..QUESTIONS.length (last = results)
  const done = step >= QUESTIONS.length;

  function choose(i, pts) {
    setAnswers((prev) => ({ ...prev, [i]: pts }));
    setStep(i + 1);
  }
  function restart() { setAnswers({}); setStep(0); }

  const score = Object.values(answers).reduce((n, p) => n + p, 0);
  const pct = Math.round((score / MAX) * 100);
  const g = grade(pct);
  // Biggest risks first: 0-point answers, then 1-point answers.
  const fixes = QUESTIONS.map((q, i) => ({ ...q, i, pts: answers[i] }))
    .filter((q) => q.pts !== undefined && q.pts < 2)
    .sort((x, y) => x.pts - y.pts);

  const ld = {
    "@context": "https://schema.org", "@type": "Quiz",
    name: "5-Minute Security Checkup",
    description: "Twelve quick questions that score your personal cybersecurity and give you a prioritized list of fixes.",
    about: "Personal cybersecurity",
  };

  const q = QUESTIONS[step];

  return (
    <div className="surveil-grid">
      <Seo
        path="/security-checkup"
        title="5-Minute Security Checkup — Score Your Cybersecurity"
        description="Answer 12 quick questions about your passwords, devices, Wi-Fi and habits. Get a security score out of 100 and a prioritized list of fixes. Free, private, nothing is sent anywhere."
        keywords="security checkup, cybersecurity quiz, how secure am i, personal security score, online safety test, privacy quiz"
        jsonLd={ld}
      />
      <PageHeader
        eyebrow="// quiz · 5 minutes"
        title="Security"
        accent="Checkup"
        intro="Twelve quick questions. You get a score out of 100 and your fixes in order of what matters most. Your answers stay in this browser tab."
      />

      <section className="mx-auto max-w-3xl px-4 pb-16">
        {!done && (
          <div className="panel-accent p-6 sm:p-8">
            <div className="flex items-center justify-between font-mono text-xs text-faint">
              <span>Question {step + 1} of {QUESTIONS.length}</span>
              <span className="chip border-line text-muted">{q.area}</span>
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-brand transition-all duration-300" style={{ width: `${(step / QUESTIONS.length) * 100}%` }} />
            </div>
            <h2 className="mt-6 font-mono text-xl font-bold text-ink sm:text-2xl">{q.q}</h2>
            <div className="mt-5 space-y-3">
              {q.a.map(([label, pts]) => (
                <button
                  key={label}
                  onClick={() => choose(step, pts)}
                  className={"panel block w-full p-4 text-left text-ink transition-all hover:-translate-y-0.5 hover:border-brand hover:shadow-glow " + (answers[step] === pts ? "border-brand" : "")}
                >
                  {label}
                </button>
              ))}
            </div>
            {step > 0 && (
              <button onClick={() => setStep(step - 1)} className="mt-5 font-mono text-sm text-faint transition-colors hover:text-brand">← previous question</button>
            )}
          </div>
        )}

        {done && (
          <>
            <div className="panel-accent p-6 text-center sm:p-8">
              <p className="mono-label">// your score</p>
              <div className={"mt-2 font-mono text-6xl font-extrabold tabular-nums " + g.tone}>{pct}<span className="text-2xl text-faint">/100</span></div>
              <p className={"mt-2 font-mono text-lg font-bold " + g.tone}>{g.label}</p>
              <p className="mx-auto mt-3 max-w-lg text-muted">{g.note}</p>
              <div className="mx-auto mt-5 h-2 max-w-md overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-brand" style={{ width: pct + "%" }} />
              </div>
              <ShareBar
                url="https://cyberebels.com/security-checkup"
                title={`I scored ${pct}/100 on the Cyber Rebels 5-minute security checkup. How secure are you?`}
                className="mt-6 justify-center"
              />
            </div>

            {fixes.length > 0 ? (
              <div className="mt-8">
                <h2 className="font-mono text-xl font-bold">Your fixes, most important first</h2>
                <ol className="mt-4 space-y-3">
                  {fixes.map((f, n) => (
                    <li key={f.i} className={"panel p-5 " + (f.pts === 0 ? "border-danger/40" : "border-warn/40")}>
                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className={f.pts === 0 ? "text-danger" : "text-warn"}>{n + 1}. {f.pts === 0 ? "High priority" : "Worth fixing"}</span>
                        <span className="text-faint">· {f.area}</span>
                      </div>
                      <p className="mt-2 text-ink">{f.fix}</p>
                      {f.to && <Link to={f.to} className="link-accent mt-2 inline-block font-mono text-xs">{f.link} →</Link>}
                    </li>
                  ))}
                </ol>
              </div>
            ) : (
              <p className="panel mt-8 p-5 text-center text-brand">A perfect score. Nothing to fix. Send this to someone who needs it.</p>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={restart} className="btn-ghost">Retake the checkup</button>
              <Link to="/self-defense" className="btn-primary">Next: 10 things to do right now →</Link>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
