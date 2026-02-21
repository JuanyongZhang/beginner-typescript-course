// Activity 1 Solution: Username Generator
const firstName = "Alex";
const lastName = "Smith";
const birthYear = 2011;
const favoriteNumber = 7;

const style1 = firstName + lastName + birthYear;
const style2 = firstName.slice(0, 3) + lastName + favoriteNumber;
const style3 = firstName.split("").reverse().join("") + birthYear;
const style4 = (firstName + "_" + lastName).toLowerCase();

console.log("=== USERNAME OPTIONS ===");
console.log("Option 1:", style1);
console.log("Option 2:", style2);
console.log("Option 3:", style3);
console.log("Option 4:", style4);
