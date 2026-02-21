/**
 * Mini-Project 5: Recommendation Engine
 * Suggest items based on preferences.
 */

const itemsByGenre: Map<string, string[]> = new Map([
  ["sci-fi", ["Star Wars", "Dune", "The Matrix", "Blade Runner"]],
  ["comedy", ["Superbad", "Napoleon Dynamite", "Ghostbusters"]],
  ["action", ["Die Hard", "Mad Max", "John Wick"]],
]);

function recommend(genre: string): string {
  const list = itemsByGenre.get(genre.toLowerCase());
  if (!list || list.length === 0) return `No recommendations for "${genre}".`;
  const pick = list[Math.floor(Math.random() * list.length)];
  return `Because you like ${genre}, try: ${pick}!`;
}

console.log(recommend("sci-fi"));
console.log(recommend("comedy"));
