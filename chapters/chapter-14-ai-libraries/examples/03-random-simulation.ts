/**
 * Chapter 14 - Example 3: Random Number Simulations
 *
 * Use randomness for games, simulations, and AI-style sampling.
 * Monte Carlo methods use random numbers to estimate probabilities!
 */

console.log("--- Random Simulation Demo ---\n");

// Simulate coin flips
function flipCoin(): string {
  return Math.random() < 0.5 ? "heads" : "tails";
}

let heads: number = 0;
let tails: number = 0;
for (let i = 0; i < 100; i++) {
  if (flipCoin() === "heads") heads++;
  else tails++;
}
console.log("100 coin flips: heads =", heads, ", tails =", tails);
console.log("");

// Simulate dice distribution
const diceCounts: Map<number, number> = new Map();
for (let i = 1; i <= 6; i++) diceCounts.set(i, 0);

for (let i = 0; i < 600; i++) {
  const roll: number = Math.floor(Math.random() * 6) + 1;
  diceCounts.set(roll, (diceCounts.get(roll) ?? 0) + 1);
}

console.log("600 dice rolls distribution:");
for (let i = 1; i <= 6; i++) {
  const count: number = diceCounts.get(i) ?? 0;
  const bar: string = "█".repeat(Math.floor(count / 10)) + "░".repeat(6);
  console.log(`  ${i}: ${count} ${bar}`);
}
console.log("");

// Random item from array
function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const moods: string[] = ["happy", "sad", "excited", "calm", "curious"];
console.log("Random mood:", randomChoice(moods));
console.log("");

// Shuffle array (Fisher-Yates)
function shuffle<T>(arr: T[]): T[] {
  const result: T[] = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j: number = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const deck: number[] = [1, 2, 3, 4, 5];
console.log("Original:", deck);
console.log("Shuffled:", shuffle(deck));

/*
 * AI CONNECTION:
 * Monte Carlo: Run random simulations many times to estimate probabilities.
 * Data augmentation: Randomly perturb data to create more training examples.
 * A/B testing: Randomly assign users to test variants.
 */
