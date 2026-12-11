// Scheduled: every 4 hours, look for defaced government sites (see lib/watch.js).
// Runs on the published production site only; no Netlify settings needed.
import { getStore } from "@netlify/blobs";
import { runWatch } from "./lib/watch.js";
import { submitScan, loadUrlscanKey } from "./defacements.js";

export const config = { schedule: "0 */4 * * *" };

export default async () => {
  const s = getStore({ name: "defacements", consistency: "strong" });
  const site = process.env.SITE_ORIGIN || process.env.URL || "https://cyberebels.com";
  const urlscanKey = await loadUrlscanKey(s);
  const { run } = await runWatch(s, { budgetMs: 24000, submitScan, urlscanKey, reviewUrl: `${site}/osint/defacements/review` });
  console.log(JSON.stringify(run));
  return new Response("ok");
};
