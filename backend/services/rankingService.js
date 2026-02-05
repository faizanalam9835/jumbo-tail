function score(p, q) {

  q = q.toLowerCase();

  let s = 0;

  // text match
  if (p.title.toLowerCase().includes(q)) s += 35;
  if (p.description.toLowerCase().includes(q)) s += 15;

  // ratings
  s += p.rating * 6;

  // sales popularity
  s += Math.min(p.unitsSold / 50, 25);

  // availability
  if (p.stock > 0) s += 20;

  // price preference
  s += Math.max(0, 30 - p.price / 4000);

  // Hinglish intent
  if (q.includes("sasta") || q.includes("sastha")) {
    s += (80000 - p.price) / 5000;
  }

  // storage intent
  if (q.includes("more storage") && p.metadata?.storage) {
    if (p.metadata.storage.includes("256")) s += 15;
    if (p.metadata.storage.includes("128")) s += 8;
  }

  // accessories intent
  if (q.includes("cover") && p.title.toLowerCase().includes("cover")) {
    s += 20;
  }

  return s;
}

function rank(list, q) {
  return list
    .map(p => ({ ...p, score: score(p, q) }))
    .sort((a,b) => b.score - a.score);
}

module.exports = { rank };
