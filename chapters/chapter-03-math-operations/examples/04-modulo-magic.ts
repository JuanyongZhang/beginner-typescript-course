// Example 4: Modulo - the remainder operator
console.log(10 % 3);   // 1
console.log(7 % 2);   // 1 (odd)
console.log(8 % 2);   // 0 (even)
console.log(15 % 5);  // 0 (divisible)

// Cycling through items (like AI carousel)
const index = 7;
const totalItems = 5;
const displayIndex = index % totalItems;
console.log(`Display item #${displayIndex}`);  // Item 2
