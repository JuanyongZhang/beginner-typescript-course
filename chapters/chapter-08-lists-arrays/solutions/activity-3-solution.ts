/**
 * Activity 3 Solution: History Analyzer
 */

const history: string[] = ['Video A', 'Video B', 'Video A', 'Video C', 'Video A', 'Video B'];

// Count occurrences
const counts: Record<string, number> = {};
for (const item of history) {
  counts[item] = (counts[item] || 0) + 1;
}

// Most viewed
let mostViewed: string = '';
let maxCount: number = 0;
for (const item of Object.keys(counts)) {
  if (counts[item] > maxCount) {
    maxCount = counts[item];
    mostViewed = item;
  }
}

// Unique items
const unique: string[] = [...new Set(history)];

// First view order (sort unique by first indexOf)
unique.sort((a: string, b: string) => history.indexOf(a) - history.indexOf(b));

console.log('--- History Analyzer ---');
console.log('History:', history);
console.log('Most viewed:', mostViewed, `(${maxCount} times)`);
console.log('Unique items:', unique.length);
console.log('Order first seen:', unique.join(', '));
