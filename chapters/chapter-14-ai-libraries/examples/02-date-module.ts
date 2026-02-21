/**
 * Chapter 14 - Example 2: Date Manipulation
 *
 * Work with dates and times.
 * AI uses timestamps for time-series data and event ordering!
 */

console.log("--- Date Module Demo ---\n");

// Current date and time
const now: Date = new Date();
console.log("Now:", now.toString());
console.log("Year:", now.getFullYear());
console.log("Month (0-11):", now.getMonth());
console.log("Day of month:", now.getDate());
console.log("Hours (0-23):", now.getHours());
console.log("Minutes:", now.getMinutes());
console.log("");

// Timestamp (ms since Jan 1, 1970)
console.log("Timestamp:", now.getTime());
console.log("");

// Create specific date
const birthday: Date = new Date(2012, 5, 15); // June 15, 2012 (month 0-indexed!)
console.log("Birthday:", birthday.toDateString());
console.log("");

// Date arithmetic
function daysBetween(d1: Date, d2: Date): number {
  const msPerDay: number = 1000 * 60 * 60 * 24;
  return Math.floor((d2.getTime() - d1.getTime()) / msPerDay);
}

const start: Date = new Date(2025, 0, 1);  // Jan 1, 2025
const end: Date = new Date(2025, 5, 21);   // Jun 21, 2025
console.log(`Days from Jan 1 to Jun 21: ${daysBetween(start, end)}`);
console.log("");

// Age calculator
function calculateAge(birthDate: Date): number {
  const today: Date = new Date();
  let age: number = today.getFullYear() - birthDate.getFullYear();
  const m: number = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}
console.log("Age if born June 15, 2012:", calculateAge(birthday));

/*
 * AI CONNECTION:
 * Time series: Stock prices, weather, sensors - all use timestamps.
 * Event ordering: "What happened first?" - critical for logs and traces.
 */
