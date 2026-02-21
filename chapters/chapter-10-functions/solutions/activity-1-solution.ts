/**
 * Chapter 10 - Activity 1 Solution: Greeting Generator
 */

function greet(name: string): string {
  return `Hello, ${name}!`;
}

function greetFormal(name: string, title: string): string {
  return `Good day, ${title} ${name}.`;
}

function greetTime(name: string, timeOfDay: string = "day"): string {
  return `Good ${timeOfDay}, ${name}!`;
}

console.log(greet("Alex"));
console.log(greetFormal("Smith", "Mr."));
console.log(greetTime("Alex"));
console.log(greetTime("Sam", "evening"));
