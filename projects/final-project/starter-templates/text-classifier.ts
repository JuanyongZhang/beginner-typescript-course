/**
 * Final Project - Starter: Text Classifier
 * Categories, word count, sentiment
 */

const rules: Map<string, string[]> = new Map([
  ["tech", ["code", "computer", "programming"]],
  ["sports", ["game", "team", "score"]],
]);

function classify(text: string): string[] {
  const lower = text.toLowerCase();
  const out: string[] = [];
  for (const [cat, words] of rules) {
    if (words.some((w) => lower.includes(w))) out.push(cat);
  }
  return out.length ? out : ["unknown"];
}

const sample = "I love programming and code!";
console.log("Text:", sample);
console.log("Categories:", classify(sample));
console.log("Words:", sample.split(/\s+/).length);
