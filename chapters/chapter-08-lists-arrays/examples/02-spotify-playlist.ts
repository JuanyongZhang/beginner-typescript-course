/**
 * Chapter 8 - Example 2: Spotify-Style Playlist
 *
 * Manage a playlist with array methods!
 * add, remove, shuffle (concept), get next song.
 */

const playlist: string[] = ['Song A', 'Song B', 'Song C'];

// Add songs
playlist.push('Song D');
playlist.unshift('Intro');  // Add to front
console.log('Playlist:', playlist);

// Remove
playlist.pop();             // Remove last
const first: string = playlist.shift()!;  // Remove first, get value
console.log('Played:', first, '| Now:', playlist);

// Find position
const index: number = playlist.indexOf('Song B');
console.log('Song B is at index:', index);

// Slice - get a copy of part
const firstTwo: string[] = playlist.slice(0, 2);
console.log('First two:', firstTwo);

// Includes - check if song exists
const hasC: boolean = playlist.includes('Song C');
console.log('Has Song C?', hasC);

// Loop and display queue
console.log('\nQueue:');
playlist.forEach((song: string, i: number) => {
  console.log(`  ${i + 1}. ${song}`);
});

/*
 * ARRAY METHODS USED:
 * push(el)     - add to end
 * pop()        - remove from end, return it
 * unshift(el)  - add to front
 * shift()      - remove from front, return it
 * indexOf(el)  - find position (-1 if not found)
 * slice(a,b)   - copy from index a to b (not including b)
 * includes(el) - true if in array
 * forEach(fn)  - run function for each element
 *
 * AI: Recommendation systems manage queues of suggestions!
 */
