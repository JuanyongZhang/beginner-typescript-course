/**
 * Chapter 13 - Example 2: Rule-Based Text Classifier
 *
 * Sort text into categories using keyword rules.
 * Like spam filters and sentiment analyzers!
 */

console.log("--- Simple Text Classifier ---\n");

// Define categories and their keyword rules (like training data!)
const categoryRules: Map<string, string[]> = new Map([
  ["greeting", ["hello", "hi", "hey", "good morning", "goodbye"]],
  ["question", ["what", "how", "why", "when", "where", "?", "who"]],
  ["emotion_positive", ["love", "amazing", "great", "awesome", "happy", "excited"]],
  ["emotion_negative", ["hate", "sad", "awful", "terrible", "angry", "disappointed"]],
  ["help", ["help", "assist", "support", "problem", "issue"]],
]);

function classifyText(text: string): string[] {
  const lower: string = text.toLowerCase();
  const matches: string[] = [];

  for (const [category, keywords] of categoryRules) {
    for (const word of keywords) {
      if (lower.includes(word)) {
        if (!matches.includes(category)) {
          matches.push(category);
        }
        break;
      }
    }
  }

  return matches.length > 0 ? matches : ["unknown"];
}

// Test the classifier
const messages: string[] = [
  "Hello! How are you today?",
  "I love this game, it's amazing!",
  "I need help with my homework",
  "I hate waiting in line",
  "What is the weather like?",
];

for (const msg of messages) {
  const labels: string[] = classifyText(msg);
  console.log(`"${msg}"`);
  console.log(`  → ${labels.join(", ")}\n`);
}

// Single best match (first rule wins)
function classifySingle(text: string): string {
  const lower: string = text.toLowerCase();

  for (const [category, keywords] of categoryRules) {
    for (const word of keywords) {
      if (lower.includes(word)) return category;
    }
  }
  return "unknown";
}

console.log("Single-label mode:");
console.log('  "Hello there!" →', classifySingle("Hello there!"));
console.log('  "I need help!" →', classifySingle("I need help!"));

/*
 * EXPECTED OUTPUT:
 * --- Simple Text Classifier ---
 *
 * "Hello! How are you today?"
 *   → greeting, question
 *
 * "I love this game, it's amazing!"
 *   → emotion_positive
 *
 * "I need help with my homework"
 *   → help
 *
 * "I hate waiting in line"
 *   → emotion_negative
 *
 * "What is the weather like?"
 *   → question
 *
 * Single-label mode:
 *   "Hello there!" → greeting
 *   "I need help!" → help
 *
 * AI CONNECTION:
 * Real spam filters train on millions of emails. We use hand-written rules.
 * Same idea: features (keywords) → labels (categories)!
 */
