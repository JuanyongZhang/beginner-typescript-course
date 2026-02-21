/**
 * Mid-Project 3: Recommendation System
 * Rate items, get suggestions.
 */

interface Item {
  id: string;
  name: string;
  genre: string;
  rating: number;
}

const catalog: Item[] = [
  { id: "1", name: "Star Wars", genre: "sci-fi", rating: 0 },
  { id: "2", name: "Dune", genre: "sci-fi", rating: 0 },
  { id: "3", name: "Superbad", genre: "comedy", rating: 0 },
  { id: "4", name: "Die Hard", genre: "action", rating: 0 },
];

const userRatings: Map<string, number> = new Map();

function rate(itemId: string, stars: number): void {
  userRatings.set(itemId, stars);
}

function recommend(): Item | null {
  let bestGenre = "";
  let maxAvg = 0;
  const genreAvgs = new Map<string, { sum: number; count: number }>();
  for (const [id, stars] of userRatings) {
    const item = catalog.find((c) => c.id === id);
    if (!item) continue;
    if (!genreAvgs.has(item.genre)) genreAvgs.set(item.genre, { sum: 0, count: 0 });
    const g = genreAvgs.get(item.genre)!;
    g.sum += stars;
    g.count++;
  }
  for (const [genre, g] of genreAvgs) {
    const avg = g.sum / g.count;
    if (avg > maxAvg) {
      maxAvg = avg;
      bestGenre = genre;
    }
  }
  const unrated = catalog.filter((c) => !userRatings.has(c.id) && c.genre === bestGenre);
  return unrated.length > 0 ? unrated[Math.floor(Math.random() * unrated.length)] : null;
}

rate("1", 5);
rate("2", 4);
const rec = recommend();
console.log("Because you liked sci-fi:", rec?.name ?? "No recommendations yet");
