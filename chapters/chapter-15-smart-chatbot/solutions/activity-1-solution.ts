/**
 * Chapter 15 - Activity 1 Solution: Intent Detector
 */

type Intent =
  | "greeting"
  | "goodbye"
  | "question"
  | "request_help"
  | "request_joke"
  | "compliment"
  | "unknown";

function detectIntent(text: string): Intent {
  const lower: string = text.toLowerCase().trim();
  if (lower.length === 0) return "unknown";

  if (/bye|goodbye|see ya|exit|later\b/.test(lower)) return "goodbye";
  if (/^(hi|hey|hello|howdy|yo)\b|^hi$|^hello$/.test(lower)) return "greeting";
  if (/help|assist|how do i|can you help/.test(lower)) return "request_help";
  if (/joke|funny|laugh/.test(lower)) return "request_joke";
  if (/great|awesome|love|amazing|thank|nice/.test(lower)) return "compliment";
  if (lower.includes("?")) return "question";

  return "unknown";
}

// Test
const tests: string[] = [
  "Hello!",
  "Bye",
  "What is TypeScript?",
  "Tell me a joke",
  "Can you help me?",
  "Thanks, you're awesome!",
  "  ",
];

for (const t of tests) {
  console.log(`"${t}" → ${detectIntent(t)}`);
}
