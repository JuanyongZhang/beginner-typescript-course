/**
 * Mini-Project 9: Spam Detector
 * Classify messages as spam or not.
 */

const spamWords: string[] = ["free", "winner", "click", "urgent", "act now", "cash", "prize"];

function isSpam(text: string): boolean {
  const lower = text.toLowerCase();
  let hits = 0;
  for (const w of spamWords) {
    if (lower.includes(w)) hits++;
  }
  return hits >= 2 || (hits >= 1 && text.length < 50);
}

const messages = [
  "You won a free prize! Click now!",
  "Hey, wanna hang out tomorrow?",
  "URGENT: Act now for cash prize!!!",
];
messages.forEach((m) => console.log(`"${m.slice(0, 30)}..." → ${isSpam(m) ? "SPAM" : "OK"}`));
