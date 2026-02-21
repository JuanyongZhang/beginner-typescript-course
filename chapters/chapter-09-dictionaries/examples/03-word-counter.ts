/**
 * Chapter 9 - Example 3: Word Frequency Counter
 *
 * Count how often each word appears in text using a Map!
 * AI does this for sentiment analysis and keyword detection.
 */

const text: string =
  "AI loves data. Data loves AI. More data means smarter AI.";

// Create a Map: word (key) -> count (value)
const wordCount = new Map<string, number>();

// Split text into words (lowercase, no punctuation for simplicity)
const words: string[] = text.toLowerCase().split(/\s+/);

for (const word of words) {
  const current = wordCount.get(word) ?? 0; // Get current count or 0
  wordCount.set(word, current + 1); // Increase count
}

console.log("--- Word Frequency (AI-Style) ---\n");
console.log(`Text: "${text}"\n`);
console.log("Word counts:");

for (const [word, count] of wordCount) {
  console.log(`  "${word}": ${count}`);
}

console.log(`\nTotal unique words: ${wordCount.size}`);

/*
 * EXPECTED OUTPUT:
 * --- Word Frequency (AI-Style) ---
 *
 * Text: "AI loves data. Data loves AI. More data means smarter AI."
 *
 * Word counts:
 *   "ai": 3
 *   "loves": 2
 *   "data": 2
 *   "more": 1
 *   "means": 1
 *   "smarter": 1
 *
 * Total unique words: 6
 *
 * AI CONNECTION:
 * NLP (Natural Language Processing) counts words to:
 * - Find important keywords
 * - Detect sentiment (positive/negative words)
 * - Build word embeddings from frequency
 */
