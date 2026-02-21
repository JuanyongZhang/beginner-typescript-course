/**
 * Chapter 7 - Example 2: While and Do-While Loops
 *
 * Use when you don't know how many times to repeat!
 * Keep going WHILE a condition is true.
 */

// While: check condition first, then run
let count: number = 0;
console.log('While loop:');
while (count < 3) {
  console.log(`  Count is ${count}`);
  count++;
}

// Do-while: run at least once, then check
let attempts: number = 0;
console.log('\nDo-while (run at least once):');
do {
  attempts++;
  console.log(`  Attempt ${attempts}`);
} while (attempts < 2);

// Simulation: keep trying until success (random for demo)
console.log('\nSimulating retries:');
let tries: number = 0;
const maxTries: number = 5;
let success: boolean = false;

while (!success && tries < maxTries) {
  tries++;
  // In real AI, we'd check if model converged, etc.
  success = tries >= 3;  // "Succeed" on 3rd try for demo
  console.log(`  Try ${tries}: ${success ? 'Success!' : 'Not yet...'}`);
}

/*
 * WHEN TO USE:
 * - for: You know how many times (or have an array)
 * - while: Repeat until condition changes
 * - do-while: Must run at least once
 *
 * AI CONNECTION:
 * Training loops often use while: "Keep training while
 * the model is still improving (loss going down)."
 */
