// Full blog posts. Same block format as guides, rendered by <Article/>.
// Inline markup supported in text: **bold** and `code`.

export const POSTS = [
  {
    slug: "f5-big-ip-apm-cve-2026-145717",
    title: "F5 BIG-IP APM (CVE-2026-145717): Remote Takeover of Remote-Access Gateways, Exploited Now",
    description:
      "A 9.8-rated flaw lets attackers run code on F5 BIG-IP Access Policy Manager boxes that have a VDI profile, with no login. F5 confirms attacks. Who's affected, which hotfix to install, and how to check for compromise.",
    date: "2026-12-10",
    readMins: 5,
    tags: ["vulnerabilities", "patching", "network"],
    body: [
      { type: "p", text: "F5 confirmed on December 9 that attackers are exploiting **CVE-2026-145717**, a remote code execution flaw in BIG-IP Access Policy Manager (APM), the module many companies use for VPN and remote desktop access. An attacker who can reach the device can run their own code on it without logging in. It is rated 9.8 out of 10 (CVSS 3.1), and CISA added it to its Known Exploited Vulnerabilities list the same day." },
      { type: "p", text: "Remote-access gateways sit at the edge of the network and see everyone's logins, which makes them a favorite first foothold for ransomware crews and espionage groups." },

      { type: "callout", tone: "warn", text: "F5 says a skilled attacker can erase their traces and that it is not possible to prove a device was not compromised. Collect evidence before you patch, and keep watching the device afterward." },

      { type: "h2", text: "Who is affected" },
      { type: "ul", items: [
        "**BIG-IP APM 21.1.0, 17.5.0 to 17.5.1, and 17.1.0 to 17.1.3**, but only when APM is provisioned with a **Virtual Desktop Infrastructure (VDI) profile**. VDI profiles are what publish remote desktops and apps (for example Citrix or VMware Horizon) through the gateway.",
        "**Older versions** past F5's End of Technical Support weren't tested. Assume they're exposed.",
        "**Not affected:** BIG-IP systems without APM, and APM setups with no VDI profile. Home users don't need to do anything.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "The bug is an eval injection (CWE-95). Part of the VDI handling takes data from incoming traffic and ends up evaluating it as code, so a crafted request lets the attacker run commands inside the Traffic Management Microkernel, the engine that handles all the traffic flowing through the box. F5 says the flaw is in the data plane, so locking down the management interface alone does not protect you. It was reported by Magnus Stubman of Mandiant." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "Find exposed devices", text: "Check every BIG-IP for APM and for any VDI profile. Start with the ones reachable from the internet." },
        { title: "Collect evidence first", text: "Patching can wipe signs of an attack. Grab logs, a qkview and copies of startup scripts before you change anything. CISA's suggested target is to collect evidence and patch within 2 to 24 hours." },
        { title: "Install F5's hotfix", text: "F5 has released engineering hotfixes for the 21.1.0, 17.5 and 17.1 branches. Pick the build that matches your version from F5's advisory." },
        { title: "Can't patch today? Ask for the iRule", text: "F5 Support has an iRule mitigation that blocks the attack until you can install the hotfix." },
        { title: "Treat doubtful devices as compromised", text: "If the evidence isn't clear, follow F5's incident response article K11438344 rather than calling it done after patching." },
      ]},

      { type: "h2", text: "Signs of compromise" },
      { type: "ul", items: [
        "**Changed startup scripts.** Compare the SHA-256 hashes of startup scripts against clean copies from the exact same build. CISA also recommends running the F5 System Scanner.",
        "**Unexpected changes** to `wocplugin` or `wocplugin.startup.pre`, or to other system files.",
        "**TMM crashes, Tcl errors or odd iControl log entries** around the same time as those file changes. A crash alone proves nothing.",
        "**Outbound SSH sessions or strange DNS lookups** from the device in your DNS resolver and firewall logs.",
        "F5 has not published attacker IP addresses, domains or file hashes.",
      ]},

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "Security Affairs", url: "https://securityaffairs.com/205132/security/u-s-cisa-adds-whatsapp-linux-kernel-microsoft-net-framework-f5-and-cisco-secure-email-gateway-flaws-to-its-known-exploited-vulnerabilities-catalog.html", note: "CISA KEV additions for December 9" },
        { label: "ByteWire News", url: "https://bytewire.news/f5-warns-of-critical-big-ip-rce-actively-exploited-cisa-adds-to-kev/", note: "Affected versions, hotfix builds and forensic checks" },
      ]},
    ],
  },
  {
    slug: "nemesiis-cve-2026-142748-iis-aspnet",
    title: "NemesIIS (CVE-2026-142748): One Web Request Can Take Over a Windows Web Server",
    description:
      "A critical bug in classic ASP.NET lets an attacker run code on IIS servers with a single unauthenticated request, and attacks started within hours of the patch. Who's affected, how to patch, and what to look for in your logs.",
    date: "2026-12-09",
    readMins: 6,
    tags: ["vulnerabilities", "patching", "windows"],
    body: [
      { type: "p", text: "Microsoft's December 2026 Patch Tuesday landed on December 8 with fixes for more than 1,300 vulnerabilities. One of them matters more than the rest put together. **CVE-2026-142748**, nicknamed **NemesIIS**, is a remote code execution flaw in classic ASP.NET on the .NET Framework. It lets an attacker run their own code on a Windows web server by sending it one crafted web request. No login, no user clicking anything, no special setup on the server." },
      { type: "p", text: "Less than a day later, attackers were already trying it. If you run anything on IIS, stop reading after the next section and go patch. Then come back." },

      { type: "callout", tone: "warn", text: "Exploitation is underway. Wiz saw the first attempts at 23:22 UTC on December 8, and a much bigger wave after a public proof of concept came out around 07:00 UTC on December 9. watchTowr reports in-the-wild exploitation and says CISA added the bug to its Known Exploited Vulnerabilities list on December 9. It is rated 9.8 out of 10 (CVSS 3.1)." },

      { type: "h2", text: "Who is affected" },
      { type: "ul", items: [
        "**Windows servers running IIS with ASP.NET on the .NET Framework**, from Windows Server 2012 through Windows Server 2025. Wiz says even a default IIS install with no custom code is exposed if ASP.NET is turned on.",
        "**SharePoint and Exchange servers**, because they're built on the same ASP.NET compilation pipeline (per VulnCheck).",
        "**Third-party apps built on classic ASP.NET.** These may need their own update on top of the Windows one.",
        "**Not affected:** sites on modern .NET (ASP.NET Core / .NET 5 and later), Linux web servers, and normal home PCs that aren't hosting websites. Microsoft did ship updates for some Windows 10 and 11 versions too, so let Windows Update run anyway.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "Classic ASP.NET compiles some code on the server, on the fly, while it handles requests. The bug is a logic flaw, not a memory bug: certain special characters in the URL path can break out of the code ASP.NET generates, so the attacker's text ends up compiled and run as if it were part of the app. Microsoft classes it as improper control of code generation (CWE-94). Because it needs nothing but a reachable web server, it's about as bad as a server bug gets." },
      { type: "p", text: "It was found by Adam Kues of Searchlight Cyber (Assetnote), who says AI models helped with the research. Expect more bugs found that way." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "Find your IIS servers", text: "List every Windows server that runs IIS, starting with the ones reachable from the internet. Don't forget SharePoint and Exchange boxes, and any old intranet app someone set up years ago." },
        { title: "Install the December .NET Framework update and reboot", text: "Microsoft says this is the real fix. The update only takes effect after a restart, so schedule the reboot today, not at the next maintenance window. Wiz lists the December 8 packages as KB5137282, KB5137284, KB5137288, KB5137289 and KB5137295; which one you need depends on your Windows and .NET version." },
        { title: "Update third-party ASP.NET apps", text: "If a vendor ships its own copy of the vulnerable runtime pieces, it needs its own patched release. Check your vendors' advisories." },
        { title: "Use a WAF rule only as a stopgap", text: "If you truly can't patch today, Microsoft has published custom rules for Azure Front Door and Application Gateway that block known attack patterns. Treat them as a bandage. Researcher Kevin Beaumont's advice is to patch or mitigate internet-facing servers within a day or two." },
        { title: "Check whether you were already hit", text: "Anything exposed to the internet since December 8 should be checked, patched or not. See the next section." },
      ]},

      { type: "p", text: "To confirm a server has one of the December updates, run this in PowerShell as an administrator. If nothing comes back, the server isn't patched (or uses a package not on this list, so double-check in Windows Update history):" },
      { type: "code", text: "Get-HotFix -Id KB5137282,KB5137284,KB5137288,KB5137289,KB5137295 -ErrorAction SilentlyContinue" },

      { type: "h2", text: "Signs of an attack" },
      { type: "ul", items: [
        "**Odd URLs in IIS logs.** Wiz says to look in the `cs-uri-stem` field for a quote mark followed by `,1)`, Unicode line-separator characters (U+2028), VB.NET words like `HttpContext` or `Shared Sub New`, and `../` path traversal. A 200 status on its own doesn't prove anything, since many sites answer every URL with a catch-all page.",
        "**The web server spawning a compiler, then a shell.** The strongest sign is `w3wp.exe` starting `vbc.exe` to build a page in the Temporary ASP.NET Files folder, then `cmd.exe`, `powershell.exe` or `whoami` a few seconds later.",
        "**New files in web folders** that look like web shells, and unusual DLLs being loaded by the IIS worker process.",
      ]},
      { type: "callout", tone: "info", text: "If you find signs of a break-in, patching doesn't remove an attacker who's already inside. Take the server off the internet, keep the logs, and bring in incident response. Rotate any passwords, keys or certificates that were stored on or used by that machine." },

      { type: "h2", text: "Why this one is a big deal" },
      { type: "p", text: "IIS runs a huge number of company websites, intranets, SharePoint sites and Exchange servers, and they're easy to spot from the outside by their HTTP headers. A one-request, no-login bug with a public proof of concept is exactly what ransomware crews and botnets automate first. Our **Intel Radar** tracks which vulnerabilities attackers are exploiting right now, if you want to keep an eye on this one and whatever comes next." },

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "Help Net Security", url: "https://www.helpnetsecurity.com/2026/12/09/nemesiis-cve-2026-142748-december-2026-patch-tuesday/", note: "December Patch Tuesday overview" },
        { label: "Wiz analysis", url: "https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability", note: "Exploitation timeline, KBs and detection tips" },
        { label: "Microsoft: upgrade guidance and WAF rules", url: "https://techcommunity.microsoft.com/blog/azurenetworksecurityblog/addressing-cve-2026-142748-upgrade-guidance-and-azure-waf-mitigations/4580359", note: "Official patch advice and Azure WAF rules" },
        { label: "watchTowr FAQ", url: "https://watchtowr.com/intelligence/nemesiis-microsoft-iis-cve-2026-142748-faq/", note: "Affected and fixed .NET versions" },
        { label: "CERT-EU advisory", url: "https://cert.europa.eu/publications/security-advisories/2026-024/", note: "European government advisory" },
      ]},
    ],
  },

  {
    slug: "privacy-checklist-2027",
    title: "The 2027 Privacy Checklist: 12 Things to Do Before the New Year",
    description:
      "A year-end reset for your digital life: passkeys, credit freezes, data broker opt-outs, the new browser opt-out signal coming in 2027, and the small habits that stop most attacks before they start.",
    date: "2026-12-06",
    readMins: 8,
    tags: ["privacy", "checklist", "2027"],
    body: [
      { type: "p", text: "The end of the year is the best time to do the boring security chores nobody gets around to. You have a little downtime, your accounts are fresh in your mind from holiday shopping, and a few real changes land in 2027 that are worth getting ahead of. Here is a checklist you can work through in an afternoon or two. You don't need to do all twelve at once. Even the first four put you ahead of most people." },

      { type: "h2", text: "Accounts and logins" },
      { type: "steps", items: [
        { title: "Switch your important accounts to passkeys", text: "Email, bank, Apple or Google account, and your password manager first. Passkeys can't be phished the way passwords can, and most big services now offer them. Our passkeys post walks through the switch." },
        { title: "Put everything else in a password manager", text: "Every account gets a long, unique, generated password. If you've reused a password anywhere, assume it's already in a breach list and change it." },
        { title: "Turn on 2FA where passkeys aren't offered", text: "Use an authenticator app or a hardware key. SMS codes are better than nothing, but they're the weakest option because phone numbers can be hijacked." },
        { title: "Run a breach check", text: "Use our **Breach** tool to see which of your email addresses have shown up in known leaks, then change the passwords on those accounts first." },
      ]},

      { type: "h2", text: "Money and identity" },
      { type: "steps", items: [
        { title: "Freeze your credit at all three bureaus", text: "A freeze at Equifax, Experian and TransUnion is free in the U.S. and stops anyone opening new credit in your name. You can lift it temporarily in minutes when you actually need a loan or card." },
        { title: "Lock down your phone number", text: "Ask your carrier for a port-out PIN or number lock. That blocks SIM-swap attacks, where a criminal moves your number to their phone and catches your login codes." },
        { title: "Agree on a family safe word", text: "AI voice clones are now good enough to fake a panicked call from someone you love. A word only your family knows is the cheapest defense there is. See our voice-clone scam post for the full playbook." },
      ]},

      { type: "h2", text: "Your data footprint" },
      { type: "steps", items: [
        { title: "Opt out of data brokers", text: "Start with the big people-search sites, which our **OSINT Self-Check** links straight to. If you live in California, use the state's free **DROP** tool (Delete Request and Opt-out Platform) at privacy.ca.gov: one request reaches every registered data broker, and since August 1, 2026 they're legally required to process it and re-check every 45 days." },
        { title: "Turn on Global Privacy Control", text: "GPC is a browser setting that tells websites not to sell or share your data, and a growing number of U.S. states make businesses honor it. Brave, DuckDuckGo and Firefox support it today. A new California law (AB 566) requires browsers to offer a built-in opt-out signal starting in 2027, so expect it to show up in more browsers' settings." },
        { title: "Audit app permissions", text: "On your phone, go through location, contacts, microphone and photos. Anything that doesn't obviously need access loses it. Delete apps you haven't opened since last New Year." },
      ]},

      { type: "h2", text: "Devices" },
      { type: "steps", items: [
        { title: "Update everything, then turn on auto-updates", text: "Phone, laptop, router, smart TV. Most real-world hacks use known bugs that already have a fix. Our **Intel Radar** shows which vulnerabilities attackers are exploiting right now." },
        { title: "Back up, and test the backup", text: "One copy in the cloud, one on a drive you unplug. Then actually restore a file to make sure it works. A backup you've never tested is a hope, not a backup." },
      ]},

      { type: "callout", tone: "info", text: "More U.S. state privacy laws switch on in 2027, but they mostly change what companies must do, not what you have to do. The practical upshot: opt-out requests and browser signals like GPC carry more legal weight in more places. Use them." },

      { type: "h2", text: "Useful links" },
      { type: "links", items: [
        { label: "California DROP", url: "https://privacy.ca.gov/drop/", note: "Free data broker deletion for California residents" },
        { label: "Global Privacy Control", url: "https://globalprivacycontrol.org/", note: "What GPC is and which browsers support it" },
        { label: "Credit freeze info (FTC)", url: "https://consumer.ftc.gov/articles/what-know-about-credit-freezes-fraud-alerts", note: "How to freeze with each bureau" },
        { label: "IdentityTheft.gov", url: "https://www.identitytheft.gov/", note: "If something already went wrong" },
      ]},

      { type: "p", text: "Pick one section a weekend through January and you'll start 2027 harder to phish, harder to impersonate and a lot less visible to the people who buy and sell your data." },
    ],
  },

  {
    slug: "ai-voice-clone-scams",
    title: "That Panicked Call From Your Kid Might Be an AI Voice Clone",
    description:
      "Scammers need only a few seconds of someone's voice to fake an emergency call. The FBI counted nearly $900 million in AI-related scam losses last year. Here's how the scam works and the simple habits that beat it.",
    date: "2026-12-04",
    readMins: 6,
    tags: ["scams", "ai", "deepfakes"],
    body: [
      { type: "p", text: "The phone rings. It's your daughter, crying. She's been in an accident, or arrested, or someone has her, and she needs money right now. The voice is hers: the same pitch, the same way she says \"Mom.\" Except it isn't her. It's a few seconds of audio from her social media, run through a cheap AI voice cloning tool." },
      { type: "p", text: "This isn't a hypothetical. The FBI's 2025 Internet Crime Report logged more than **22,000 AI-related complaints** and about **$893 million** in reported losses, and the Bureau has issued repeated warnings about cloned voices of family members and even senior government officials. Reported losses are always a fraction of the real number." },

      { type: "h2", text: "How the scam works" },
      { type: "ol", items: [
        "**Harvest the voice.** A short clip from a TikTok, Instagram story, YouTube video or voicemail greeting is enough. The FBI says a few seconds of audio can produce a convincing imitation.",
        "**Build the story.** Public posts tell the scammer who your family is, where they are, and what would sound believable: a trip abroad, a new car, a night out.",
        "**Create panic.** The call is short and emotional. A second \"lawyer\" or \"kidnapper\" usually takes over to talk money, so the cloned voice doesn't have to hold up for long.",
        "**Demand untraceable money, fast.** Wire transfers, crypto, gift cards, payment apps, or a courier who comes to your door for cash.",
      ]},

      { type: "callout", tone: "warn", text: "Urgency is the whole trick. Every version of this scam is designed to stop you thinking for sixty seconds. If a call makes you feel you can't hang up, that is exactly the moment to hang up." },

      { type: "h2", text: "The red flags" },
      { type: "ul", items: [
        "You're told to act immediately and not to tell anyone, especially other family members.",
        "The caller won't let you speak to the person for more than a few seconds.",
        "Odd pauses, flat emotion, or a voice that sounds right but phrases things in ways they never would.",
        "Payment by wire, crypto, gift cards or a cash courier. No real police, hospital or lawyer works this way.",
        "The call comes from an unknown number, or a spoofed one that looks familiar.",
      ]},

      { type: "h2", text: "How to protect your family" },
      { type: "steps", items: [
        { title: "Set a family safe word", text: "Pick a word or phrase that's never been posted anywhere. Anyone calling in an emergency has to say it. Clones can copy a voice, but they can't copy a secret. Tell grandparents too, since they're targeted most." },
        { title: "Hang up and call back", text: "Call the person directly on the number you already have, or call someone who's with them. A real emergency survives a two-minute check." },
        { title: "Ask a question only they'd know", text: "Not something on Facebook. The name of a childhood stuffed animal works better than a birthday or a pet's name." },
        { title: "Shrink your voice footprint", text: "Make video-heavy social accounts private, and consider a generic voicemail greeting instead of one recorded in your own voice." },
        { title: "Be wary of the same trick at work", text: "Voice clones of bosses and executives are used to push urgent wire transfers. Any payment request by phone gets confirmed through a second, known channel." },
      ]},

      { type: "callout", tone: "good", text: "If you already sent money, call your bank immediately and file at ic3.gov. Fast reports give the FBI's Recovery Asset Team the best chance to freeze a transfer before it moves on." },

      { type: "h2", text: "Report it" },
      { type: "links", items: [
        { label: "FBI IC3 — file a complaint", url: "https://www.ic3.gov/", note: "Report the call, even if you didn't pay" },
        { label: "FTC ReportFraud", url: "https://reportfraud.ftc.gov/", note: "Consumer fraud reports that feed enforcement" },
      ]},

      { type: "p", text: "Voice cloning will only get better and cheaper. The defense doesn't need to: a shared secret and the habit of calling back beat the most convincing fake there is. Have the safe-word conversation at the next family dinner. For more on reporting, see our guide to where to report cybercrime." },
    ],
  },

  {
    slug: "passkeys-explained",
    title: "Passkeys Are Finally Taking Over. Here's How to Switch.",
    description:
      "Passkeys now handle a big share of sign-ins at major services, and they can't be phished like passwords. What they are, why they're safer, the catches nobody mentions, and how to switch your important accounts.",
    date: "2026-12-02",
    readMins: 7,
    tags: ["passkeys", "passwords", "accounts"],
    body: [
      { type: "p", text: "For years passkeys were the thing tech companies promised would kill the password — eventually. In 2026 that started to actually happen. The FIDO Alliance, the industry group behind the standard, says billions of passkeys now exist, and its latest Passkey Index found that at participating services an average of **36% of sign-ins** now use a passkey, up from 26% a year earlier. If a site has asked you to \"create a passkey\" recently, this is why." },

      { type: "h2", text: "What a passkey actually is" },
      { type: "p", text: "A passkey is a pair of cryptographic keys. The **public key** goes to the website. The **private key** stays on your device or in your password manager and never leaves it. When you sign in, the site sends a challenge, your device signs it after you unlock with your face, fingerprint or PIN, and the site checks the signature. No secret is ever typed, sent or stored on the server." },

      { type: "h2", text: "Why they're safer than passwords" },
      { type: "ul", items: [
        "**They can't be phished.** A passkey is tied to the real website's domain. A fake login page at a look-alike address simply can't use it, no matter how convincing it looks.",
        "**Nothing to leak.** Servers only store your public key. A breach of the site gives attackers nothing they can log in with.",
        "**No reuse.** Every passkey is unique to one site, so one breach can't unlock your other accounts.",
        "**Faster and more reliable.** The FIDO index found passkey sign-ins succeeded 93% of the time versus 78% for passwords plus traditional 2FA, and took far less time.",
      ]},

      { type: "callout", tone: "info", text: "Passkeys solve phishing, which is how most accounts actually get taken over. That's why security teams care more about them than about any password rule ever written." },

      { type: "h2", text: "The catches nobody mentions" },
      { type: "ul", items: [
        "**Your old password often still works.** Adding a passkey usually doesn't remove the password. If the site lets you, turn off password sign-in once the passkey is set up. Otherwise keep that password long, unique and in a manager.",
        "**Recovery is the weak point.** If you lose every device holding your passkeys, you fall back to the site's account recovery, which might be an email link or SMS code. Secure your email account first; it's the master key to everything else.",
        "**Ecosystem lock-in.** Passkeys saved to iCloud Keychain sync across Apple devices, and Google Password Manager across Android and Chrome. Moving between ecosystems has been clunky, though password managers are starting to support standard ways to export and import them.",
        "**Shared and work devices.** Don't save a passkey on a computer that isn't yours. Use your phone to sign in by scanning the QR code instead.",
      ]},

      { type: "h2", text: "How to switch, in order" },
      { type: "steps", items: [
        { title: "Choose where your passkeys live", text: "Your phone's built-in manager (Apple or Google) is fine for most people. A cross-platform password manager like Bitwarden, 1Password or Proton Pass is better if you mix Apple, Windows and Android." },
        { title: "Start with your email account", text: "Whoever controls your email can reset almost everything else. Add a passkey there first, then review its recovery options." },
        { title: "Then your Apple or Google account and your bank", text: "These are the accounts attackers want most. Look under Security or Sign-in settings for \"Passkeys.\"" },
        { title: "Add a second passkey or a hardware key", text: "Register a backup, such as a second device or a FIDO2 security key, so losing one phone doesn't lock you out." },
        { title: "Work outward as sites prompt you", text: "You don't need to hunt down every account. Say yes when a site offers a passkey, and keep everything else in your password manager." },
      ]},

      { type: "callout", tone: "good", text: "Not sure if a site supports passkeys? Look for \"Sign in with a passkey\" on the login page, or check the security settings once you're signed in. Most password managers also flag accounts where a passkey is available." },

      { type: "h2", text: "Learn more" },
      { type: "links", items: [
        { label: "FIDO Alliance — passkeys", url: "https://fidoalliance.org/passkeys/", note: "The standard, explained by the people who wrote it" },
        { label: "passkeys.directory", url: "https://passkeys.directory/", note: "Community list of sites that support passkeys" },
      ]},

      { type: "p", text: "Passwords won't disappear overnight, but the ones protecting your most important accounts can. Ten minutes this week on your email and bank does more for your security than any password rule you've ever been forced to follow." },
    ],
  },

  {
    slug: "where-to-report-cybercrime",
    title: "Been Hacked or Scammed? Here's Exactly Where to Report Cybercrime",
    description:
      "Official advisories and where to report cybercrime: CISA alerts, the MS-ISAC for state & local government, and the FBI's IC3 for filing complaints \u2014 what each is, when to use it, and how to file a report that actually goes somewhere.",
    date: "2026-06-22",
    readMins: 7,
    tags: ["reporting", "government"],
    body: [
      { type: "p", text: "When something goes wrong online \u2014 a drained account, a ransomware note, a wire that went to a stranger \u2014 most people freeze and tell no one. That is exactly what the criminals count on. Reporting fast does two things: it gives investigators the data they need to connect cases, and in fraud cases it can be the difference between freezing your money and losing it. Here is who to contact, and what each one actually does." },
      { type: "callout", tone: "info", text: "This guide focuses on U.S. reporting channels. If you are outside the U.S., the same steps apply \u2014 report to your national cybercrime unit or CERT and your local police instead (for example, Action Fraud in the UK or the ACSC in Australia)." },

      { type: "h2", text: "The three you'll actually use" },
      { type: "p", text: "Three names cover almost everything. The **FBI's IC3** is where individuals and businesses file complaints about online crime. **CISA** publishes advisories and takes reports of attacks on systems and infrastructure. The **MS-ISAC** is the support line for U.S. state, local, tribal and territorial (SLTT) government bodies. Pick by who you are and what was hit." },

      { type: "h2", text: "FBI IC3 \u2014 file a complaint" },
      { type: "p", text: "The Internet Crime Complaint Center (ic3.gov) is the FBI's front door for internet crime. If you lost money or data to an online scam or intrusion, this is the primary place to file. Your complaint is routed to the right field office and pooled with others \u2014 many takedowns start as a stack of IC3 reports that share one small detail." },
      { type: "ul", items: [
        "Business email compromise (BEC) and fraudulent wire transfers",
        "Ransomware and extortion demands",
        "Investment, crypto and romance scams",
        "Phishing that led to account takeover or identity theft",
        "Tech-support and government-impersonation fraud",
      ]},
      { type: "callout", tone: "good", text: "If money was just wired, file with IC3 immediately. The IC3 Recovery Asset Team can ask banks to freeze fraudulent transfers \u2014 but it works best when reported within about 72 hours, before the funds are moved on. Speed matters more than a perfect write-up." },

      { type: "h2", text: "CISA \u2014 advisories and incident reporting" },
      { type: "p", text: "The Cybersecurity and Infrastructure Security Agency (cisa.gov) is the U.S. government's defensive hub. For most people CISA is where you read **advisories** \u2014 plain warnings about actively exploited vulnerabilities and live threats. If you run systems and you've had an intrusion, or you spot something affecting critical services, CISA also takes incident reports at cisa.gov/report and shares the intelligence with defenders nationwide." },

      { type: "h2", text: "MS-ISAC \u2014 for state, local, tribal & territorial government" },
      { type: "p", text: "If you work for a U.S. city, county, school district, utility or other SLTT government body, the Multi-State Information Sharing and Analysis Center (run by the Center for Internet Security) is built for you. It operates a 24/7 security operations center, shares threat intelligence, and helps members respond to incidents. Many public-sector teams call the MS-ISAC SOC first, then file with IC3." },

      { type: "h2", text: "Don't forget the FTC (U.S. consumers)" },
      { type: "p", text: "For everyday fraud and scams, the Federal Trade Commission's ReportFraud.ftc.gov captures consumer complaints that feed enforcement. If your identity was stolen, IdentityTheft.gov is the standout resource \u2014 it builds you a personalized recovery plan and the official affidavits you'll need to dispute fraudulent accounts." },

      { type: "h2", text: "Before you file: gather this" },
      { type: "steps", items: [
        { title: "Save the evidence", text: "Screenshot emails, texts, transaction pages and error messages. Keep original emails \u2014 their headers carry the trail. Don't delete anything." },
        { title: "Map the money", text: "Note every amount, date, account number, wallet address and reference. For wires, get the exact send time \u2014 the recovery window is counted in hours." },
        { title: "Write a short timeline", text: "A few plain sentences: what happened, when you noticed, and what you did. Investigators act on a clear timeline far faster than a panicked paragraph." },
        { title: "Lock things down", text: "Change passwords from a clean device, turn on two-factor authentication, and call your bank or card issuer. Reporting and securing happen in parallel, not one after the other." },
      ]},

      { type: "h2", text: "Where to report \u2014 the links" },
      { type: "links", items: [
        { label: "FBI IC3 \u2014 file a complaint", url: "https://www.ic3.gov/", note: "Primary: online crime, fraud, ransomware, account takeover" },
        { label: "Report to CISA", url: "https://www.cisa.gov/report", note: "Attacks on systems & infrastructure; incident reporting" },
        { label: "CISA advisories", url: "https://www.cisa.gov/news-events/cybersecurity-advisories", note: "Live warnings on exploited vulnerabilities" },
        { label: "MS-ISAC", url: "https://www.cisecurity.org/ms-isac", note: "For U.S. state, local, tribal & territorial government" },
        { label: "FTC \u2014 ReportFraud", url: "https://reportfraud.ftc.gov/", note: "Consumer scams & fraud" },
        { label: "IdentityTheft.gov", url: "https://www.identitytheft.gov/", note: "Identity-theft recovery plan & affidavits" },
      ]},
      { type: "callout", tone: "warn", text: "If you're in immediate danger, or money is actively leaving your accounts right now, call your bank and local police first \u2014 then file online. Reports document the crime; they are not an emergency response." },

      { type: "p", text: "Want to watch what's being exploited before it reaches you? Our **Intel Radar** pulls the live CISA Known Exploited Vulnerabilities feed and links straight to these reporting channels, so the advisory and the place to report sit side by side." },
    ],
  },
  {
    slug: "fingerprinting-bigger-than-cookies",
    title: "Your Browser Fingerprint Is a Bigger Deal Than Cookies",
    description:
      "You can delete cookies and go incognito and still be followed across the web. The reason is fingerprinting — and almost nobody is told about it.",
    date: "2026-06-10",
    readMins: 6,
    tags: ["fingerprinting", "tracking"],
    body: [
      { type: "p", text: "Everyone knows about cookies. You clear them, you use incognito, you click 'reject all' on the banner, and you feel a little safer. The uncomfortable truth is that none of that stops the most durable form of tracking on the web: **browser fingerprinting**." },

      { type: "h2", text: "What a fingerprint actually is" },
      { type: "p", text: "When a page loads, it can quietly ask your browser dozens of harmless-looking questions. What fonts do you have? What graphics card renders your screen? What's your timezone, your screen size, your language, your exact browser build? Each answer is common on its own. Combined, they form a pattern unique enough to pick you out of millions — with no cookie required and no way for you to clear it." },
      { type: "callout", tone: "info", text: "The EFF's research found that the average browser is unique enough to be identified on its own. The signals are dull individually; together they're a name tag." },

      { type: "h2", text: "Why incognito doesn't save you" },
      { type: "p", text: "Private browsing forgets your history and cookies when you close the window. It does nothing about your fingerprint — your fonts, GPU, and screen are exactly the same in incognito as out of it. To a fingerprinting script, your 'private' window is the same device as always." },

      { type: "h2", text: "So what actually works?" },
      { type: "p", text: "You fight fingerprinting one of two ways: become **identical** to everyone else, or become **different on every visit**." },
      { type: "ul", items: [
        "**Identical:** Tor Browser and Mullvad Browser deliberately make every user look the same, so your fingerprint stops being yours.",
        "**Randomized:** Brave changes key signals per site, so the pattern never lines up across the web.",
      ]},

      { type: "h2", text: "See it for yourself" },
      { type: "p", text: "Abstract warnings don't land until you watch it happen. Run our **Fingerprint** tool and you'll see the exact signals being collected and roughly how rare your combination is. Then try it in Brave or Tor and watch the number change. That's the whole argument in one click." },

      { type: "p", text: "Cookies were the tracking story of the 2010s. Fingerprinting is the quieter, stickier story of right now — and the first step is simply knowing it exists." },
    ],
  },

  {
    slug: "data-brokers-selling-you",
    title: "Data Brokers Are Selling You. Here's How to Fight Back.",
    description:
      "There's a multibillion-dollar industry built on packaging up your name, address, habits, and relatives — and selling the file to anyone who pays. You can claw a lot of it back.",
    date: "2026-06-04",
    readMins: 7,
    tags: ["data brokers", "footprint"],
    body: [
      { type: "p", text: "You never signed up for it, but there are companies whose entire business is **you** — your address history, phone numbers, relatives, estimated income, shopping habits, and more, bundled into a profile and sold to marketers, employers, landlords, and anyone else willing to pay." },

      { type: "h2", text: "Where they get it" },
      { type: "p", text: "From everywhere. Public records (voter rolls, property deeds, court filings), loyalty cards, app permissions, warranty cards, social media, and other companies' breaches all feed the machine. Individually each scrap is trivial; aggregated, it's a dossier." },

      { type: "h2", text: "Why it matters" },
      { type: "ul", items: [
        "**Scammers** use broker data to make phishing and fraud calls convincing.",
        "**Stalkers and abusers** use people-search sites to find addresses.",
        "**Profiling** quietly shapes the prices, ads, and offers you see.",
      ]},

      { type: "h2", text: "How to fight back" },
      { type: "steps", items: [
        { title: "Opt out of the big people-search sites", text: "Spokeo, Whitepages, BeenVerified, Intelius, Radaris and MyLife all have removal pages. Our OSINT Self-Check links straight to them. It's tedious, but it works." },
        { title: "Lock down the inputs", text: "Deny apps your contacts and location, skip warranty cards, and use a separate email and a Google Voice number for signups so your real details don't spread further." },
        { title: "Consider a removal service", text: "If your time is worth more than the fee, services like DeleteMe or EasyOptOuts automate the opt-outs and re-check periodically." },
      ]},

      { type: "callout", tone: "warn", text: "Brokers often re-list you months later from fresh public records. Removal isn't one-and-done — plan to repeat it once or twice a year, or let a service handle the recurring part." },

      { type: "h2", text: "The realistic goal" },
      { type: "p", text: "You probably can't vanish completely — too many sources, too little regulation. But you can remove yourself from the easy, public, one-click lookups that do the most damage. That alone puts you ahead of almost everyone and makes you a far harder target." },
    ],
  },

  {
    slug: "vpns-wont-make-you-anonymous",
    title: "VPNs Won't Make You Anonymous (And That's OK)",
    description:
      "VPN ads promise invisibility. The reality is narrower — and understanding exactly what a VPN does is the difference between real protection and false confidence.",
    date: "2026-05-28",
    readMins: 6,
    tags: ["vpn", "myths"],
    body: [
      { type: "p", text: "If you believe the ads, a VPN is a magic invisibility cloak. It isn't. A VPN is a genuinely useful tool with a specific job — and the people who get burned are the ones who think it does more than it does." },

      { type: "h2", text: "What a VPN actually does" },
      { type: "p", text: "It encrypts the traffic between your device and the VPN server, then sends it on from that server's IP. So two things change: your **internet provider** can no longer see which sites you visit, and the sites you visit see the **VPN's IP** instead of yours." },

      { type: "h2", text: "What it does NOT do" },
      { type: "ul", items: [
        "It doesn't stop **fingerprinting** — sites still recognize your browser.",
        "It doesn't hide you from sites you **log into** — you just told them who you are.",
        "It doesn't make you anonymous to the **VPN provider** — you've moved your trust from your ISP to them.",
        "It doesn't block trackers, ads, or malware on its own.",
      ]},

      { type: "callout", tone: "info", text: "A VPN moves your trust; it doesn't remove it. The question isn't 'am I hidden?' — it's 'do I trust this provider more than my ISP?'" },

      { type: "h2", text: "When a VPN genuinely helps" },
      { type: "ul", items: [
        "On **public Wi-Fi**, to stop the network snooping on you.",
        "To keep your **ISP** from logging and selling your browsing.",
        "To hide your **IP and rough location** from the sites you visit.",
        "To reach content restricted to another region.",
      ]},

      { type: "h2", text: "Choosing one" },
      { type: "p", text: "Look for an independently audited **no-logs** policy, a base in a sensible jurisdiction, and a business model that isn't 'sell your data' — which rules out most 'free' VPNs. Pay for it; if it's free, you're usually the product. Our VPN comparison breaks down the honest trade-offs, including which providers don't even run affiliate programs." },

      { type: "p", text: "Used for the right job, a VPN is worth it. Just don't let the marketing convince you it's the only thing you need — real privacy is layers, and this is one of them." },
    ],
  },

  {
    slug: "claw-back-your-anonymity",
    title: "The Quiet Death of Online Anonymity — and How to Claw It Back",
    description:
      "Being anonymous online used to be the default. Now it takes deliberate effort. Here's how the ground shifted, and a realistic plan to take some of it back.",
    date: "2026-05-20",
    readMins: 7,
    tags: ["privacy", "strategy"],
    body: [
      { type: "p", text: "The early internet was anonymous by accident. You were a handle and an IP, and that was mostly it. Today, being unidentified online is something you have to actively engineer — and most people never realize the default flipped." },

      { type: "h2", text: "How we got here" },
      { type: "p", text: "Three things happened at once: tracking got cheaper, real-name accounts became the norm, and our whole lives moved onto a handful of platforms whose business model is knowing us. None of it required a conspiracy — just incentives all pointing the same way." },

      { type: "h2", text: "Why 'I have nothing to hide' misses the point" },
      { type: "p", text: "Privacy isn't about hiding wrongdoing. It's about control — over who knows what, in what context, for what purpose. You close the bathroom door not because something criminal is happening but because some things are simply yours. A profile assembled without your knowledge takes that choice away." },
      { type: "callout", tone: "info", text: "The goal isn't to disappear. It's to decide, deliberately, what you share — instead of leaking it by default." },

      { type: "h2", text: "A realistic plan" },
      { type: "p", text: "You don't have to go off-grid. Stack a few layers and you reclaim most of the ground without making your life miserable:" },
      { type: "steps", items: [
        { title: "See the problem", text: "Run the tracking and fingerprint tools so you know what's actually leaking. You can't fix what you can't see." },
        { title: "Harden the daily driver", text: "A private browser, a content blocker, blocked third-party cookies. This alone stops most everyday tracking." },
        { title: "Fix the foundations", text: "A password manager, unique passwords, and 2FA on everything that matters." },
        { title: "Shrink your footprint", text: "Opt out of data brokers, lock down phone permissions, and use private alternatives for search and messaging." },
      ]},

      { type: "h2", text: "Start small, but start" },
      { type: "p", text: "Nobody does all of this in a day, and you don't need to. Pick one layer this week. Anonymity online may not be the default anymore — but with a bit of effort, a real measure of it is still yours to take back. That's what the rebellion is: ordinary people deciding to opt out of being the product." },
    ],
  },

  {
    slug: "learn-ethical-hacking",
    title: "How to Actually Learn Ethical Hacking (Beginner to Pro)",
    description:
      "Want to learn to hack — the legal, useful way? Here's a real roadmap: the free platforms, the hands-on labs, the certs, and the one rule you can't break.",
    date: "2026-06-14",
    readMins: 8,
    tags: ["hacking", "learning", "career"],
    body: [
      { type: "p", text: "Ethical hacking — also called penetration testing — is finding security weaknesses **so they can be fixed**, with permission, before the bad guys find them. It's a real, well-paid career, and the wild part is you can learn most of it for free, hands-on, in your browser. Here's how to actually do it." },

      { type: "callout", tone: "warn", text: "The one rule: **only ever test systems you own or have explicit written permission to test.** Poking at someone else's site or network without authorization is a crime in most countries — full stop. The platforms below exist precisely so you have legal targets to practice on. Stay on them." },

      { type: "h2", text: "Start free, right in your browser" },
      { type: "p", text: "These give you guided, legal, beginner-friendly practice with zero setup:" },
      { type: "links", items: [
        { label: "TryHackMe", url: "https://tryhackme.com/", note: "Gamified, guided paths from absolute beginner up. The best place to start." },
        { label: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", note: "Free, world-class web-hacking labs from the makers of Burp Suite." },
        { label: "OverTheWire (Bandit)", url: "https://overthewire.org/wargames/bandit/", note: "Learn Linux and the command line through a hacking wargame." },
        { label: "picoCTF", url: "https://picoctf.org/", note: "Beginner capture-the-flag challenges built for students." },
      ]},

      { type: "h2", text: "Go hands-on" },
      { type: "p", text: "Once you've got the basics, these put you in front of realistic vulnerable machines:" },
      { type: "links", items: [
        { label: "Hack The Box", url: "https://www.hackthebox.com/", note: "Hack realistic vulnerable boxes; a rite of passage for pentesters." },
        { label: "HTB Academy", url: "https://academy.hackthebox.com/", note: "Structured courses that pair with the HTB labs." },
      ]},

      { type: "h2", text: "Build the fundamentals" },
      { type: "p", text: "Tools come and go; fundamentals are forever. Invest in:" },
      { type: "ul", items: [
        "**Networking** — how TCP/IP, DNS, and HTTP actually work. You can't attack what you don't understand.",
        "**Linux** — the command line is home base for security work. OverTheWire's Bandit teaches it painlessly.",
        "**A scripting language** — Python is the standard for writing quick tools and automating tasks.",
        "**How the web works** — requests, cookies, sessions, and APIs underpin most modern attacks.",
      ]},

      { type: "h2", text: "Certifications and the career path" },
      { type: "p", text: "Certs aren't strictly required, but they open doors and structure your learning. A common ladder: **CompTIA Security+** (foundations) → **eJPT** or **PNPT** (practical entry-level pentesting) → **OSCP** (the respected, hands-on benchmark). Along the way, **bug bounties** let you legally test real companies and get paid for it — the natural bridge from labs to the real world." },

      { type: "h2", text: "Build your own lab" },
      { type: "p", text: "The safest practice ground is one you own. Spin up **Kali Linux** in a virtual machine and attack deliberately vulnerable targets like **DVWA**, **Metasploitable**, or boxes from **VulnHub** — all on your own computer, isolated from the internet. You get unlimited practice and never touch a system you don't own." },

      { type: "callout", tone: "info", text: "The skills to defend and to attack are the same skills. What separates a security professional from a criminal is consent and intent. Keep both clean and this field will pay you well for the rest of your career." },
    ],
  },

  {
    slug: "bug-bounties-legal-hacking",
    title: "Bug Bounties: How to Hack Real Companies, Legally",
    description:
      "Bug bounty programs invite you to break into real systems and pay you for the vulnerabilities you find. Here's how the legal path to hacking actually works.",
    date: "2026-06-12",
    readMins: 5,
    tags: ["hacking", "bug bounty", "legal"],
    body: [
      { type: "p", text: "Here's something that surprises people: major companies will **pay you to hack them**. Bug bounty programs give security researchers legal permission to find and report vulnerabilities — in exchange for cash and recognition. It's the cleanest way to use offensive skills on real targets without breaking the law." },

      { type: "h2", text: "How it works" },
      { type: "p", text: "A company publishes a program with a **scope** (what you're allowed to test) and **rules of engagement**. You find a vulnerability inside that scope, write it up clearly, and submit it privately. If it's valid, you get a reward — anywhere from a thank-you to five figures for a serious bug. Start through a platform that handles the legal framework for you:" },
      { type: "links", items: [
        { label: "HackerOne", url: "https://www.hackerone.com/", note: "The largest bug bounty platform; thousands of programs." },
        { label: "Bugcrowd", url: "https://www.bugcrowd.com/", note: "Another major marketplace for vulnerability disclosure." },
        { label: "Intigriti", url: "https://www.intigriti.com/", note: "Europe-focused platform with a strong researcher community." },
      ]},

      { type: "h2", text: "Read the scope. Every single time." },
      { type: "p", text: "The scope is the line between legal research and a crime. If a domain or technique is **in scope**, you're authorized to test it. If it's **out of scope**, you are not — and testing it anyway can land you in serious legal trouble, bounty or not. When in doubt, ask the program first." },

      { type: "callout", tone: "warn", text: "Responsible disclosure means: report the bug privately, don't access or exfiltrate more data than needed to prove it, and give the company time to fix it before you talk about it publicly. Breaking that trust gets you banned — or prosecuted." },

      { type: "p", text: "If you've been grinding CTFs and lab boxes, bug bounties are where it gets real: real systems, real impact, real money — and a clean conscience. It's the destination the whole ethical-hacking path is pointing toward." },
    ],
  },
];

export function getPost(slug) {
  return POSTS.find((p) => p.slug === slug);
}
