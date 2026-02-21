/**
 * Chapter 13 - Activity 2 Solution: Text Classifier
 */

const rules: Map<string, string[]> = new Map([
  ["greeting", ["hello", "hi", "hey", "bye", "goodbye"]],
  ["question", ["what", "how", "why", "when", "where", "who", "?"]],
  ["complaint", ["bad", "terrible", "awful", "hate", "slow", "worst"]],
  ["compliment", ["great", "amazing", "love", "awesome", "best", "excellent"]],
]);

function classify(text: string): string[] {
  if (!text || text.trim().length === 0) return ["unknown"];

  const lower: string = text.toLowerCase().trim();
  const labels: string[] = [];

  for (const [category, keywords] of rules) {
    for (const word of keywords) {
      if (lower.includes(word)) {
        if (!labels.includes(category)) {
          labels.push(category);
        }
        break;
      }
    }
  }

  return labels.length > 0 ? labels : ["unknown"];
}

// Test
console.log(classify("Hello, how are you?"));      // ["greeting", "question"]
console.log(classify("This service is terrible")); // ["complaint"]
console.log(classify("I love your app!"));         // ["compliment"]
console.log(classify("The sky is blue."));         // ["unknown"]
console.log(classify(""));                          // ["unknown"]
