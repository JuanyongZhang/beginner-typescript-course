/**
 * Chapter 15 - Example 5: Complete Smart Chatbot
 *
 * Full chatbot: intent + response + memory
 * Run with: npx ts-node 05-chatbot-complete.ts
 */

import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

type Intent =
  | "greeting"
  | "goodbye"
  | "question"
  | "request_joke"
  | "ask_name"
  | "compliment"
  | "unknown";

const memory: { userName: string | null; messageCount: number } = {
  userName: null,
  messageCount: 0,
};

function detectIntent(text: string): Intent {
  const lower = text.toLowerCase().trim();
  if (/^(hi|hey|hello|howdy)\b|^hi$|^hello$/.test(lower)) return "greeting";
  if (/bye|goodbye|see ya|exit/.test(lower)) return "goodbye";
  if (/joke|funny/.test(lower)) return "request_joke";
  if (/name|who are you/.test(lower)) return "ask_name";
  if (/great|awesome|love|thank/.test(lower)) return "compliment";
  if (lower.includes("?")) return "question";
  if (/my name is|i'm |i am |call me /.test(lower)) {
    const m = lower.match(/(?:my name is|i'm|i am|call me)\s+(\w+)/);
    if (m) memory.userName = m[1];
    return "greeting";
  }
  return "unknown";
}

const responses: Record<Intent, string[]> = {
  greeting: ["Hi! How can I help?", "Hello! What's up?", "Hey there! 👋"],
  goodbye: ["Bye! 👋", "Goodbye! Take care!"],
  question: ["Good question! I'm still learning.", "Try searching that online!"],
  request_joke: [
    "Why did the scarecrow win? He was outstanding in his field! 🌾",
    "What do you call a fake noodle? An impasta! 🍝",
  ],
  ask_name: ["I'm ChatBot! What's your name?", "You can call me ChatBot!"],
  compliment: ["Thanks! You're great too! 🌟", "Aw, thank you! 🙏"],
  unknown: ["I'm not sure. Try again!", "Hmm, I didn't get that."],
};

function getReply(intent: Intent): string {
  const options = responses[intent] ?? responses.unknown;
  let reply = options[Math.floor(Math.random() * options.length)];
  if (memory.userName && intent === "greeting" && memory.messageCount > 1) {
    reply = `Hi again, ${memory.userName}! ${reply}`;
  }
  return reply;
}

console.log("🤖 Smart Chatbot - Type 'bye' to exit\n");

function chat() {
  rl.question("You: ", (input: string) => {
    const text = input.trim();
    if (!text) {
      console.log("Bot: (Say something!)\n");
      chat();
      return;
    }

    if (text.toLowerCase() === "bye") {
      const farewell = memory.userName
        ? `Goodbye, ${memory.userName}! 👋`
        : "Goodbye! 👋";
      console.log(`Bot: ${farewell}`);
      rl.close();
      return;
    }

    memory.messageCount++;
    const intent = detectIntent(text);
    const reply = getReply(intent);
    console.log(`Bot: ${reply}\n`);
    chat();
  });
}

chat();
