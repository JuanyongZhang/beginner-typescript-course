/**
 * Chapter 15 - Example 3: Response Generator
 *
 * Map intents to responses. Add variety for a natural feel!
 */

type Intent =
  | "greeting"
  | "goodbye"
  | "question"
  | "request_joke"
  | "ask_name"
  | "compliment"
  | "unknown";

const responses: Record<Intent, string[]> = {
  greeting: [
    "Hi there! 👋 How can I help you today?",
    "Hello! Great to meet you!",
    "Hey! What's up?",
  ],
  goodbye: [
    "Goodbye! Have a great day! 👋",
    "See you later! Take care!",
    "Bye! Talk to you soon!",
  ],
  question: [
    "That's a good question! I'm still learning.",
    "Hmm, I don't have that answer yet. Try asking Google!",
    "Interesting! I'll need to look that up.",
  ],
  request_joke: [
    "Why did the scarecrow win an award? He was outstanding in his field! 🌾",
    "What do you call a fake noodle? An impasta! 🍝",
    "Why don't scientists trust atoms? Because they make up everything! ⚛️",
  ],
  ask_name: [
    "I'm Bot-Bot! What's your name?",
    "You can call me Bot-Bot. And you?",
    "I'm your friendly chatbot! Who are you?",
  ],
  compliment: [
    "Thanks! You're pretty great too! 🌟",
    "Aw, thank you! That made my day!",
    "You're too kind! 🙏",
  ],
  unknown: [
    "I'm not sure I understand. Could you try again?",
    "Hmm, I didn't get that. Try asking something different!",
    "Sorry, I don't have a response for that yet.",
  ],
};

function getResponse(intent: Intent): string {
  const options: string[] = responses[intent] ?? responses.unknown;
  return options[Math.floor(Math.random() * options.length)];
}

// Demo
console.log("--- Response Generator ---\n");
console.log("greeting →", getResponse("greeting"));
console.log("request_joke →", getResponse("request_joke"));
console.log("unknown →", getResponse("unknown"));

/*
 * AI CONNECTION:
 * ChatGPT generates unique responses each time. We pick randomly from a list.
 * Same idea: intent -> choose/generate reply!
 */
