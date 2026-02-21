/**
 * Chapter 15 - Example 2: Intent Detector
 *
 * Detect what the user wants from their message.
 * This is how Siri and Alexa know what to do!
 */

console.log("--- Intent Detector ---\n");

type Intent =
  | "greeting"
  | "goodbye"
  | "question"
  | "request_joke"
  | "request_time"
  | "ask_name"
  | "compliment"
  | "complaint"
  | "unknown";

function detectIntent(text: string): Intent {
  const lower: string = text.toLowerCase().trim();
  if (lower.length === 0) return "unknown";

  if (/^(hi|hey|hello|howdy|yo)\b/.test(lower) || lower === "hi" || lower === "hello") {
    return "greeting";
  }
  if (/bye|goodbye|see ya|later|exit/.test(lower)) {
    return "goodbye";
  }
  if (/joke|funny|laugh|humor/.test(lower)) {
    return "request_joke";
  }
  if (/time|what time|clock|hour/.test(lower)) {
    return "request_time";
  }
  if (/name|who are you|your name/.test(lower)) {
    return "ask_name";
  }
  if (/great|awesome|love|amazing|thank/.test(lower)) {
    return "compliment";
  }
  if (/bad|terrible|hate|awful|worst/.test(lower)) {
    return "complaint";
  }
  if (lower.includes("?")) {
    return "question";
  }

  return "unknown";
}

// Test
const testMessages: string[] = [
  "Hello!",
  "What time is it?",
  "Tell me a joke",
  "You're amazing!",
  "What's your name?",
  "I hate this",
  "Bye!",
  "How does gravity work?",
];

for (const msg of testMessages) {
  console.log(`"${msg}" → ${detectIntent(msg)}`);
}

/*
 * EXPECTED OUTPUT:
 * "Hello!" → greeting
 * "What time is it?" → request_time
 * "Tell me a joke" → request_joke
 * "You're amazing!" → compliment
 * "What's your name?" → ask_name
 * "I hate this" → complaint
 * "Bye!" → goodbye
 * "How does gravity work?" → question
 *
 * AI CONNECTION:
 * Real voice assistants use ML models for intent. We use rules.
 * Same idea: map input -> intent -> action!
 */
