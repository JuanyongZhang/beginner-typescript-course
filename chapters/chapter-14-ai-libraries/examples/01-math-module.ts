/**
 * Chapter 14 - Example 1: Math Object Methods
 *
 * Built-in math tools - no installation needed!
 * AI uses these for statistics, random simulations, and more.
 */

console.log("--- Math Module Demo ---\n");

// Constants
console.log("PI =", Math.PI);
console.log("E (Euler) =", Math.E);
console.log("");

// Basic operations
console.log("sqrt(144) =", Math.sqrt(144));
console.log("2^10 =", Math.pow(2, 10));
console.log("|-7| =", Math.abs(-7));
console.log("");

// Rounding
console.log("round(4.7) =", Math.round(4.7));
console.log("floor(4.7) =", Math.floor(4.7));
console.log("ceil(4.2) =", Math.ceil(4.2));
console.log("");

// Min/Max (useful for normalizing data!)
const scores: number[] = [85, 92, 78, 95, 88];
console.log("Scores:", scores);
console.log("Best:", Math.max(...scores));
console.log("Worst:", Math.min(...scores));
console.log("");

// Random (0 to 1, not including 1)
console.log("Random [0,1):", Math.random());
console.log("Random [0,1):", Math.random());
console.log("");

// Random integer 1-6 (dice)
function rollDice(): number {
  return Math.floor(Math.random() * 6) + 1;
}
console.log("Dice rolls:", rollDice(), rollDice(), rollDice());
console.log("");

// Random in range [min, max] inclusive
function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log("Random 1-100:", randomInt(1, 100));

/*
 * AI CONNECTION:
 * - Normalization: (x - min) / (max - min) uses Math.min/max
 * - Monte Carlo: Random simulations estimate probabilities
 * - Statistics: sqrt for standard deviation, pow for variance
 */
