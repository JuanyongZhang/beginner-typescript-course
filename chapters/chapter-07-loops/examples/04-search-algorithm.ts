/**
 * Chapter 7 - Example 4: Linear Search
 *
 * AI often needs to FIND something in data - a matching
 * song, a similar product, a pattern. Linear search is
 * the simplest: check each item one by one.
 */

const playlist: string[] = ['Song A', 'Song B', 'Song C', 'Song D', 'Song E'];
const target: string = 'Song C';

let found: boolean = false;
let position: number = -1;

for (let i: number = 0; i < playlist.length; i++) {
  if (playlist[i] === target) {
    found = true;
    position = i;
    break;  // Found it - stop searching!
  }
}

if (found) {
  console.log(`Found "${target}" at position ${position}!`);
} else {
  console.log(`"${target}" not in playlist.`);
}

// Same thing with for...of (but we lose the index)
let index: number = 0;
for (const song of playlist) {
  if (song === target) {
    console.log(`Found at index ${index}`);
    break;
  }
  index++;
}

/*
 * LINEAR SEARCH:
 * - Check each item in order
 * - O(n) - time grows with list size
 * - Simple but can be slow for huge lists
 *
 * AI CONNECTION:
 * Recommendation systems search through millions of items.
 * They use smarter structures (indexes, embeddings) but
 * the idea of "search until found" is the same!
 */
