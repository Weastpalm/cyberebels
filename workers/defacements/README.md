# Extra sources for the defacement worker

`sources.js` adds three sources to the worker that runs at defacements.cyberebels.com. It has no
imports and only uses `fetch`, so it can be pasted into the worker as it is.

| Source | Function | Needs | Run it |
|---|---|---|---|
| urlscan.io, government domains only, 30 days, several languages | `urlscanGovSearch(env)` | `URLSCAN_API_KEY` (without it, it falls back to an all-domains search over 7 days) | every run |
| Google Programmable Search (`intitle:"hacked by" site:gov` and 15 more) | `googleSource(env, 4, state)` | `GOOGLE_API_KEY`, `GOOGLE_CX` | every run, 4 queries (96 a day on the free 100/day quota) |
| ownzyou.com special list | `ownzyouSource()` | nothing | once a day |

Each returns `{ hits }` in the same shape as the worker's other sources
(`{ url, title, attacker, source, seenAt, scanId?, ref? }`). Push them onto the same list the
urlscan and zone-h hits go to, so the worker's dedup, live check and auto-publish rules apply.
ownzyou hits carry `needsLiveCheck: true`: publish them only when the worker's own fetch of the
URL still shows the defacement, because some of that archive's entries are doubtful.

## Wiring it in (sketch)

```js
import { urlscanGovSearch, googleSource, ownzyouSource } from "./sources.js";

// inside the scheduled run, next to the existing urlscan / zone-h calls:
const u = await urlscanGovSearch(env);                 found.push(...u.hits);
const g = await googleSource(env, 4, state.google ||= {}); found.push(...g.hits);
if (!state.ownzyouAt || Date.now() - Date.parse(state.ownzyouAt) > 864e5) {
  const o = await ownzyouSource();                     found.push(...o.hits);
  state.ownzyouAt = new Date().toISOString();
}
```

## Getting the Google key (about 5 minutes)

1. Go to https://programmablesearchengine.google.com, press **Add**, name it "defacements",
   choose **Search the entire web**, create it, and copy the **Search engine ID** → `GOOGLE_CX`.
2. Go to https://console.cloud.google.com, create (or pick) a project, open **APIs & Services →
   Library**, enable **Custom Search API**, then **Credentials → Create credentials → API key** →
   `GOOGLE_API_KEY`. Restrict the key to the Custom Search API.
3. In Cloudflare: Workers & Pages → the defacement worker → Settings → Variables and Secrets →
   add both as **Secrets**.

## Tested (11 Dec 2026)

- ownzyou: 20 rows read, 14 government; newest entry 20 Nov 2026, so the archive may have stopped updating.
- urlscan without a key: 100 results, 4 government defacements (apps.pridco.pr.gov,
  servicios.policiacordoba.gov.ar, ppid.tniad.mil.id, justica.gov.pt), compared with 2 for the old search.
- The keyed urlscan search and Google could not be tested here (no keys on this machine).
