// Example 4: Converting between types
// Sometimes you need to switch from string to number or vice versa!

// String to Number
const ageText: string = "13";
const ageNumber: number = Number(ageText);
console.log("Age as number:", ageNumber);
console.log("Age + 5 =", ageNumber + 5);

// Or use parseInt for whole numbers
const scoreText: string = "9500";
const score: number = parseInt(scoreText);
console.log("Score:", score);

// Number to String
const total: number = 100;
const message: string = "Total: " + String(total);
console.log(message);

// parseFloat for decimals
const priceText: string = "4.99";
const price: number = parseFloat(priceText);
console.log("Price x 2 =", price * 2);
