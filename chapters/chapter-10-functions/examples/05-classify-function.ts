/**
 * Chapter 10 - Example 5: Classification Function
 *
 * Classify text into categories - like spam filter or sentiment!
 * AI does this to sort things into groups.
 */

type Category = "positive" | "negative" | "neutral";

const positiveWords: string[] = ["great", "love", "awesome", "happy", "best"];
const negativeWords: string[] = ["bad", "hate", "terrible", "sad", "worst"];

function classifySentiment(text: string): Category {
  const lower = text.toLowerCase();
  let posCount = 0;
  let negCount = 0;

  for (const word of positiveWords) {
    if (lower.includes(word)) posCount++;
  }
  for (const word of negativeWords) {
    if (lower.includes(word)) negCount++;
  }

  if (posCount > negCount) return "positive";
  if (negCount > posCount) return "negative";
  return "neutral";
}

console.log("--- Simple Sentiment Classifier ---\n");

const tests: string[] = [
  "This movie is great, I love it!",
  "Terrible experience, worst day ever.",
  "It was okay, nothing special.",
];

for (const text of tests) {
  const result = classifySentiment(text);
  console.log(`"${text}"`);
  console.log(`  → ${result}\n`);
}

/*
 * EXPECTED OUTPUT:
 * --- Simple Sentiment Classifier ---
 *
 * "This movie is great, I love it!"
 *   → positive
 *
 * "Terrible experience, worst day ever."
 *   → negative
 *
 * "It was okay, nothing special."
 *   → neutral
 *
 * AI CONNECTION:
 * Classification = putting things into categories.
 * Spam filters: spam vs not spam
 * Sentiment: positive vs negative
 * Image AI: cat vs dog vs car
 * Our version uses keyword counting; real AI uses
 * trained models on huge datasets!
 */
