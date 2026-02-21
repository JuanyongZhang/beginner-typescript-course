/**
 * Chapter 9 - Example 1: Object Basics
 *
 * Creating objects with interfaces in TypeScript.
 * Objects store key-value pairs - just like how AI stores user profiles!
 */

// Step 1: Define an interface - the "blueprint" for our object
interface Pet {
  name: string;
  species: string;
  age: number;
}

// Step 2: Create an object that follows the interface
const myPet: Pet = {
  name: "Whiskers",
  species: "cat",
  age: 3,
};

console.log("--- My Pet Object ---");
console.log(`Name: ${myPet.name}`);
console.log(`Species: ${myPet.species}`);
console.log(`Age: ${myPet.age}`);

// You can also use bracket notation
console.log(`\nUsing bracket notation: ${myPet["name"]}`);

// Add another pet
const friendPet: Pet = {
  name: "Buddy",
  species: "dog",
  age: 5,
};

console.log("\n--- Friend's Pet ---");
console.log(`${friendPet.name} is a ${friendPet.species}`);

/*
 * EXPECTED OUTPUT:
 * --- My Pet Object ---
 * Name: Whiskers
 * Species: cat
 * Age: 3
 *
 * Using bracket notation: Whiskers
 *
 * --- Friend's Pet ---
 * Buddy is a dog
 *
 * AI CONNECTION:
 * AI systems store user data as objects. Each user might have:
 * { name, email, preferences, history }. Same idea!
 */
