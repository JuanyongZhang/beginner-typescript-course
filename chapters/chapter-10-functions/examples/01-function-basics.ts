/**
 * Chapter 10 - Example 1: Function Basics
 *
 * Declaring and calling functions with types.
 * AI is built from many small functions!
 */

// Function that takes a name and returns a greeting
function greet(name: string): string {
  return `Hello, ${name}!`;
}

// Function that takes two numbers and returns their sum
function add(a: number, b: number): number {
  return a + b;
}

// Function that doesn't return anything (void)
function sayHello(): void {
  console.log("Hello, World!");
}

console.log("--- Function Basics ---\n");
console.log(greet("Alex"));
console.log(greet("Sam"));

console.log(`\n5 + 3 = ${add(5, 3)}`);
console.log(`10 + 20 = ${add(10, 20)}`);

console.log("\n");
sayHello();

/*
 * EXPECTED OUTPUT:
 * --- Function Basics ---
 *
 * Hello, Alex!
 * Hello, Sam!
 *
 * 5 + 3 = 8
 * 10 + 20 = 30
 *
 * Hello, World!
 *
 * AI CONNECTION:
 * AI systems call functions thousands of times per second.
 * predict(), classify(), score() - each is a function!
 */
