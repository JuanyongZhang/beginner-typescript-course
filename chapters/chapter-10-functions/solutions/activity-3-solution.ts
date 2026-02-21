/**
 * Chapter 10 - Activity 3 Solution: AI Prediction Module
 */

const positiveKeywords = ["happy", "love", "cool"];
const negativeKeywords = ["sad", "angry", "bad"];

function classifyEmoji(text: string): string {
  const lower = text.toLowerCase();
  for (const w of positiveKeywords) {
    if (lower.includes(w)) return "😊";
  }
  for (const w of negativeKeywords) {
    if (lower.includes(w)) return "😢";
  }
  return "😐";
}

function confidenceScore(matches: number, totalKeywords: number): number {
  if (totalKeywords === 0) return 0;
  return Math.round((matches / totalKeywords) * 100);
}

function predictWithConfidence(text: string): void {
  const emoji = classifyEmoji(text);
  const allKeywords = [...positiveKeywords, ...negativeKeywords];
  let matches = 0;
  const lower = text.toLowerCase();
  for (const w of allKeywords) {
    if (lower.includes(w)) matches++;
  }
  const score = confidenceScore(matches, allKeywords.length);
  console.log(`Prediction: ${emoji} | Confidence: ${score}%`);
}

predictWithConfidence("I feel so happy today!");
predictWithConfidence("This is bad and angry");
predictWithConfidence("The weather is nice");
