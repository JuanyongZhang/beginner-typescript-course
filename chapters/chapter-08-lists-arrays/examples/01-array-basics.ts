/**
 * Chapter 8 - Example 1: Array Basics
 *
 * Arrays store sequences of data - like a row of lockers!
 * AI uses arrays for: playlists, histories, sensor data, pixels.
 */

// Creating arrays
const fruits: string[] = ['apple', 'banana', 'cherry'];
const numbers: number[] = [10, 20, 30, 40, 50];
const mixed: (string | number)[] = ['hello', 42, 'world', 7];

// Access by index (0-based!)
console.log('First fruit:', fruits[0]);   // apple
console.log('Third fruit:', fruits[2]);   // cherry
console.log('Length:', fruits.length);   // 3

// Modify an element
fruits[1] = 'blueberry';
console.log('After change:', fruits);    // ['apple', 'blueberry', 'cherry']

// Add to end
fruits.push('date');
console.log('After push:', fruits);

// Remove from end
const last: string = fruits.pop()!;
console.log('Popped:', last, '| Remaining:', fruits);

// Loop through
console.log('\nAll fruits:');
for (const f of fruits) {
  console.log('  -', f);
}

/*
 * ARRAY INDEXING:
 * Index:  0    1    2    3
 * Array: [a]  [b]  [c]  [d]
 *        ↑ first  ↑ last (when length=4)
 *
 * AI CONNECTION:
 * Your Spotify playlist = array of songs
 * Your watch history = array of videos
 * Image = array of pixel values (or 2D array)
 */
