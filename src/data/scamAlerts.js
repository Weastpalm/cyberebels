// ============================================================
//  SCAM ALERTS — the weekly roundup shown on /scam-alerts.
//
//  Add each new week as a NEW OBJECT AT THE TOP of ISSUES.
//  The first issue is shown in full; older ones stay below as
//  an archive. Keep sources to official or well-known outlets.
//
//  Fields per alert:
//    name      short name of the scam
//    channel   "Text", "Email", "Phone", "Web", "Social"…
//    how       how it works, 1–2 sentences
//    flags     red flags to spot it (short list)
//    action    what to do instead
//    to        optional link to a Cyber Rebels tool
//    source    { label, url } — where the warning came from
// ============================================================
export const ISSUES = [
  {
    week: "2027-01-02",
    headline: "New year, tax season: fake IRS refunds, AI phone calls and arrest threats",
    alerts: [
      {
        name: "Fake IRS refund and tax bill messages",
        channel: "Text / Email",
        how: "A message says you have a refund waiting or an unpaid tax bill, with a link or QR code to \"confirm\" your details. It leads to a copy of the IRS site that steals your Social Security number, bank details or login.",
        flags: ["A refund or bill you weren't expecting", "A link or QR code that doesn't go to irs.gov", "Pressure to respond right away"],
        action: "Don't tap the link. The IRS texts or emails only if you opted in. Check your account by typing IRS.gov yourself, and forward fakes to phishing@irs.gov.",
        to: "/osint/redirects",
        source: { label: "IRS \"Pause. Verify. Report.\" warning (Nov 30, 2026)", url: "https://content.govdelivery.com/accounts/USIRS/bulletins/4348532" },
      },
      {
        name: "AI-voiced IRS calls",
        channel: "Phone",
        how: "Robocalls and AI-imitated voices claim to be the IRS, often with a faked caller ID, and demand money for back taxes. The IRS put these calls on its 2026 Dirty Dozen list, and its latest warning again mentions voice cloning.",
        flags: ["Threats of arrest or legal action", "A demand to pay immediately", "An urgent recorded message about your account"],
        action: "Hang up. The IRS normally writes to you by mail first. Report the call to the Treasury's tax inspector general at 800-366-4484.",
        source: { label: "IRS Dirty Dozen (March 5, 2026)", url: "https://www.irs.gov/newsroom/dirty-dozen-tax-scams-for-2026-irs-reminds-taxpayers-to-watch-out-for-dangerous-threats" },
      },
      {
        name: "\"There's a warrant for your arrest\" calls",
        channel: "Phone",
        how: "A caller posing as a sheriff's deputy says you have an active warrant and must pay to avoid arrest. In a recent Michigan case the demand was $15,000 in cash, and the target was told to stay on the line while getting it. Callers use real deputies' names and fake the agency's number.",
        flags: ["Payment demanded to clear a warrant", "You're told not to hang up", "Caller ID shows a real police number, which proves nothing"],
        action: "Hang up and call the agency on its publicly listed number. Police never call to demand payment to avoid an arrest.",
        source: { label: "WILX, Jackson County, Michigan (Dec 31, 2026)", url: "https://wilx.com/2026/12/31/police-warn-phone-scam-impersonating-jackson-county-deputies" },
      },
      {
        name: "Copycat charity crowdfunding pages",
        channel: "Web / Social",
        how: "Scammers copy a real charity's page on a crowdfunding site, or pose as someone raising money for it. The donations go to the scammer.",
        flags: ["You can't tell who is running the campaign", "An emotional post pushing you to give fast", "Donations only by cash, gift card, wire or crypto"],
        action: "Look up the charity yourself and give on its own website. A friend sharing the page doesn't mean they checked it.",
        source: { label: "FTC consumer alert (updated Dec 28, 2026)", url: "https://consumer.ftc.gov/consumer-alerts/2026/12/scammers-impersonate-real-charities-crowdfunding-sites" },
      },
      {
        name: "Look-alike passport websites",
        channel: "Web",
        how: "Search for passport renewal and you may land on a site dressed up like the State Department's. It can charge extra fees and collect your personal information without getting you a passport.",
        flags: ["A sponsored result at the top of your search", "A fee for forms or appointments, which are free", "Online renewal anywhere other than opr.travel.state.gov"],
        action: "Type Travel.State.gov into your browser instead of searching. If you already gave a fake site your details, go to IdentityTheft.gov/DataBreach.",
        to: "/osint/domain",
        source: { label: "FTC consumer alert (Dec 22, 2026)", url: "https://consumer.ftc.gov/consumer-alerts/2026/12/take-pass-scammy-passport-websites" },
      },
    ],
  },
  {
    week: "2026-12-07",
    headline: "Holiday season special: fake deliveries, fake charities and fake FTC agents",
    alerts: [
      {
        name: "Holiday shopping non-delivery scams",
        channel: "Web / Social",
        how: "Fake storefronts and marketplace sellers copy real brands with too-good-to-be-true prices. You pay, and nothing ever arrives. The FBI lists non-delivery among its top holiday scams this year.",
        flags: ["Brand-new site or seller with huge discounts", "Payment only by gift card, wire, crypto or Zelle", "No real contact details or returns policy"],
        action: "Pay by credit card (it has chargeback protection), check a site's age before buying, and get a tracking number.",
        to: "/osint/domain",
        source: { label: "FBI holiday scam warning (Dec 2, 2026)", url: "https://www.yahoo.com/news/us/articles/fbi-issues-holiday-season-scam-184138129.html" },
      },
      {
        name: "Fake charity appeals",
        channel: "Email / Phone / Social",
        how: "After Giving Tuesday, scammers pose as charities or disaster-relief groups, often with names one letter off from real ones, and push you to donate fast.",
        flags: ["Pressure to give right now", "Asks for gift cards, crypto or a wire transfer", "A copycat name or a website that isn't the charity's real .org"],
        action: "Give only to charities you already know, by typing their address yourself. Pay by check or credit card.",
        source: { label: "FBI holiday scam warning (Dec 2, 2026)", url: "https://www.yahoo.com/news/us/articles/fbi-issues-holiday-season-scam-184138129.html" },
      },
      {
        name: "Unpaid toll and E-ZPass texts",
        channel: "Text / Email",
        how: "A text or email says you owe a small unpaid toll and will face penalties unless you pay through a link. The link goes to a look-alike payment page that steals your card details.",
        flags: ["An unexpected toll bill for a small amount", "Threats of fines or registration problems", "A strange web address in the link"],
        action: "Don't tap the link. Check your account by typing your toll agency's real website yourself, then delete the text.",
        to: "/osint/redirects",
        source: { label: "AVASC briefing (Nov 18, 2026)", url: "https://www.avasc.org/briefings/fake-toll-texts-ftc-impersonators-active-as-holiday-scams-surge-2026-11-18" },
      },
      {
        name: "\"FTC agent\" phone-deactivation calls",
        channel: "Phone",
        how: "A caller claims to be from the FTC and says a phone number in your name is tied to overseas fraud. They threaten to shut off your service or arrest you unless you \"secure\" your money.",
        flags: ["A government agency calling you out of the blue", "Threats to cut off your phone or arrest you", "Requests for gift cards, crypto or a wire transfer"],
        action: "Hang up. The FTC never threatens to disconnect phones or asks for payment. Report it at reportfraud.ftc.gov.",
        source: { label: "AVASC briefing (Nov 6, 2026)", url: "https://www.avasc.org/briefings/ftc-phone-deactivation-scam-spreads-as-toll-texts-post-election-cons-per-2026-11-06" },
      },
      {
        name: "Fake \"fund recovery\" from the FBI",
        channel: "Social / Messaging",
        how: "People who already lost money to a scam get messages from someone posing as an FBI agent, offering to recover it for a fee or asking them to \"update\" their complaint on a fake IC3 site.",
        flags: ["Contact through Facebook Messenger, Telegram or WhatsApp", "A fee to get your money back", "A link to an ic3.gov look-alike"],
        action: "The FBI doesn't charge to recover funds. Only use ic3.gov by typing it yourself.",
        source: { label: "AVASC briefing (Nov 6, 2026)", url: "https://www.avasc.org/briefings/ftc-phone-deactivation-scam-spreads-as-toll-texts-post-election-cons-per-2026-11-06" },
      },
    ],
  },
];
