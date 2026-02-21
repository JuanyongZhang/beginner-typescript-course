/**
 * Chapter 7 - Example 1: For Loop Basics
 *
 * Loops let us repeat code! AI processes lots of data
 * by looping - through messages, images, training examples.
 */

// Basic for loop: repeat 5 times
console.log('Counting 1 to 5:');
for (let i: number = 0; i < 5; i++) {
  console.log(`  Step ${i + 1}`);
}

// Looping through an array with for...of
const fruits: string[] = ['apple', 'banana', 'cherry'];
console.log('\nFruits:');
for (const fruit of fruits) {
  console.log(`  - ${fruit}`);
}

// Classic for with array index
console.log('\nWith index:');
for (let i: number = 0; i < fruits.length; i++) {
  console.log(`  ${i}: ${fruits[i]}`);
}

/*
 * FOR LOOP PARTS:
 * for (init; condition; update) { body }
 * init:    let i = 0      - start value
 * condition: i < 5       - keep going while true
 * update:   i++          - change i each time
 *
 * AI CONNECTION:
 * AI trains by looping over data many times (epochs).
 * Each loop = one pass through the training set!
 */
