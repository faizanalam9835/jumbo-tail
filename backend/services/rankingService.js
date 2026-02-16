function score(p, q) {
  q = q.toLowerCase();
  let s = 0;

  if (p.title?.toLowerCase().includes(q)) s += 35;
  if (p.description?.toLowerCase().includes(q)) s += 15;

  s += (p.rating || 0) * 6;
  s += Math.min((p.unitsSold || 0) / 50, 25);

  if (p.stock > 0) s += 20;
  s += Math.max(0, 30 - p.price / 4000);

  if (q.includes("sasta")) {
    s += (80000 - p.price) / 5000;
  }

  if (q.includes("more storage") && p.metadata?.storage) {
    if (p.metadata.storage.includes("256")) s += 15;
    if (p.metadata.storage.includes("128")) s += 8;
  }

  if (q.includes("cover") && p.metadata?.type === "cover") {
    s += 20;
  }

  return s;
}

function rank(list, q) {
  return list
    .map(p => ({ ...p.toObject?.() ?? p, score: score(p, q) }))
    .sort((a, b) => b.score - a.score);
}

module.exports = { rank };
