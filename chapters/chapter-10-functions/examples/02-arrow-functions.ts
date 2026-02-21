/**
 * Chapter 10 - Example 2: Arrow Functions
 *
 * Short, concise function syntax.
 * Great for simple operations AI uses often!
 */

// Arrow function: (params) => expression
const double = (x: number): number => x * 2;
const square = (x: number): number => x * x;

// Multiple parameters
const add = (a: number, b: number): number => a + b;

// Multiple lines need curly braces and return
const max = (a: number, b: number): number => {
  if (a > b) return a;
  return b;
};

// AI-style: calculate a simple score
const simpleScore = (rating: number, bonus: number): number => rating + bonus;

console.log("--- Arrow Functions ---\n");
console.log(`double(5) = ${double(5)}`);
console.log(`square(4) = ${square(4)}`);
console.log(`add(10, 20) = ${add(10, 20)}`);
console.log(`max(7, 12) = ${max(7, 12)}`);
console.log(`simpleScore(8, 2) = ${simpleScore(8, 2)}`);

/*
 * EXPECTED OUTPUT:
 * --- Arrow Functions ---
 *
 * double(5) = 10
 * square(4) = 16
 * add(10, 20) = 30
 * max(7, 12) = 12
 * simpleScore(8, 2) = 10
 *
 * AI CONNECTION:
 * Arrow functions are used in AI libraries for:
 * - Activation functions: x => 1 / (1 + Math.exp(-x))
 * - Loss calculations
 * - Transformations on data
 */
