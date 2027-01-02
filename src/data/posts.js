// Full blog posts. Same block format as guides, rendered by <Article/>.
// Inline markup supported in text: **bold** and `code`.

export const POSTS = [
  {
    slug: "irs-tax-scams-2027",
    title: "Tax Scams in 2027: How to Tell a Fake IRS Call, Text or Email From the Real Thing",
    description:
      "Scammers impersonate the IRS with refund texts, cloned voices and threatening robocalls. How the IRS really contacts you, the scams to expect this filing season, and how to stop someone filing a return in your name.",
    date: "2027-01-02",
    readMins: 6,
    tags: ["scams", "taxes", "identity-theft"],
    body: [
      { type: "p", text: "A text says your tax refund is ready and you just need to confirm your details. A voicemail says you owe back taxes and a warrant is on the way. Both are built to make you act before you think, and both tend to arrive around the time you're expecting to hear about your taxes anyway." },
      { type: "p", text: "The IRS hadn't announced an opening date for the 2027 filing season when we published this, but the deadline for most people is **April 15, 2027**. The scams don't wait for either. On November 30 the IRS warned that impersonators are using email, texts, social media, phone calls and letters, sometimes with personalized messages or **voice cloning**." },

      { type: "callout", tone: "warn", text: "The short version: the IRS normally contacts you first by mail. It texts or emails only if you opted in, and it never sends direct messages on social media. If a message about your taxes surprises you, don't use any link or number in it. Go to IRS.gov yourself." },

      { type: "h2", text: "How the IRS really contacts you" },
      { type: "ul", items: [
        "**Mail:** normally the first contact. Letters can be faked too, so look up the notice on IRS.gov before you pay or call.",
        "**Phone:** the IRS, or a private collection agency working for it, may call about an account. Genuine recorded messages point you to IRS.gov and don't give account details.",
        "**Text and email:** only if you signed up, for things like news bulletins or appointment reminders. Not to demand payment.",
        "**In person:** possible, but usually after a letter. Revenue officers and agents carry two forms of ID, and you can ask to see both.",
        "**Social media:** never. Any direct message from \"the IRS\" is fake.",
      ]},

      { type: "h2", text: "The scams to expect" },
      { type: "ul", items: [
        "**Refund and unpaid-tax messages.** A text, email or QR code leads to a copy of the IRS site that collects your Social Security number, bank details or login.",
        "**AI phone calls.** Robocalls, imitated voices and faked caller ID. The IRS put these on its 2026 \"Dirty Dozen\" list of tax scams. It says it doesn't leave urgent, threatening recorded messages, demand immediate payment or threaten arrest.",
        "**\"Let me help you set up your IRS account.\"** The \"helper\" uses your details to get into your account. Create it yourself at IRS.gov.",
        "**Ghost preparers.** Someone does your return for a fee but won't sign it or give their preparer number (PTIN). You're left responsible for whatever they filed.",
        "**Social media tax hacks.** Viral posts push credits most people can't claim, such as the so-called Self-Employment Tax Credit. Claiming one wrongly can mean a delayed refund, an audit or a penalty.",
      ]},

      { type: "h2", text: "The red flags" },
      { type: "ul", items: [
        "Pressure to act right now, or threats of arrest.",
        "A refund or tax benefit you weren't expecting.",
        "A demand for one unusual payment method, such as gift cards, crypto or a wire transfer.",
        "A link that isn't on irs.gov. Look at the end of the domain: `irs.gov.refund-status.com` belongs to refund-status.com, not the IRS.",
        "A caller who discourages you from hanging up and checking.",
        "Anyone asking for your IP PIN. The IRS says it will never ask for it by phone, email or text.",
      ]},

      { type: "h2", text: "How to protect yourself before you file" },
      { type: "steps", items: [
        { title: "Get an IRS Identity Protection PIN", text: "This six-digit number helps stop anyone else filing a return with your Social Security number. It's open to anyone with an SSN or ITIN who can verify their identity. The online tool is down for yearly maintenance until mid-January 2027, so set a reminder. Share the PIN only with your tax preparer, when you're ready to file." },
        { title: "Set up your IRS account yourself", text: "Type IRS.gov into your browser. Once you have an account, you can check for yourself whether a message about a balance or notice is true." },
        { title: "File early if you can", text: "A scammer can only file in your name if they get there before you do. Wait until you have all your forms, then don't sit on it." },
        { title: "Check your preparer", text: "They should sign the return and include their PTIN. Never sign a blank or incomplete return." },
        { title: "Lock down your email and tax software", text: "Use a unique password and turn on multi-factor login for both. Your email can be used to reset almost everything else." },
      ]},

      { type: "h2", text: "If you get a suspicious message" },
      { type: "ul", items: [
        "**Email:** don't reply or click. Forward it to phishing@irs.gov, then delete it.",
        "**Text:** forward it to 7726 (SPAM). You can also send the sender's number and the message to phishing@irs.gov with \"Text\" as the subject.",
        "**Call:** write down the number and hang up. Report it to the Treasury Inspector General for Tax Administration at 800-366-4484.",
      ]},

      { type: "h2", text: "If you already clicked, paid or shared your details" },
      { type: "steps", items: [
        { title: "Call your bank or card company", text: "Use the number on the back of your card. Ask them to stop or reverse the payment and watch the account." },
        { title: "Change any password you typed in", text: "Change it anywhere else you used it too, starting with your email." },
        { title: "Freeze your credit", text: "It's free at Equifax, Experian and TransUnion, and it helps stop new accounts being opened in your name." },
        { title: "Start a recovery plan", text: "IdentityTheft.gov gives you a step-by-step plan based on what was exposed." },
        { title: "If someone already filed as you", text: "A common sign is your e-filed return being rejected as a duplicate. File IRS Form 14039, the Identity Theft Affidavit, and request an IP PIN. If the IRS sent you Letter 5071C, 4883C or 5747C, skip the form and follow the letter." },
      ]},

      { type: "callout", tone: "good", text: "Caller ID and a familiar voice prove nothing anymore. Hanging up and contacting the agency yourself works against every version of this scam. We cover the family version in our post on AI voice clone scams." },

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "IRS: How to know it's the IRS", url: "https://www.irs.gov/help/how-to-know-its-the-irs", note: "How it contacts people, and how to check" },
        { label: "IRS: Pause. Verify. Report.", url: "https://content.govdelivery.com/accounts/USIRS/bulletins/4348532", note: "The November 30, 2026 warning" },
        { label: "IRS: Dirty Dozen tax scams for 2026", url: "https://www.irs.gov/newsroom/dirty-dozen-tax-scams-for-2026-irs-reminds-taxpayers-to-watch-out-for-dangerous-threats", note: "The most recent yearly list, from March 2026" },
        { label: "IRS: Get an IP PIN", url: "https://www.irs.gov/ippin", note: "Online, by mail or in person" },
        { label: "IRS: Report fake IRS messages", url: "https://www.irs.gov/phishing", note: "Where to send emails, texts and call details" },
        { label: "IRS: When to file an identity theft affidavit", url: "https://www.irs.gov/newsroom/when-to-file-an-identity-theft-affidavit", note: "Form 14039 explained" },
      ]},
    ],
  },
  {
    slug: "bytedance-ui-tars-mcp-cve-2026-81735",
    title: "ByteDance UI-TARS MCP Servers (CVE-2026-81735): A 10.0 Flaw in an AI Agent Tool Is Being Exploited, and npm Never Got the Fix",
    description:
      "MCP servers that ship with ByteDance's UI-TARS AI agent listen on every network interface with no password, so anyone who can reach them can run commands. Attackers are now trying it. The project is archived and the npm packages are still vulnerable.",
    date: "2026-12-31",
    readMins: 5,
    tags: ["vulnerabilities", "ai", "developers"],
    body: [
      { type: "p", text: "UI-TARS is an open-source AI agent from ByteDance that can drive a computer for you. It comes with small helper programs called MCP servers that give the AI tools: one runs shell commands, another reads and writes files. Those tools are meant to be used only by the AI on your own machine." },
      { type: "p", text: "**CVE-2026-81735**, rated a maximum 10.0, is about who else can use them. In HTTP mode the servers listen on every network interface instead of just your own machine, and they never ask for a password. Anyone who can reach the port can run commands as you. VulnCheck added it to its exploited list on December 26 after attackers hit its decoy servers." },

      { type: "callout", tone: "warn", text: "There's no npm update to install. ByteDance fixed the code on GitHub in July but never published it to npm, and archived the project in November. Removing the servers, or locking them down yourself, is the fix." },

      { type: "h2", text: "Who is affected" },
      { type: "ul", items: [
        "**Anyone running the UI-TARS MCP servers from npm in HTTP mode**, including @agent-infra/mcp-server-commands and @agent-infra/mcp-server-filesystem. The command and filesystem servers were downloaded more than 24,000 times between late August and late December.",
        "**Developers who added them to an AI setup and forgot.** If it's running on a laptop on hotel or office Wi-Fi, others on that network may be able to reach it.",
        "**Servers and cloud boxes** running them, where the port may be open to the internet.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "The documentation says the servers bind to localhost, the address only your own computer can reach. In practice, HTTP mode binds to all interfaces. Add the fact that there's no authentication at all, and the command server's run_command tool becomes a remote shell for anyone who finds it. The filesystem server lets outsiders read and write files in whatever folders you gave it." },
      { type: "p", text: "A second, related bug (GHSA-h392-jwjc-v348, rated 9.6) is still unpatched everywhere. Even a server that only listens on localhost doesn't check the Host header, so a malicious web page can use a trick called DNS rebinding to send it commands through your browser." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "Find out if you're running them", text: "Check your MCP and AI agent configs, package.json files and running processes for the @agent-infra MCP server packages and mcp-http-server." },
        { title: "Remove them if you can", text: "The project is archived and won't get fixes. If you don't actively need these servers, uninstall them." },
        { title: "If you must keep them, take them off the network", text: "Switch to stdio mode, which doesn't open a network port. If you need HTTP, start the server with --host 127.0.0.1 and block the port at your firewall." },
        { title: "Look for signs someone got in", text: "If a server was reachable from another machine, check the list below." },
        { title: "Rotate anything it could touch", text: "If it was exposed, rotate SSH keys, cloud credentials, API tokens and anything else readable by the user that ran the server." },
      ]},

      { type: "h2", text: "Signs of compromise" },
      { type: "ul", items: [
        "**Unexpected child processes** started by the MCP server, such as shells, curl, wget or PowerShell.",
        "**Connections to the server's port** from machines that aren't yours.",
        "**New or changed files** in the folders the filesystem server could reach.",
        "**New SSH keys, cron jobs or startup items** for the user account that ran the server.",
      ]},

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "The Hacker News: hackers exploit CVSS 10.0 ByteDance UI-TARS flaw", url: "https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html", note: "Affected npm packages, download counts and mitigations" },
        { label: "BleepingComputer: critical RCE flaw in ByteDance AI agent exploited", url: "https://bleepingcomputer.com/news/security/hackers-exploit-critical-rce-flaw-in-bytedance-ai-agent", note: "VulnCheck detection, fix status and the DNS rebinding bug" },
        { label: "SC Media brief", url: "https://www.scworld.com/brief/critical-vulnerability-in-bytedance-ai-tool-ui-tars-exploited-in-the-wild", note: "Short summary of the exploitation report" },
      ]},
    ],
  },
  {
    slug: "papercut-ng-mf-zero-day-cve-2026-160619",
    title: "PaperCut NG/MF Zero-Days (CVE-2026-160619 and More): Holiday Attacks Chain Print Server Bugs Into Remote Takeover",
    description:
      "Attackers chained up to four PaperCut NG/MF flaws to run code on internet-facing print servers before a fix existed. Two of the seven bugs are rated 9.2. Which versions fix it, what to do if you're on 24.x, and what to look for.",
    date: "2026-12-30",
    readMins: 5,
    tags: ["vulnerabilities", "printing", "patching"],
    body: [
      { type: "p", text: "PaperCut NG and MF manage printing for schools, offices and hospitals: who can print, how much, and to which printer. The Application Server at the center of it is connected to the user directory and often to email and scanning, which makes it a useful foothold for an attacker." },
      { type: "p", text: "On December 24, PaperCut warned customers that attackers were already chaining several unpatched flaws against internet-facing servers. It shipped fixes on December 29 for seven vulnerabilities. The worst two are rated 9.2: **CVE-2026-160619**, a Java deserialization bug that leads to remote code execution, and **CVE-2026-160620**, a privilege escalation. PaperCut says the attacker strung together up to four of the seven to get code running on the server." },

      { type: "callout", tone: "warn", text: "This isn't the PaperCut attack wave from August. It's a new set of bugs, so a server patched in the summer is still exposed. Versions 24.x and older get no fix at all." },

      { type: "h2", text: "Who is affected" },
      { type: "ul", items: [
        "**Every released version of PaperCut NG and PaperCut MF** before **26.0.8** and **25.0.15**, on Windows, Linux and macOS.",
        "**Version 24.x and older.** No patch is coming. Upgrade to 26, then to 26.0.8.",
        "**Most at risk:** Application Servers that can be reached from the internet, directly or through port forwarding or a reverse proxy.",
        "**Not affected:** PaperCut Hive, Pocket, Mobility Print and Print Deploy.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "None of the seven bugs alone is the whole story. They range from a weak way of generating login tokens that lets someone create accounts, to settings that non-admins can change, to an external API that leaks configuration, to a scan feature that writes files where it shouldn't. Chained, they move an attacker from the outside, to an account, to admin, to running their own Java code through the deserialization flaw. PaperCut has described the attacks as multi-stage and AI-assisted." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "Cut internet access first", text: "Block inbound access to the Application Server from the internet until you've updated and checked it. Look beyond the firewall: port forwards and reverse proxies count. Use a VPN for any remote admin." },
        { title: "Update", text: "Install 26.0.8 or 25.0.15. The built-in Check for upgrades option in the admin console finds them. On 24.x or older, upgrade to 26 first, then to 26.0.8." },
        { title: "Make sure your security tools are watching", text: "Confirm endpoint protection is running on the Application Server and that its logs are being kept somewhere off the box." },
        { title: "Check for a break-in", text: "Go through the list below even if the server was only briefly exposed. Exploits for patched bugs tend to appear within a day or two of the fix." },
        { title: "If you find anything, rebuild", text: "Wipe and rebuild the Application Server, restore from a backup taken before the suspicious activity, and reset the credentials it used for the directory, email and scanning." },
      ]},

      { type: "h2", text: "Signs of compromise" },
      { type: "ul", items: [
        "**Admin or user accounts** that nobody created.",
        "**Configuration or permission changes** you can't trace to your team.",
        "**Unfamiliar JAR or plugin files**, especially in the server's lib-ext folder.",
        "**Scan actions** nobody set up, and unexplained service restarts.",
        "**Truncated or edited logs**, such as server.log, and outbound connections from the Application Server to addresses you don't recognize.",
      ]},

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "BleepingComputer: PaperCut patches seven flaws exploited in zero-day attacks", url: "https://www.bleepingcomputer.com/news/security/papercut-patches-seven-flaws-exploited-in-zero-day-attacks/", note: "All seven CVEs, scores, fixed versions and indicators" },
        { label: "Field Effect: active exploitation of NG/MF zero-days", url: "https://fieldeffect.com/blog/active-exploitation-of-zero-day-vulnerabilities-in-ngmf-servers", note: "PaperCut's advance warning, unaffected products and hunting advice" },
        { label: "PaperCut NG/MF security bulletin (29 Dec 2026)", url: "https://www.papercut.com/kb/Main/papercut-ng-mf-security-bulletin-29-dec-2026/", note: "The vendor's bulletin" },
      ]},
    ],
  },
  {
    slug: "halopsa-halo2shell-cve-2026-160777",
    title: "HaloPSA \"Halo2Shell\" Zero-Day (CVE-2026-160777): Self-Hosted Help Desks Hit Hours After a Public Exploit",
    description:
      "A 9.8-rated HaloPSA flaw lets attackers go from no account to SYSTEM on the server. A working exploit went public on Dec 27 and attacks on unpatched self-hosted servers followed. Which versions fix it and what to check.",
    date: "2026-12-29",
    updated: "2027-01-02",
    readMins: 5,
    tags: ["vulnerabilities", "msp", "patching"],
    body: [
      { type: "callout", tone: "warn", text: "**Update, January 2, 2027:** CISA confirmed this flaw is being exploited and added it to its Known Exploited Vulnerabilities list on December 31. Federal agencies have until **January 3** to patch. Everyone else running HaloPSA themselves should treat that as their deadline too. The fixed versions haven't changed: 2.250.115 (stable) and 2.264.9 (beta)." },

      { type: "p", text: "HaloPSA is ticketing and business software used by IT service providers (MSPs) and internal IT teams. It tends to hold the keys to everything: client contacts, passwords and API tokens for other tools, and integrations with remote management systems. A HaloPSA server that falls can hand an attacker a path into every customer it serves." },
      { type: "p", text: "On December 27 a researcher published a working exploit chain called **Halo2Shell**. It needs no account and ends with commands running as SYSTEM on the server. Halo confirmed the zero-day within about an hour, took its hosted platform offline as a precaution, and patched it. Halo has since said attackers are exploiting unpatched self-hosted servers. The flaw is tracked as **CVE-2026-160777** and rated 9.8." },

      { type: "callout", tone: "info", text: "Halo-hosted (cloud) customers were patched and brought back online by the morning of December 28, and Halo says its log review found no sign of a hosted breach. The urgent work is on self-hosted servers." },

      { type: "h2", text: "Who is affected" },
      { type: "ul", items: [
        "**Self-hosted HaloPSA** older than **2.250.115** (stable) or **2.264.9** (beta).",
        "**Test and UAT servers** count too. They often hold copies of real data and get patched last.",
        "**MSPs' customers**, indirectly, if their provider's HaloPSA server holds credentials for their systems.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "The chain starts with a request to the ticket API that doesn't require a login. From there the attacker creates an admin API key, resets an administrator's password, and abuses the email template preview, which hands content to an HTML-to-image tool on the server. That tool ends up launching PowerShell as SYSTEM. Halo later found a second way in through the knowledge base voting endpoint." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "Take self-hosted servers offline", text: "Halo's own advice. Include test and UAT instances. If you truly can't, apply Halo's web application firewall rules for the ticket and knowledge base vote endpoints until you can update." },
        { title: "Snapshot and save logs first", text: "Take a server snapshot and copy the IIS logs somewhere else before you change anything, so you can investigate later." },
        { title: "Update", text: "Install 2.250.115 or later on the stable track, or 2.264.9 or later on beta." },
        { title: "Look for signs of a break-in", text: "Use the checks below. A clean result isn't proof, because the exploit is public and attackers can vary it." },
        { title: "If anything turns up, assume the keys are gone", text: "Isolate the server, then from a clean machine rotate every password, API key and integration token stored in HaloPSA, including RMM, email and accounting connections. Warn clients whose credentials were stored there." },
      ]},

      { type: "h2", text: "Signs of compromise" },
      { type: "ul", items: [
        "**Anonymous POST requests to /api/Tickets** followed by calls to /api/EmailTemplate/preview in the IIS logs.",
        "**A user agent of Halo2Shell/1.0**, the default in the public exploit.",
        "**New admin API keys or applications** nobody created, and admin password resets you can't explain.",
        "**w3wp.exe starting wkhtmltoimage.exe, then cmd.exe and powershell.exe**, especially hidden PowerShell with -EncodedCommand running as SYSTEM.",
        "**Unexpected .ps1 or .exe files** in the attachments folders, and outbound connections to odd ports such as 4444.",
      ]},

      { type: "h2", text: "What's new since we first posted" },
      { type: "ul", items: [
        "**Look back further than December 27.** Security firm Lupovis says someone was probing one Halo customer's ticket creation feature on December 2 to 4, weeks before the exploit went public. Halo is treating that as a separate case and says it found no evidence of a working token, admin access or access to customer data. Checking your logs from December 1 costs little.",
        "**Scanning is widespread and automated.** Halo reports attackers sweeping the internet for HaloPSA servers with AI-driven attack tools, so an unpatched server is likely to be found.",
        "**Cryptomining seen.** Lupovis also linked the flaw to attacks that install Monero miners. A server that suddenly runs hot is worth a look.",
        "**Halo's extra advice:** require single sign-on or multi-factor login for agents, and remove API applications you don't use.",
      ]},

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "The Hacker News: CISA orders agencies to patch HaloPSA", url: "https://thehackernews.com/2027/01/cisa-orders-federal-agencies-to-patch.html", note: "January 3 deadline, early probing and Halo's latest statements" },
        { label: "Security Affairs: HaloPSA added to CISA's exploited list", url: "https://securityaffairs.com/207013/security/u-s-cisa-adds-halo-service-solutions-halopsa-flaw-to-its-known-exploited-vulnerabilities-catalog.html", note: "Exploitation details, including cryptomining" },
        { label: "Huntress: Halo2Shell", url: "https://www.huntress.com/blog/halo2shell-halopsa", note: "Timeline, how the chain works, indicators and mitigations" },
        { label: "GazeWire: HaloPSA tells self-hosted customers to go offline", url: "https://gazewire.com/technology-innovation/cybersecurity/halopsa-warns-self-hosted-customers-to-shut-down-servers-as-zero-day-is-exploited", note: "Halo's response and exploitation attempts" },
        { label: "Junglewise on CVE-2026-160777", url: "https://junglewise.com/threats/cve-2026-160777-halopsa-prior-to-2-250-115-and-beta-builds-prior-to-2-264-9", note: "Score, fixed versions and dates" },
      ]},
    ],
  },
  {
    slug: "sonicwall-sma1000-cve-2026-152654",
    title: "SonicWall SMA1000 Login Bypass (CVE-2026-152654): Attackers Can Change Your VPN Gateway's Settings Without a Password",
    description:
      "A 9.8-rated flaw in the SMA1000 management API lets anyone who can reach it read the config and change security settings. CISA confirmed exploitation on Dec 28. The fixed firmware and how to check your appliance.",
    date: "2026-12-29",
    readMins: 4,
    tags: ["vulnerabilities", "vpn", "patching"],
    body: [
      { type: "p", text: "SonicWall's Secure Mobile Access 1000 series is a remote access gateway: it's how many companies let staff reach internal apps from home. **CVE-2026-152654** is a hole in the appliance's management API that skips the login check entirely." },
      { type: "p", text: "Anyone who can reach the management console can read the appliance's configuration and change its security settings. If SSH is reachable too, that can lead to control of the underlying operating system. It's rated 9.8, and CISA added it to its Known Exploited Vulnerabilities list on December 28." },

      { type: "callout", tone: "warn", text: "The configuration of a remote access gateway is a map of your network: internal hostnames, authentication servers and sometimes stored secrets. Treat a config exposure as serious even if nothing else changed." },

      { type: "h2", text: "Who is affected" },
      { type: "ul", items: [
        "**SMA 6210, 7210 and 8200v** (virtual) appliances on firmware **12.4.3-03670 or earlier**.",
        "**Most at risk:** appliances whose management interface or SSH can be reached from the internet.",
        "This is the SMA**1000** line. Check SonicWall's advisory for whether other SMA models apply to you.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "The management console exposes a REST API that admins use to configure the box. One route into it doesn't enforce authentication (CISA classes it as an authentication bypass using an alternate path). An attacker sends requests straight to the API and gets admin-level reads and writes, no username or password needed." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "Upgrade the firmware", text: "Install 12.4.3-04052 or later. Confirm the exact build against SonicWall advisory SNWLID-2026-0024 before you start." },
        { title: "Close the management door", text: "At an upstream firewall, allow the management interface only from named admin networks and block or tightly limit inbound SSH. Do this even after patching." },
        { title: "Review what changed", text: "Compare the current configuration against a known-good backup. Look closely at authentication settings, SSH settings and allowed hosts." },
        { title: "Hunt from mid-December", text: "The CVE went public on December 17. Review management API and SSH logs from at least then." },
        { title: "If you find tampering, rebuild", text: "Reinstall from a known-good image and rotate every credential the appliance knew: admin accounts, directory service accounts, certificates and keys." },
      ]},

      { type: "h2", text: "Signs of compromise" },
      { type: "ul", items: [
        "**Management API requests that succeeded** without an admin login, or from outside your admin networks.",
        "**Configuration exports** nobody asked for.",
        "**SSH changes:** new authorized keys, new allowed hosts, or logins from addresses you don't know.",
        "**New or changed accounts, scheduled tasks or startup scripts** on the appliance.",
      ]},

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "Security Affairs: CISA adds SonicWall SMA1000 to KEV", url: "https://securityaffairs.com/206828/security/u-s-cisa-adds-sonicwall-sma1000-six-apart-movable-type-and-rocket-flaws-to-its-known-exploited-vulnerabilities-catalog.html", note: "Affected models, fixed firmware and SonicWall's guidance" },
        { label: "Tech Insider: 3 days to patch", url: "https://tech-insider.org/sonicwall-sma1000-cve-2026-152654-cisa-kev-3-days-due-dec-31/", note: "Affected builds, timeline and hunting checks" },
      ]},
    ],
  },
  {
    slug: "trellix-hx-zero-day-cve-2026-13403",
    title: "Trellix HX Zero-Day (CVE-2026-13403): Attackers Took Over the Server That Runs Your Endpoint Security",
    description:
      "A 10.0-rated flaw in the Trellix HX console lets anyone who can reach it run commands without logging in, and Trellix confirmed attacks on customers. Which Security Content level fixes it, why a patch alone isn't enough, and how to check.",
    date: "2026-12-24",
    readMins: 5,
    tags: ["vulnerabilities", "edr", "patching"],
    body: [
      { type: "p", text: "Trellix HX (formerly FireEye HX) is an endpoint detection and response product. Agents on every laptop and server report back to a central HX controller, and that controller can push actions to all of them. If an attacker controls it, they control a tool that's trusted on every machine in the company." },
      { type: "p", text: "That is what **CVE-2026-13403** allows. It's rated 10.0 out of 10, needs no login, and Trellix says it confirmed exploitation at a small number of HX customers on December 5. Two related bugs fixed at the same time, **CVE-2026-107105** and **CVE-2026-107101**, also need no login. The Dutch national cyber center says all three have been abused." },

      { type: "callout", tone: "warn", text: "Installing the fix does not clean up an appliance that was already broken into. Trellix says on-box checks can't be trusted on a compromised controller, and a clean result only counts after a reboot." },

      { type: "h2", text: "Who is affected" },
      { type: "ul", items: [
        "**HX Primary** controllers on versions **10.0.5, 10.0.4, 10.0.2, 10.0.1 and 5.3.0 to 5.3.3**.",
        "**HX-DMZ** appliances on **10.0.4 and 10.0.5**.",
        "**Most at risk:** controllers or DMZ appliances whose agent-facing web service can be reached from the internet. That's common, so laptops can check in from home.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "The controller has a PDF-generation feature that answers requests without checking who's asking. It can be tricked into making requests on the attacker's behalf (server-side request forgery, CWE-918), and that leads to commands running on the controller. The other two bugs bypass login checks and let an attacker upload files." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "Check the Security Content level on every appliance", text: "HX Primary 10.0.x and 5.3.3 need 999.108 (999.208 for Managed Defense) or higher. HX Primary 5.3.0 to 5.3.2 need 999.109 (999.209) or higher. HX-DMZ needs 999.110 (999.210) or higher." },
        { title: "Handle HX-DMZ appliances separately", text: "Disconnect them from the network and install HX-DMZ Hotfix 1, which Trellix says is required on top of the Security Content update." },
        { title: "Offline or manual installs", text: "On HX Primary 10.0.5 you can install Hotfix 22, 24 and 25 by hand. Online appliances started getting Hotfix 25 automatically on December 12. No reboot is needed to apply it." },
        { title: "Shrink what's exposed", text: "Take the controller and DMZ appliances off the open internet, or put an inspecting proxy in front that blocks the /femex/ path and anything that isn't agent traffic. Limit the web console, SSH and port 3000 to trusted admin networks." },
        { title: "Ask Trellix for the indicators", text: "Trellix hasn't published its indicators of compromise. Request them and its check script from support, copy the HX logs to another system, then run the check and reboot." },
        { title: "If anything turns up, rebuild", text: "Rotate the HX PKI keys and redeploy agents. Rebuilding the appliance from a clean image is the safest route." },
      ]},

      { type: "h2", text: "Signs of compromise" },
      { type: "ul", items: [
        "**Requests to the PDF or /femex/ paths** on the controller from addresses that aren't your agents.",
        "**New or changed files** on the controller that don't match a Trellix update.",
        "**Agent tasks or acquisitions** nobody on your security team started.",
        "**Outbound connections** from the controller to hosts outside Trellix's update and cloud services.",
        "**Any hit** from the indicator check Trellix gives you on request.",
      ]},

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "Trellix security update for HX appliances", url: "https://www.trellix.com/trust/security-update-for-trellix-hx-appliances/", note: "Affected versions, Security Content levels, hotfixes and steps" },
        { label: "Rescana on CVE-2026-13403", url: "https://www.rescana.com/post/trellix-hx-console-cve-2026-13403-flaw-lets-attackers-run-commands-without-a-login-confirm-hotfixes-now", note: "Score, timeline and national CERT advice" },
        { label: "Mallory: Trellix HX emergency fixes", url: "https://mallory.ai/stories/01a2a149-f98b-75ca-8fbf-a2ccbdf3251c", note: "Summary of the three CVEs and European warnings" },
      ]},
    ],
  },
  {
    slug: "servicenow-sandbox-escape-cve-2026-138442",
    title: "ServiceNow Sandbox Escape (CVE-2026-138442): Attackers Ran Code on Instances Without Logging In",
    description:
      "A 9.3-rated ServiceNow AI Platform bug lets anyone on the internet break out of the scripting sandbox and run code. CISA confirmed exploitation on Dec 22. Hosted instances are fixed; self-hosted ones need action now.",
    date: "2026-12-23",
    readMins: 4,
    tags: ["vulnerabilities", "saas", "patching"],
    body: [
      { type: "p", text: "ServiceNow runs IT tickets, HR requests, asset records and a lot of internal automation for big companies. That makes an instance a treasure chest: it holds employee data, integration passwords and connections into almost every other system." },
      { type: "p", text: "**CVE-2026-138442** lets an attacker with no account escape ServiceNow's script sandbox and run their own code on an instance. ServiceNow rates it 9.3 (critical) and says it saw limited exploitation before it shipped the fix. CISA added it to its Known Exploited Vulnerabilities list on December 22 and gave federal agencies until Christmas Day to deal with it." },

      { type: "callout", tone: "info", text: "If ServiceNow hosts your instance (the normal SaaS setup), ServiceNow has already patched it. The urgent work is for self-hosted and partner-managed instances, and for anyone whose instance may have been hit before the fix." },

      { type: "h2", text: "Who is affected" },
      { type: "ul", items: [
        "**Self-hosted ServiceNow AI Platform** instances on builds released before the December 2026 fixes, across the Yokohama, Zurich and newer release families.",
        "**Partner-managed instances.** Ask your partner which build you're on and when it was patched.",
        "**ServiceNow-hosted instances** are already updated, but customers that ServiceNow contacted about exploitation should treat their instance as possibly compromised.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "ServiceNow lets admins write server-side scripts, and it runs them inside a sandbox that limits which parts of the platform a script can touch. This bug is an \"unsafe reflection\" flaw (CWE-470): input from outside the system can choose which internal code gets loaded. An attacker uses that to reach code the sandbox was meant to block, with no login and no help from a user." },
      { type: "p", text: "The vendor's own statements haven't fully lined up. An early customer note reportedly said there was no sign of malicious use, while the CVE record says exploitation was detected. CISA's listing settles it: treat it as exploited." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "List every instance", text: "Production, dev, test and any sub-production clones. Note who runs each one: ServiceNow, a partner, or your own team." },
        { title: "Update self-hosted instances now", text: "Install the fixed build for your release family from ServiceNow advisory KB3241765. Don't wait for a normal upgrade window." },
        { title: "Check the other two December fixes", text: "The same batch fixed CVE-2026-129922 (cross-site scripting, 8.7) and CVE-2026-133518 (access control, 6.9). Make sure your build covers all three." },
        { title: "Look back for earlier abuse", text: "Exploitation happened before the patch. Review instance logs from before your fix date, even if ServiceNow patched you." },
        { title: "Rotate what the instance holds", text: "If anything looks off, rotate the credentials stored in ServiceNow for integrations, MID Servers, cloud accounts and directories." },
      ]},

      { type: "h2", text: "Signs of compromise" },
      { type: "ul", items: [
        "**Script records, scheduled jobs or business rules** that nobody on your team created or changed.",
        "**New admin accounts** or role changes you can't trace to a ticket.",
        "**Unusual outbound calls** from the instance or MID Servers to hosts you don't recognize.",
        "**Bulk exports** of user, HR or CMDB tables.",
        "**A notice from ServiceNow** saying your instance showed signs of exploitation. Open a support case if you got one.",
      ]},

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "MLQ.ai: CISA sets Christmas Day deadline", url: "https://mlq.ai/news/cisa-gives-agencies-until-christmas-day-to-patch-exploited-servicenow-flaw/", note: "Score, exploitation statement and hosted vs self-hosted" },
        { label: "Shattered.io on the Dec 22 KEV additions", url: "https://shattered.io/cisa-kev-servicenow-ai-platform-apple-ios-cve-2026-138442-cve-2026-145459-dec-23/", note: "Release families affected and response steps" },
        { label: "Netizen Monday Security Brief, Dec 21", url: "https://blog.netizen.net/2026/12/21/netizen-monday-security-brief-12-21-2026/", note: "The other two December ServiceNow fixes and the conflicting statements" },
      ]},
    ],
  },
  {
    slug: "mitel-micollab-cve-2026-146868",
    title: "Mitel MiCollab Under Attack Again: 8 Exploited Flaws (CVE-2026-146868 and More) Let Attackers Plant Web Shells",
    description:
      "Mitel confirms attackers are exploiting eight bugs in MiCollab and MiVoice Business SVI, including a 9.9-rated file upload flaw. Which versions are hit, the fix, and where to look for web shells.",
    date: "2026-12-21",
    readMins: 5,
    tags: ["vulnerabilities", "voip", "patching"],
    body: [
      { type: "p", text: "Mitel MiCollab is the unified communications server many companies use for softphones, conferencing and voicemail. On December 18, Mitel confirmed that attackers are exploiting **eight separate flaws** in MiCollab and in MiVoice Business Solution Virtual Instance (MiVB SVI), and CISA added them to its Known Exploited Vulnerabilities list the same day." },
      { type: "p", text: "The worst is **CVE-2026-146868**, a 9.9-rated file upload bug. Others let an attacker run commands without logging in at all. Mitel warns that the damage gets worse when attackers chain them together, which is what's happening." },

      { type: "callout", tone: "warn", text: "This is the second MiCollab emergency in about a month. A separate set of five flaws (fixed in November under advisory MISA-2026-0012) was also exploited. Patching for November does not cover these eight." },

      { type: "h2", text: "Who is affected" },
      { type: "ul", items: [
        "**Mitel MiCollab 10.3 (10.3.0.18) and earlier.**",
        "**MiVoice Business SVI R2.1.0.9-5 and earlier.**",
        "**End-of-support Mitel versions.** Mitel doesn't test these, so treat them as vulnerable.",
        "**Most at risk:** servers whose web portal or conferencing pages are reachable from the internet.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "The eight bugs cover most of the classic mistakes: four command injection flaws (two need no login), a file upload flaw that lets a logged-in user drop any file on the server, hard-coded credentials, a SQL injection, and a local bug that turns a foothold into root." },
      { type: "ul", items: [
        "**CVE-2026-146868** (9.9): arbitrary file upload.",
        "**CVE-2026-146888** (9.0): command injection without a login, if the attacker knows an active conference ID.",
        "**CVE-2026-155112** (8.8) and **CVE-2026-155111** (8.1): command injection.",
        "**CVE-2026-155117** (7.8): privilege escalation to root.",
        "**CVE-2026-146859** (7.2): command injection. **CVE-2026-146857** (7.2): SQL injection.",
        "**CVE-2026-146879** (6.5): hard-coded credentials, which hands attackers the login some of the other bugs need.",
      ]},
      { type: "p", text: "Researchers have seen attackers hide commands inside the filenames of uploaded conference files, then write web shells into the server's slides folder and use them to harvest credentials and data." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "Find every MiCollab and MiVB SVI server", text: "Include virtual instances and lab boxes. Check which version each one runs and whether it can be reached from the internet." },
        { title: "Save logs before you change anything", text: "Export server logs and pull copies from your firewall, reverse proxy and MiVoice Border Gateway. Attackers have edited on-box logs in earlier MiCollab break-ins, so upstream logs are more trustworthy." },
        { title: "Patch", text: "Upgrade MiCollab to 10.3 HF1 (10.3.0.105) or later, and MiVB SVI to R2.1.0.9-6 or later. NHS England advises doing internet-facing servers within 24 hours and the rest within 72." },
        { title: "Harden while you schedule the upgrade", text: "If you can't patch today, apply Mitel's hardening script from KB000129466 and block internet access to the web portal and conferencing pages." },
        { title: "Upgrade anything out of support", text: "Old Mitel versions won't get a fix. Move them to a supported release or take them off the network." },
      ]},

      { type: "h2", text: "Signs of compromise" },
      { type: "ul", items: [
        "**Unexpected .php, .sh, .log or .out files** in /home/e-smith/awc/slides/.",
        "**Odd filenames** in conference schedule uploads, especially ones containing shell characters like ; | or $( ).",
        "**Outbound connections** from the MiCollab server you can't explain, such as long-lived HTTPS sessions or tunnels.",
        "**The server's LDAP or directory account** logging in at odd times or to machines it normally doesn't touch.",
        "If you find any of these, patching isn't enough: rebuild the server from clean media and rotate every password and key it stored.",
      ]},

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "NHS England cyber alert CC-4925", url: "https://digital.nhs.uk/cyber-alerts/2026/cc-4925", note: "All eight CVEs, affected and fixed versions, and patch timelines" },
        { label: "Mitel confirms exploitation (Crypto Briefing)", url: "https://cryptobriefing.com/mitel-confirms-micollab-mivoice-exploitation/", note: "News coverage of the December advisory" },
        { label: "Field Effect on the November MiCollab attacks", url: "https://fieldeffect.com/blog/active-exploitation-micollab", note: "How an earlier MiCollab break-in unfolded, minute by minute" },
      ]},
    ],
  },
  {
    slug: "barracuda-esg-cve-2026-151754",
    title: "Barracuda Email Gateway Flaw (CVE-2026-151754): Attackers Get Root Through the Appliance's Own Logs, Then Erase Their Tracks",
    description:
      "A 9.2-rated bug in Barracuda Email Security Gateway lets attackers plant commands in the mail log and run them as root, and they've been wiping log entries afterward. Which patch you need, why November's fixes don't cover it, and how to check for a break-in.",
    date: "2026-12-18",
    readMins: 5,
    tags: ["vulnerabilities", "email", "patching"],
    body: [
      { type: "p", text: "Barracuda's Email Security Gateway (ESG) sits in front of a company's mail server and filters spam and malware out of incoming email. On December 16, Barracuda disclosed **CVE-2026-151754**, a flaw that lets an attacker run commands on the appliance without a password. It's rated 9.2 out of 10, and CISA added it to its Known Exploited Vulnerabilities list on December 17." },
      { type: "p", text: "Barracuda says attackers have already used it against a limited number of appliances. In those break-ins they got root access, installed files that survive a reboot, and deleted log entries to cover what they'd done." },

      { type: "callout", tone: "warn", text: "This is a different bug from the two Barracuda fixed in November (CVE-2026-116606 and CVE-2026-111560). If you patched for those and stopped, you're still exposed to this one." },

      { type: "h2", text: "Who is affected" },
      { type: "ul", items: [
        "**Barracuda Email Security Gateway** hardware and virtual appliances on firmware **9.4.x, 9.3.x and 9.2.x** without patch BNSF-40690.",
        "**Firmware 9.1.x and older.** No patch is coming for these. They need a full upgrade to 9.4.0.033.",
        "**Most at risk:** appliances whose web interface can be reached from the internet.",
        "Barracuda says no other Barracuda products are known to be affected.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "The attack has two steps. First, the attacker gets crafted text written into the appliance's mail log, for example inside an email's metadata. Then they call a part of the web interface that doesn't check for a login and that reads those log entries without cleaning them up. The planted text gets run as a command. Barracuda classes it as missing authentication (CWE-306) combined with OS command injection (CWE-78)." },
      { type: "p", text: "The irony is that the logs meant to record what happened on the box became the way in, and attackers then cleaned those same logs to hide." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "Save logs and a config backup first", text: "Before changing anything, export the appliance's logs and configuration. If you forward logs to a SIEM or syslog server, those copies are your most trustworthy record, since on-box logs may have been edited." },
        { title: "Check firmware and patch status", text: "On every appliance, including virtual ones, confirm the firmware version and whether BNSF-40690 is applied. Appliances with automatic patching on should already have it." },
        { title: "Patch or upgrade", text: "On 9.2.x to 9.4.x, apply BNSF-40690. On 9.1.x or older, upgrade to firmware 9.4.0.033. Appliances that are several versions behind may need more than one update." },
        { title: "Lock down the web interface", text: "Allow access to the ESG admin interface only from trusted management networks, never the open internet. Then turn on automatic patching." },
        { title: "If you see signs of a break-in, rebuild", text: "The patch doesn't remove anything an attacker already planted. Rebuild or replace the appliance from known-good firmware, rotate its passwords, certificates, API keys and directory credentials, and contact Barracuda Support." },
      ]},

      { type: "h2", text: "Signs of compromise" },
      { type: "ul", items: [
        "**Unexpected files** on the appliance.",
        "**Scheduled tasks** that nobody created.",
        "**Gaps in the appliance's logs**, or a sudden drop in log volume. Compare on-box logs against copies forwarded elsewhere.",
        "**Changed mail-flow, relay or routing settings**, and unusual activity from the appliance toward your mail and directory servers.",
        "Barracuda says it is contacting customers whose appliances show signs of compromise.",
      ]},

      { type: "p", text: "One side effect to plan for if you're moving to the 9.4 branch: Bayesian spam databases from older versions need retraining, and messages signed with rsa-sha1 will fail DKIM checks." },

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "Barracuda advisory", url: "https://trust.barracuda.com/security/cve-2026-151754", note: "Affected firmware, patch BNSF-40690 and recommended steps" },
        { label: "Cloud Security Alliance research note", url: "https://labs.cloudsecurityalliance.org/research/csa-research-note-barracuda-esg-cve-2026-151754-log-injectio/", note: "How the log injection works and incident response advice" },
        { label: "Security Affairs via InfoSec Today", url: "https://www.infosectoday.io/u-s-cisa-adds-barracuda-drupal-and-ping-identity-pingam-flaws-to-its-known-exploited-vulnerabilities-catalog/", note: "CISA KEV addition on December 17" },
      ]},
    ],
  },
  {
    slug: "cisco-asa-ftd-vpn-cve-2026-131524",
    title: "Cisco ASA and FTD VPN Flaw (CVE-2026-131524): A Perfect-10 Bug Gives Attackers Root on Your Firewall",
    description:
      "Attackers have been exploiting a CVSS 10 flaw in the VPN web server of Cisco Secure Firewall ASA and FTD since at least November. The fix has quietly existed since September. Who's exposed, which release to install, and why you should check for intruders too.",
    date: "2026-12-17",
    readMins: 5,
    tags: ["vulnerabilities", "patching", "network"],
    body: [
      { type: "p", text: "Cisco's Adaptive Security Appliance (ASA) and Firewall Threat Defense (FTD) software run on a huge number of company firewalls, and many of them double as the VPN that remote staff connect through. **CVE-2026-131524** is a bug in that VPN's web server. Crafted web requests can either crash the firewall or let an attacker run code on it as root, with no login. It scores the maximum 10.0." },
      { type: "p", text: "Cisco published its advisory on December 16 and says it learned of attacks in November. CISA added the flaw to its Known Exploited Vulnerabilities list the same day and gave federal agencies until December 19 to patch and check for compromise." },

      { type: "callout", tone: "warn", text: "The fixed releases have been out since September 2026, shipped as part of a hardening update before the bug was public. If you've kept up with updates you may already be safe, but the only way to know is to check your exact version." },

      { type: "h2", text: "Who is affected" },
      { type: "ul", items: [
        "**Cisco ASA and FTD devices running a vulnerable release** with **SSL VPN** enabled on an interface, or **IKEv2 remote access VPN with client services** enabled.",
        "**Hotfix builds** on the affected branches are vulnerable too. Move to the branch's fixed release.",
        "**Not affected:** Secure Firewall Management Center (FMC), and devices with neither of those VPN features turned on.",
        "Cisco says there is **no workaround**. Upgrading is the only fix.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "The VPN web server mishandles an internal memory buffer, a heap overflow. A carefully built HTTP request writes past the end of that buffer, which can crash the device or, in the worst case, hand the attacker control with root privileges. Because the VPN portal has to be reachable from the internet for remote workers, the vulnerable code is exposed by design." },
      { type: "p", text: "Cisco also fixed four separate SSL VPN login flaws the same day (CVE-2026-131525, -131526, -131527 and -131529), found by Armadin and watchTowr. They need newer releases than the September ones. Cisco says it knows of no attacks using those four." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "List devices with VPN turned on", text: "Check each ASA and FTD's running configuration for SSL VPN or IKEv2 remote access with client services. On FTD, remote access VPN is set up through FMC or FDM." },
        { title: "Check your release with Cisco's Software Checker", text: "Enter each device's version into Cisco's Software Checker to see which advisories apply and the earliest fixed release." },
        { title: "Save evidence before upgrading", text: "Upgrading doesn't remove an attacker who already got in. Preserve logs, configs and device snapshots from exposed devices first." },
        { title: "Upgrade to a fixed release", text: "ASA: 9.16.4.103, 9.18.4.94, 9.20.4.49, 9.22.3.26, 9.23.1.47 or 9.24.1.26. FTD: 7.0.10, 7.2.12, 7.4.8, 7.6.6, 7.7.13, 10.0.2 or 10.1.0. While you're at it, go to the newer builds that also fix the four login flaws (for ASA, 9.20.4.54, 9.22.3.50 or 9.24.10.3)." },
        { title: "Investigate exposed devices", text: "If a device ran a vulnerable release with VPN exposed to the internet since at least November, treat it as possibly compromised and do a proper forensic review." },
      ]},

      { type: "h2", text: "Signs of compromise" },
      { type: "ul", items: [
        "**Unexpected reboots or crashes** of the firewall, which can be a failed or successful exploit attempt.",
        "**Configuration changes nobody made**, such as new local users, altered VPN settings or new access rules.",
        "**Odd outbound connections** from the firewall itself to addresses you don't recognize.",
        "Cisco has not published indicators of compromise, so the absence of these signs isn't proof the device is clean.",
      ]},

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "SecurityWeek", url: "https://www.securityweek.com/code-execution-flaw-in-cisco-firewalls-exploited-in-attacks/", note: "Exploitation, fixed releases and the related login flaws" },
        { label: "watchTowr FAQ", url: "https://watchtowr.com/intelligence/cisco-secure-firewall-adaptive-security-appliance-asa-software-and-threat-defense-ftd-cve-2026-131524-faq/", note: "Affected configurations, timeline and triage advice" },
      ]},
    ],
  },
  {
    slug: "vmware-vcenter-cve-2026-123903",
    title: "VMware vCenter Login Bypass (CVE-2026-123903): Attackers Can Make Themselves Admin of Your Virtual Servers",
    description:
      "A 9.8-rated flaw in vCenter's directory service lets attackers skip authentication and create admin accounts, and CISA says it's being exploited. Which build fixes it, why last month's patch may not be enough, and what to look for.",
    date: "2026-12-16",
    readMins: 5,
    tags: ["vulnerabilities", "patching", "virtualization"],
    body: [
      { type: "p", text: "vCenter Server is the control panel for VMware virtual machines: one login there can start, stop, copy or delete every server a company runs on VMware. On December 15, CISA added **CVE-2026-123903**, an authentication bypass in vCenter, to its Known Exploited Vulnerabilities list. Broadcom rates it 9.8 out of 10." },
      { type: "p", text: "Anyone who can reach the affected service over the network can skip the login and carry out privileged directory operations, such as creating a new administrator account or reading single sign-on data. From there, the whole virtual environment is within reach." },

      { type: "callout", tone: "warn", text: "This is not the vCenter bypass from November. That one was CVE-2026-123890, and its fixed builds are different. If you patched last month and stopped, check your build number again." },

      { type: "h2", text: "Who is affected" },
      { type: "ul", items: [
        "**VMware vCenter Server 8.0, 9.0 and 9.1** below the fixed builds listed further down.",
        "**VMware Cloud Foundation (VCF) 5.x** below 5.2.5.",
        "**Telco Cloud Platform and Telco Cloud Infrastructure**, which have their own instructions in Broadcom KB463501.",
        "**Internal servers count too.** The attacker needs network access to the service, not internet exposure. Someone already inside your network, for example via a phished laptop, can use it.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "The bug is in the VMware Directory Service (vmdir), the component that stores vCenter's users, groups and single sign-on settings. It fails to properly check who is talking to it, so an unauthenticated request can perform actions that should require an administrator. Broadcom fixed it in its November security update, and Rapid7 reported that a public proof of concept exists. CISA has not named the attackers or said whether ransomware groups are involved." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "Find every vCenter and check its build", text: "Include lab and internal-only instances. Write down the exact version and build of each." },
        { title: "Upgrade to a fixed build", text: "vCenter 9.1.2 on the 9.1 branch, 9.0.2.0300 on the 9.0 branch, or 8.0 Update 3m on the 8.0 branch. VCF 5.x customers should move to 5.2.5. Broadcom lists no workaround." },
        { title: "Shrink who can reach vCenter", text: "Put vCenter management services on an admin-only network segment and block access from ordinary user networks and the internet." },
        { title: "Save logs before you dig", text: "Preserve vCenter and identity provider logs so you have evidence if something turns up." },
        { title: "Confirm every instance is fixed", text: "Re-check the build numbers after the upgrade. A single forgotten vCenter is enough." },
      ]},

      { type: "h2", text: "Signs of compromise" },
      { type: "ul", items: [
        "**Administrator accounts you don't recognize** in vCenter Single Sign-On.",
        "**Changes to privileged groups**, such as new members in the Administrators group, that don't match approved work.",
        "**Unusual SSO activity**: logins at odd hours, from unfamiliar addresses, or by accounts that rarely sign in.",
        "No public indicators of compromise (IP addresses or file hashes) have been released yet, so investigate anything you can't explain.",
      ]},

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "GBHackers", url: "https://gbhackers.com/cisa-flags-critical-vmware-vcenter-vulnerability/", note: "Fixed builds, related November flaw and forensic advice" },
        { label: "Security Affairs", url: "https://securityaffairs.com/205662/hacking/u-s-cisa-adds-onlyoffice-workspace-and-vmware-vcenter-server-flaws-to-its-known-exploited-vulnerabilities-catalog.html", note: "CISA KEV additions for December 15" },
      ]},
    ],
  },
  {
    slug: "onlyoffice-workspace-cve-2026-142119",
    title: "ONLYOFFICE Workspace Zero-Day (CVE-2026-142119): Self-Hosted Office Servers Taken Over Without a Login",
    description:
      "Attackers used a 9.8-rated flaw in ONLYOFFICE Workspace on Linux to plant a webshell and a reverse SSH tunnel before anyone knew it existed. Who's affected, why upgrading to 12.9.0 matters, and how to check your server.",
    date: "2026-12-16",
    readMins: 5,
    tags: ["vulnerabilities", "patching", "self-hosting"],
    body: [
      { type: "p", text: "ONLYOFFICE Workspace is a popular self-hosted alternative to Microsoft 365 and Google Workspace: documents, mail, calendar and project tools running on your own server. **CVE-2026-142119** lets an attacker who can reach the login page run commands on that server without an account. It's rated 9.8 out of 10, and CISA added it to its Known Exploited Vulnerabilities list on December 15." },
      { type: "p", text: "This one was used as a true zero-day. Barricade Cyber Solutions caught it during a live break-in in October, before any fix or public warning existed, and reported it on December 10. Airbus Security Lab researcher Mattéo Ricordeau found the same bug independently." },

      { type: "callout", tone: "warn", text: "A fix (version 12.9.0) has been out since November 18. If your ONLYOFFICE server is reachable from the internet and still on 12.8 or older, upgrade today and then check it for signs of a break-in." },

      { type: "h2", text: "Who is affected" },
      { type: "ul", items: [
        "**ONLYOFFICE Workspace and Community Server 12.8.0 and earlier on Linux** (including Docker installs), which run on Mono.",
        "Specifically, setups where ViewState integrity checking (MAC validation) is turned off and no machine key is defined.",
        "**Most exposed:** servers whose login page is reachable from the internet, which is how many small businesses, schools and privacy-minded teams run them.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "The login page uses an old ASP.NET feature called ViewState, a blob of data the browser sends back with each form. ONLYOFFICE didn't check that this blob was really created by the server, so an attacker could send one carrying a booby-trapped object. When the server unpacked it (a classic insecure deserialization bug), the attacker's commands ran with the ONLYOFFICE service account's rights." },
      { type: "p", text: "Making it worse, older installs shared the same signing key by default. Version 12.9.0 turns on the integrity check and gives every installation its own key." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "Check your version", text: "Look up the version in the ONLYOFFICE control panel or your Docker image tag. Anything at 12.8.0 or below is vulnerable." },
        { title: "Upgrade to 12.9.0 or later", text: "This applies to both Workspace and Community Server. On Docker, pull the new image and recreate the containers." },
        { title: "Take it off the open internet if you can", text: "Put the login page behind a VPN or an IP allowlist, at least until you've upgraded and checked the server." },
        { title: "Hunt for a break-in", text: "Barricade advises checking any internet-facing server, especially Community Server on Linux or Docker. See the signs below." },
        { title: "Rebuild if you find anything", text: "If you find a webshell or unknown tools, restore from a known-good backup taken before the intrusion and change every password and key the server held." },
      ]},

      { type: "h2", text: "Signs of compromise" },
      { type: "ul", items: [
        "**Unexpected files in the web root**, such as new `.aspx` pages (webshells) or copies of system and web server config files.",
        "**Repeated, unusually large POST requests to the login page** in your web server logs. In the attack Barricade saw, the intruder sent about 20 malicious payloads.",
        "**An SSH reverse-tunnel tool** or other unfamiliar programs running under the ONLYOFFICE service account.",
        "**Outbound connections** from the server to addresses you don't recognize, especially long-lived SSH sessions.",
      ]},

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "SecurityWeek", url: "https://www.securityweek.com/cisa-urges-immediate-patching-of-onlyoffice-flaw-exploited-as-zero-day/", note: "Affected versions, attack details and the 12.9.0 fix" },
        { label: "Security Affairs", url: "https://securityaffairs.com/205662/hacking/u-s-cisa-adds-onlyoffice-workspace-and-vmware-vcenter-server-flaws-to-its-known-exploited-vulnerabilities-catalog.html", note: "CISA KEV addition for December 15" },
      ]},
    ],
  },
  {
    slug: "vite-dev-server-cve-2026-140097",
    title: "Vite Dev Server Flaw (CVE-2026-140097): Attackers Are Hijacking Exposed Developer Machines",
    description:
      "A 9.1-rated bug in Vite's development server lets anyone who can reach it read files and run code, and attackers are using it to drop a hidden remote-access implant. Who's at risk, which version to upgrade to, and what to check.",
    date: "2026-12-14",
    readMins: 5,
    tags: ["vulnerabilities", "patching", "developers"],
    body: [
      { type: "p", text: "Vite is the tool millions of web developers run while they build a site: you type `npm run dev`, and it serves a live preview that refreshes as you edit. On December 11, CISA added **CVE-2026-140097**, a flaw in that development server, to its Known Exploited Vulnerabilities list. It's rated 9.1 out of 10 (CVSS 4.0)." },
      { type: "p", text: "If someone can reach a vulnerable dev server over the network, they can read files on the machine and run their own commands on it, with no login and no clicks from the developer. Palo Alto Networks' Unit 42 reported attacks on December 10, and the firm Wraithwatch says it saw exploitation as early as mid-November." },

      { type: "callout", tone: "warn", text: "This is about the development server, not finished websites. A site that was built with Vite and deployed as static files is not exposed. The risk is a dev server left reachable from other machines, which often happens with Docker, cloud dev boxes and `--host`." },

      { type: "h2", text: "Who is at risk" },
      { type: "ul", items: [
        "**Anyone running Vite 4.0.0 through 8.3.6 as a dev server that other machines can reach.** That means started with `--host`, with `server.host` set in the config, inside a Docker container with the port published, or behind a reverse proxy or tunnel.",
        "**Vite 4.x and 5.x users** have no patch on their branch. Move to 6.4.6 or later.",
        "**vite-plus 1.5.0 and earlier.**",
        "**Not at risk:** production sites served from a host like Netlify, Vercel or Cloudflare Pages, and dev servers that only listen on your own machine (Vite's default).",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "When a page asks the dev server for a module, Vite sometimes builds a small piece of JavaScript on the fly and drops the requested name straight into it. In affected versions that name isn't properly escaped, so a carefully written request turns into code. From there an attacker can step around Vite's file-access rules to read files like `.env`, and break out to run operating-system commands through Node.js. The flaw is classed as CWE-116, improper encoding of output." },
      { type: "p", text: "In the attacks Unit 42 described, the attacker sends requests to special `/@id/__vite-browser-external:` and `/@id/__vite-optional-peer-dep:` paths, checks who and where they are with `whoami` and `hostname`, then downloads a loader called `cellbudget.exe`. That loader quietly unpacks a Havoc remote-access implant in memory, which disguises its traffic as Kubernetes API calls." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "Check your version", text: "Run `npm ls vite` in each project. Anything from 4.0.0 up to 8.3.6 that isn't one of the fixed releases below is vulnerable." },
        { title: "Upgrade", text: "Move to Vite 6.4.6, 7.3.8, 8.1.7, 8.2.5 or 8.3.7 (or later on your branch), or vite-plus 1.5.1. Then rebuild any dev containers so they don't keep the old copy." },
        { title: "Stop exposing the dev server", text: "Drop `--host` and `server.host` unless you really need them. If teammates need access, put the dev server behind a VPN or an IP allowlist, never straight on the internet." },
        { title: "Assume compromise if it was exposed", text: "Upgrading does not remove an implant that's already there. If an unpatched dev server was reachable from the internet, rebuild that machine or container from a clean image." },
        { title: "Rotate secrets", text: "Change anything the dev server could have read: `.env` files, cloud access keys, database passwords, API keys for AI and other services." },
      ]},

      { type: "p", text: "Quick version check from your project folder:" },
      { type: "code", text: "npm ls vite" },

      { type: "h2", text: "Signs of an attack" },
      { type: "ul", items: [
        "**Requests to `/@id/__vite-browser-external:` or `/@id/__vite-optional-peer-dep:`**, or strange `/@fs/` paths, in dev server, proxy or container logs.",
        "**Node.js starting other programs** such as `curl`, PowerShell or `certutil`.",
        "**A file named `cellbudget.exe`** (SHA-256 `ed8381e7d14b8df61dc73133c030d1cce3e51c867853f192792cf5f1518516f0`).",
        "**Traffic to or from** 185.189.160[.]75, 167.254.242[.]39 or the domain verify.windows-upgrade[.]app.",
        "**On Linux**, unknown keys in `authorized_keys` or a file at `/tmp/.ls1a`.",
      ]},

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "SecurityOnline", url: "https://securityonline.info/cve-2026-140097-vite-dev-server-rce-exploited/", note: "Affected ranges, Unit 42 findings and indicators" },
        { label: "SecNews", url: "https://www.secnews.gr/en/758332/vite-cve-2026-140097-havoc/", note: "Attack chain, timeline and cleanup advice" },
        { label: "Wisevoter: CISA KEV listing", url: "https://wisevoter.com/world/2026/12/14/cisa-vite-flaw-known-exploited-vulnerabilities", note: "KEV addition and fixed versions" },
      ]},
    ],
  },
  {
    slug: "iis-zero-day-cve-2026-105519",
    title: "Second IIS Zero-Day This Week (CVE-2026-105519): Microsoft Ships an Emergency Fix",
    description:
      "Microsoft released an out-of-band Windows update on December 10 for an exploited IIS flaw that can let attackers walk past login-protected pages. It is separate from NemesIIS, so you need both fixes. Who's exposed and how to patch.",
    date: "2026-12-11",
    readMins: 5,
    tags: ["vulnerabilities", "patching", "windows"],
    body: [
      { type: "p", text: "Two days after December's Patch Tuesday, Microsoft pushed out an emergency Windows update for **CVE-2026-105519**, a flaw in Internet Information Services (IIS), the web server built into Windows. Microsoft says it is already being exploited and that details were public before the fix. CISA added it to its Known Exploited Vulnerabilities list on December 10 and gave federal agencies until December 13 to patch." },
      { type: "p", text: "Microsoft found this bug while investigating NemesIIS, the ASP.NET flaw patched on December 8, but the two are separate problems with separate fixes. Patching one does not cover the other." },

      { type: "callout", tone: "warn", text: "This fix only works after a restart. In Microsoft's words, you are not protected until the restart is complete. If you installed the December 8 updates and stopped there, you still need this one." },

      { type: "h2", text: "Who is exposed" },
      { type: "ul", items: [
        "**IIS sites that use ASP.NET Forms authentication** (a login page built into the app) **together with access rules in the site's configuration** that lock certain pages or folders to signed-in users.",
        "**Windows Server 2016, 2019, 2022 and 2025**, and Windows 10 and 11 machines running IIS, including Server Core installs.",
        "**Windows Server 2012 and 2012 R2** aren't on Microsoft's list because they're out of support. If one of those is still serving websites, take it off the internet.",
        "**Not exposed:** sites that don't use that login-plus-config-rules setup, and PCs that don't run IIS at all. Windows Update will still offer the patch to many Windows 10 and 11 PCs, so let it install.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "Microsoft calls it an improper resolution of path equivalence (CWE-41). In plain terms, IIS can be tricked into treating two different-looking web addresses as different places when they really point to the same page. The access rule guards one spelling of the address, the attacker asks for another spelling, and IIS serves the protected page without asking for a login." },
      { type: "p", text: "What happens next depends on what was behind the lock: admin screens, private data, or in the worst case features that let the attacker run code. Microsoft rates it Critical with a CVSS score of 8.1. The score is a little lower than you'd expect only because the vulnerable setup isn't universal, not because exploiting it is hard." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "Install the December 10 out-of-band update", text: "Each Windows version has its own package. For example, KB5143584 covers Windows Server 2022, KB5143580 covers Windows Server 2025, KB5143582 covers Server 2019 and KB5143581 covers Server 2016. Check Microsoft's advisory for your exact build." },
        { title: "Restart", text: "Most of these packages need a reboot to take effect. Hotpatch editions of Windows Server 2025 and Windows 11 are the exception." },
        { title: "Make sure the .NET Framework updates are installed too", text: "Microsoft recommends installing the latest .NET Framework update for your system alongside this fix, which also covers NemesIIS." },
        { title: "Use a WAF only to buy time", text: "If your site sits behind Azure Front Door or Application Gateway, Microsoft's managed rules 930100 and 930110 plus a custom rule can block known attempts. They don't replace the update." },
        { title: "Rotate machine keys if you suspect a break-in", text: "ASP.NET machine keys stolen before you patched can let attackers back in afterward. If there's any sign of compromise, hunt for web shells and rotate the keys and other secrets the server holds." },
      ]},

      { type: "h2", text: "Signs of an attack" },
      { type: "ul", items: [
        "**A blocked request followed by a successful one.** In IIS logs, look for a 302, 401 or 403 on a protected path, then a 200 on a slightly different spelling of the same path from the same client.",
        "**The IIS worker process starting other programs.** `w3wp.exe` launching `cmd.exe`, PowerShell or tools like `whoami` is a red flag.",
        "**New files in your web folders** that nobody deployed, especially `.aspx` files outside the normal ASP.NET temp folder.",
        "Microsoft hasn't published the exact attack request, and security firm Huntress said it hadn't yet seen exploitation among its own customers, so absence of these signs is reassuring but not proof.",
      ]},

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "Tenable FAQ", url: "https://www.tenable.com/blog/cve-2026-105519-frequently-asked-questions-about-microsoft-iis-zero-day-vulnerability-patched", note: "Who's at risk and the full KB list" },
        { label: "The Cyber Security Guru", url: "https://thecybersecguru.com/news/cve-2026-105519-iis-zero-day/", note: "Affected platforms, WAF rules and hunting tips" },
        { label: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/microsoft-releases-emergency-patch-for-new-iis-zero-day-exploited-in-attacks/", note: "News coverage of the emergency patch" },
      ]},
    ],
  },
  {
    slug: "fortimanager-cve-2026-147577",
    title: "FortiManager Login Bypass (CVE-2026-147577): Attackers Are Targeting the Box That Controls Your Firewalls",
    description:
      "A critical flaw in FortiManager and FortiAnalyzer lets attackers skip the admin login, and Fortinet has seen it exploited. Which versions to upgrade to, how to lock down the admin page, and the indicators to search for.",
    date: "2026-12-11",
    readMins: 5,
    tags: ["vulnerabilities", "patching", "network"],
    body: [
      { type: "p", text: "Fortinet warned on December 9 that attackers are exploiting **CVE-2026-147577**, an authentication bypass in the web admin page of **FortiManager** and **FortiAnalyzer**. A remote attacker with no account can send crafted web requests that get them past the login, which can lead to running commands on the device. Fortinet rates it Critical at 9.6 out of 10." },
      { type: "p", text: "FortiManager is the central console many companies use to push settings to all of their FortiGate firewalls. Taking it over can mean control of the whole firewall fleet, which is why attackers go after these boxes." },

      { type: "callout", tone: "warn", text: "Fortinet has seen this exploited against FortiManager. FortiAnalyzer has the same bug, and no attacks on it have been reported yet. Censys counted more than 3,000 of these devices reachable from the internet as of December 8." },

      { type: "h2", text: "Who is affected" },
      { type: "ul", items: [
        "**FortiManager and FortiAnalyzer 8.0.1 and 8.0.2**, including the Cloud editions.",
        "**FortiManager and FortiAnalyzer 7.6.8**, including the Cloud editions.",
        "**Not affected:** the 7.4 and 7.2 branches, according to Fortinet.",
        "Home users and small offices with a single FortiGate and no FortiManager don't need to do anything for this one.",
      ]},

      { type: "h2", text: "What went wrong" },
      { type: "p", text: "It's an improper authentication bug (CWE-287). The admin web interface doesn't check logins strictly enough, so specially crafted HTTP or HTTPS requests are treated as coming from a signed-in admin. Fortinet found it internally. No public exploit code had been released as of December 10." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "Check your version", text: "Run `get system status` on each FortiManager and FortiAnalyzer, including Cloud instances." },
        { title: "Upgrade", text: "Move to 8.0.3 or later on the 8.0 branch, or 7.6.9 or later on the 7.6 branch. Fortinet lists no virtual patch, and rolling back to an older build is not a fix." },
        { title: "Lock down the admin page now", text: "Until you've upgraded, use local-in policies so only named admin IP addresses can reach HTTPS admin, set trusted hosts on every admin account (one unrestricted admin undoes the rest), or remove HTTP/HTTPS from the interface's allowed access entirely." },
        { title: "Look for signs of compromise", text: "Check the indicators below, even if you've already upgraded." },
        { title: "If you find something, rebuild", text: "Isolate the unit, keep evidence, rebuild rather than clean it, rotate the credentials and VPN keys it manages, and check your FortiGates for changes you didn't make." },
      ]},

      { type: "p", text: "To list the temp folder and look for the suspicious file Fortinet named, run this on the FortiManager CLI:" },
      { type: "code", text: "diagnose system filesystem list tmp" },

      { type: "h2", text: "Signs of compromise" },
      { type: "ul", items: [
        "**A file named `/tmp/a_auth_keys.bak`** on the device.",
        "**Connections from these IP addresses** in your logs: 166.88.100[.]226, 13.193.195[.]208, 96.126.191[.]254 and 107.149.105[.]246. Some sit in shared hosting ranges, so a hit is a strong lead on FortiManager and a weaker one elsewhere.",
        "**Admin accounts, SSH keys or trusted-host settings you don't recognize** (check with `show system admin user`).",
        "**Unexpected changes on your FortiGates**, such as new admins, API users, VPN users or automation rules.",
        "A clean result doesn't prove the device wasn't touched, so keep watching it.",
      ]},

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "Cyber Security News", url: "https://cybersecuritynews.com/fortimanager-vulnerability-exploited/", note: "Affected versions, indicators and exposure numbers" },
        { label: "ThreatDefence", url: "https://threatdefence.com/article/fortimanager-cve-2026-147577-auth-bypass-patching-hunting", note: "Patching, exposure checks and hunting queries" },
        { label: "BleepingComputer", url: "https://www.bleepingcomputer.com/news/security/fortinet-warns-of-critical-fortimanager-flaw-exploited-in-attacks/", note: "News coverage of Fortinet's warning" },
      ]},
    ],
  },
  {
    slug: "exchange-owa-zero-day-cve-2026-145693",
    title: "Exchange OWA Zero-Day (CVE-2026-145693): A Booby-Trapped Email Can Hijack Webmail, and There's No Patch Yet",
    description:
      "Attackers are exploiting a flaw in on-premises Exchange Server that runs their code when someone opens a crafted email in Outlook on the web. There is no fix yet, only a mitigation. Here's who is exposed and what to switch on today.",
    date: "2026-12-10",
    readMins: 5,
    tags: ["vulnerabilities", "email", "windows"],
    body: [
      { type: "p", text: "On December 6, Microsoft confirmed that attackers are exploiting **CVE-2026-145693**, a cross-site scripting bug in Outlook Web Access (OWA), the browser version of Outlook that ships with on-premises Exchange Server. The attacker doesn't need an account. They send a specially crafted email, the victim opens it in OWA, and the attacker's JavaScript runs inside that person's logged-in webmail session." },
      { type: "p", text: "From there the attacker can read the victim's mail and send messages as them. Microsoft rates it critical (CVSS 9.3), and CISA added it to its Known Exploited Vulnerabilities list on December 8." },

      { type: "callout", tone: "warn", text: "There is no security update yet. December's Patch Tuesday came and went without one. What Microsoft has shipped is a mitigation, and it only protects you if it's actually switched on." },

      { type: "h2", text: "Who is exposed" },
      { type: "ul", items: [
        "**Exchange Server Subscription Edition (SE)** running on your own servers, at any update level.",
        "**Exchange 2016 and 2019.** These went out of support in 2025 and won't get a fix. Microsoft says to treat them as permanently vulnerable.",
        "**Not affected:** Exchange Online and Microsoft 365 mailboxes. If your email is fully in the Microsoft cloud, you can stop here.",
        "**Users, not just servers.** The attack lands when a person opens the email in OWA, so anyone at your organization who reads mail in a browser is a potential target.",
      ]},

      { type: "h2", text: "How the attack works" },
      { type: "p", text: "OWA displays email as a web page. This bug lets specially formed content in a message slip past OWA's filtering, so instead of being shown as text it runs as script in the reader's browser. Because that script runs on your own Exchange site, it has the same access as the logged-in user. Microsoft says certain interaction conditions have to be met, but it has not published the details." },
      { type: "p", text: "The flaw was reported by Gregory Lesnewich of Proofpoint. It is a close cousin of CVE-2026-42897, another OWA scripting bug that was exploited earlier this year and fixed in June, and the mitigation for both is the same." },

      { type: "h2", text: "What to do, in order" },
      { type: "steps", items: [
        { title: "Check what you run", text: "List your on-premises Exchange servers and their versions. If you're still on Exchange 2016 or 2019, plan your move to Exchange SE or Exchange Online now, because those versions will never get a real fix." },
        { title: "Make sure the Emergency Mitigation Service is on", text: "On Exchange SE servers on the June 2026 update or later, the Exchange Emergency Mitigation (EM) Service applies Microsoft's protection automatically. It's on by default, but only works if it's enabled and the server can reach Microsoft's mitigation service." },
        { title: "Apply it by hand where EM can't reach", text: "For air-gapped servers, older builds or servers with EM turned off, download the latest Exchange On-premises Mitigation Tool (EOMT) and run it from an elevated Exchange Management Shell. The parameter names the earlier CVE because the mitigation is shared." },
        { title: "Confirm it worked", text: "Run Microsoft's Exchange Health Checker script and check that it reports the mitigation as applied on every Mailbox server." },
        { title: "Stop OWA use in Internet Explorer mode", text: "The mitigation relies on a browser security feature that Internet Explorer and Edge's IE mode don't support. Make sure nobody opens OWA that way." },
        { title: "Install the real fix when it ships", text: "Microsoft says a security update for Exchange SE is coming but hasn't given a date. Watch the Exchange Team blog and install it the day it lands." },
      ]},

      { type: "p", text: "The manual mitigation command for a single server (run in an elevated Exchange Management Shell, in the folder where you saved EOMT):" },
      { type: "code", text: ".\\EOMT.ps1 -CVE \"CVE-2026-42897\"" },

      { type: "h2", text: "Side effects to expect" },
      { type: "ul", items: [
        "OWA's **Print Calendar** may stop working. Use the Outlook desktop app or a screenshot instead.",
        "**Inline images** may not show in the OWA reading pane. Attachments still work.",
        "The **OWACalendar.Proxy** health set may show as unhealthy. Microsoft says to ignore that alert until the fix ships.",
        "Published calendars may return an error 500.",
      ]},

      { type: "h2", text: "Signs you may have been hit" },
      { type: "ul", items: [
        "**Sent items the user didn't write**, or mail-forwarding and inbox rules nobody remembers creating.",
        "**Odd OWA activity** in your Exchange and mailbox audit logs, such as message access or sends at strange hours or from unfamiliar IP addresses.",
        "**Reports of strange emails** that looked blank or broken when opened in webmail.",
        "Microsoft has not published indicators of compromise for this flaw. If you find something suspicious, reset the affected user's password, revoke their sessions, and review what was read or sent.",
      ]},

      { type: "h2", text: "Sources and further reading" },
      { type: "links", items: [
        { label: "Help Net Security", url: "https://www.helpnetsecurity.com/2026/12/07/exchange-server-zero-day-cve-2026-145693-exploited/", note: "Affected versions, EM Service and EOMT details, KEV listing" },
        { label: "BleepingComputer", url: "https://bleepingcomputer.com/news/security/microsoft-warns-of-exchange-server-zero-day-exploited-in-attacks", note: "Mitigation commands and known side effects" },
        { label: "eSecurity Planet", url: "https://www.esecurityplanet.com/threats/news-microsoft-exchange-server-zero-day-december-2026/", note: "Who needs to act and which builds can get the automatic mitigation" },
      ]},
    ],
  },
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
