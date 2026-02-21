/**
 * Chapter 9 - Activity 2 Solution: Word Frequency Counter
 */

const sentence: string =
  "the quick brown fox jumps over the lazy dog the fox is quick";

const wordCount = new Map<string, number>();
const words: string[] = sentence.toLowerCase().split(" ");

for (const word of words) {
  const current = wordCount.get(word) ?? 0;
  wordCount.set(word, current + 1);
}

console.log("--- Word Frequency ---\n");
for (const [word, count] of wordCount) {
  console.log(`${word}: ${count}`);
}

let maxWord = "";
let maxCount = 0;
for (const [word, count] of wordCount) {
  if (count > maxCount) {
    maxCount = count;
    maxWord = word;
  }
}
console.log(`\nMost frequent word: "${maxWord}" (${maxCount} times)`);
