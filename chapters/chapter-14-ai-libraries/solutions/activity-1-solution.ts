/**
 * Chapter 14 - Activity 1 Solution: Random Data Generator
 */

function randomNumbers(count: number, min: number, max: number): number[] {
  const result: number[] = [];
  for (let i = 0; i < count; i++) {
    result.push(Math.floor(Math.random() * (max - min + 1)) + min);
  }
  return result;
}

const wordList: string[] = ["happy", "sad", "excited", "calm", "curious", "brave", "kind"];

function randomWords(count: number): string[] {
  const result: string[] = [];
  for (let i = 0; i < count; i++) {
    result.push(wordList[Math.floor(Math.random() * wordList.length)]);
  }
  return result;
}

interface FakeUser {
  id: number;
  name: string;
  age: number;
  score: number;
}

const firstNames: string[] = ["Alex", "Sam", "Jordan", "Taylor", "Morgan"];
const lastNames: string[] = ["Smith", "Lee", "Chen", "Brown", "Kim"];

function randomUser(id: number): FakeUser {
  return {
    id,
    name: randomChoice(firstNames) + " " + randomChoice(lastNames),
    age: Math.floor(Math.random() * 10) + 10,
    score: Math.floor(Math.random() * 100) + 1,
  };
}

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDataset(size: number): FakeUser[] {
  const users: FakeUser[] = [];
  for (let i = 1; i <= size; i++) {
    users.push(randomUser(i));
  }
  return users;
}

// Test
console.log("Random numbers:", randomNumbers(5, 1, 100));
console.log("Random words:", randomWords(3));
console.log("Random user:", randomUser(1));
console.log("\nDataset (JSON):\n", JSON.stringify(randomDataset(3), null, 2));
