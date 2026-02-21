// Example 3: All TypeScript types with type annotations
// TypeScript helps catch bugs by knowing what type each variable is!

const age: number = 13;              // Whole number
const rating: number = 4.7;           // Decimal number
const username: string = "CoolCoder2025";
const isPremium: boolean = true;

console.log("Data Types Demo:");
console.log("age is", typeof age, ":", age);
console.log("rating is", typeof rating, ":", rating);
console.log("username is", typeof username, ":", username);
console.log("isPremium is", typeof isPremium, ":", isPremium);

// Type inference - TypeScript figures it out!
const score = 9500;  // No type needed - TypeScript knows it's number
const city = "Tokyo"; // TypeScript knows it's string
console.log("Inferred score type:", typeof score);
console.log("Inferred city type:", typeof city);
