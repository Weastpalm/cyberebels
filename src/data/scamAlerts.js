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
