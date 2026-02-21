/**
 * Chapter 10 - Activity 2 Solution: Math Helper Functions
 */

const square = (x: number): number => x * x;
const cube = (x: number): number => x * x * x;
const average = (a: number, b: number): number => (a + b) / 2;

function clamp(value: number, min: number, max: number): number {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}

function sum(...numbers: number[]): number {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
}

console.log("square(5) =", square(5));
console.log("cube(3) =", cube(3));
console.log("average(10, 20) =", average(10, 20));
console.log("clamp(15, 0, 10) =", clamp(15, 0, 10));
console.log("sum(1,2,3,4,5) =", sum(1, 2, 3, 4, 5));
