/**
 * Mini-Project 1: Sentiment Analyzer
 * Classify text as positive, negative, or neutral.
 */

const positiveWords: string[] = ["love", "great", "amazing", "awesome", "happy", "best", "excellent"];
const negativeWords: string[] = ["hate", "terrible", "awful", "bad", "worst", "sad", "angry"];

function analyzeSentiment(text: string): string {
  const lower = text.toLowerCase();
  let pos = 0, neg = 0;
  for (const w of positiveWords) if (lower.includes(w)) pos++;
  for (const w of negativeWords) if (lower.includes(w)) neg++;
  if (pos > neg) return "positive";
  if (neg > pos) return "negative";
  return "neutral";
}

const samples = ["I love this!", "This is terrible.", "The weather is okay."];
samples.forEach((s) => console.log(`"${s}" → ${analyzeSentiment(s)}`));
