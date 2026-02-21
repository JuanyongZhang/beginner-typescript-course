/**
 * Mini-Project 2: Word Predictor (Autocomplete Simulator)
 * Suggest next word from frequency of pairs.
 */

const trainingPairs: [string, string][] = [
  ["i", "am"], ["i", "like"], ["i", "have"],
  ["you", "are"], ["you", "can"], ["you", "have"],
  ["the", "cat"], ["the", "dog"], ["the", "best"],
];

const followCounts: Map<string, Map<string, number>> = new Map();

for (const [first, second] of trainingPairs) {
  if (!followCounts.has(first)) followCounts.set(first, new Map());
  const m = followCounts.get(first)!;
  m.set(second, (m.get(second) ?? 0) + 1);
}

function predictNext(word: string): string | null {
  const options = followCounts.get(word.toLowerCase());
  if (!options || options.size === 0) return null;
  let best = "";
  let maxCount = 0;
  for (const [w, c] of options) {
    if (c > maxCount) { maxCount = c; best = w; }
  }
  return best;
}

console.log('After "i":', predictNext("i"));
console.log('After "the":', predictNext("the"));
