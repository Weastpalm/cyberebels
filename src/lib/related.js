// Pick the items that share the most tags with `item`, newest first on ties.
// Falls back to the most recent items so the list is never empty.
export function related(item, all, n = 3) {
  const tags = new Set(item.tags || []);
  return all
    .filter((x) => x.slug !== item.slug)
    .map((x, i) => ({ x, i, score: (x.tags || []).filter((t) => tags.has(t)).length }))
    .sort((a, b) => b.score - a.score || String(b.x.date || "").localeCompare(String(a.x.date || "")) || a.i - b.i)
    .slice(0, n)
    .map((r) => r.x);
}
