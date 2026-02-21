/**
 * Chapter 8 - Example 4: Recommendation Queue
 *
 * Build a queue of recommendations! Add items, get next,
 * reorder by "score" - like Netflix "Up Next" or YouTube suggestions.
 */

interface Item {
  name: string;
  score: number;  // How relevant (higher = better)
}

const queue: Item[] = [
  { name: 'Video A', score: 8 },
  { name: 'Video B', score: 5 },
  { name: 'Video C', score: 9 },
  { name: 'Video D', score: 6 },
];

// Sort by score (highest first)
queue.sort((a: Item, b: Item) => b.score - a.score);
console.log('Sorted by score:', queue.map((x) => x.name));

// Get "next" recommendation (front of queue)
const next: Item = queue[0];
console.log('Up next:', next.name, '(score:', next.score + ')');

// Add new recommendation
queue.push({ name: 'Video E', score: 7 });
queue.sort((a: Item, b: Item) => b.score - a.score);
console.log('After adding E:', queue.map((x) => x.name));

// Filter: only high-score items (>= 7)
const topPicks: Item[] = queue.filter((x: Item) => x.score >= 7);
console.log('Top picks (score>=7):', topPicks.map((x) => x.name));

// Map: get just the names
const names: string[] = queue.map((x: Item) => x.name);
console.log('Names only:', names);

/*
 * KEY METHODS:
 * sort(fn)   - sort in place; (a,b) => b-a for descending
 * filter(fn) - new array with items where fn returns true
 * map(fn)    - new array by transforming each item
 *
 * AI: Recommendations are scored, sorted, filtered!
 */
