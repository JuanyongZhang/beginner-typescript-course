/**
 * Chapter 16 - Example 5: Text Classification System
 *
 * Classify text into categories.
 * Template for Text Analyzer project!
 */

const categoryRules: Map<string, string[]> = new Map([
  ["programming", ["code", "function", "variable", "typescript", "javascript", "bug"]],
  ["sports", ["game", "team", "score", "player", "ball", "win"]],
  ["music", ["song", "band", "guitar", "album", "concert", "lyrics"]],
  ["school", ["homework", "test", "class", "teacher", "study", "grade"]],
]);

function classifyText(text: string): string[] {
  const lower = text.toLowerCase();
  const labels: string[] = [];

  for (const [category, keywords] of categoryRules) {
    for (const kw of keywords) {
      if (lower.includes(kw)) {
        if (!labels.includes(category)) labels.push(category);
        break;
      }
    }
  }

  return labels.length > 0 ? labels : ["unknown"];
}

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter((w) => w.length > 0).length;
}

function sentiment(text: string): string {
  const lower = text.toLowerCase();
  const pos = ["love", "great", "amazing", "happy", "awesome"];
  const neg = ["hate", "terrible", "awful", "sad", "bad"];
  for (const w of pos) if (lower.includes(w)) return "positive";
  for (const w of neg) if (lower.includes(w)) return "negative";
  return "neutral";
}

// Demo
const sample = "I love writing TypeScript code and fixing bugs!";
console.log("Text:", sample);
console.log("Categories:", classifyText(sample));
console.log("Word count:", wordCount(sample));
console.log("Sentiment:", sentiment(sample));
