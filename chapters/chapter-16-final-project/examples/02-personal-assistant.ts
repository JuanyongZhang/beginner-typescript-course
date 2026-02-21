/**
 * Chapter 16 - Example 2: Personal AI Assistant
 *
 * Combines chatbot, reminders, and simple recommendations.
 * A template for your Personal Assistant project!
 */

import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const reminders: string[] = [];
const userName: string = "User";
const recommendations: Map<string, string[]> = new Map([
  ["sci-fi", ["Star Wars", "Dune", "The Matrix"]],
  ["comedy", ["Superbad", "Napoleon Dynamite", "Ghostbusters"]],
  ["action", ["Die Hard", "Mad Max", "John Wick"]],
]);

function detectIntent(text: string): string {
  const lower = text.toLowerCase();
  if (/hello|hi|hey/.test(lower)) return "greeting";
  if (/remind|remember|add/.test(lower)) return "add_reminder";
  if (/reminders|list|what do i have/.test(lower)) return "list_reminders";
  if (/recommend|suggest|movie|watch/.test(lower)) return "recommend";
  if (/bye|exit|quit/.test(lower)) return "goodbye";
  return "unknown";
}

function getReply(intent: string, text: string): string {
  switch (intent) {
    case "greeting":
      return `Hi ${userName}! I can remind you of things or recommend movies. What would you like?`;
    case "add_reminder":
      reminders.push(text.replace(/remind|remember|add/gi, "").trim());
      return "Got it! I'll remind you.";
    case "list_reminders":
      return reminders.length > 0
        ? `Reminders: ${reminders.join(", ")}`
        : "No reminders yet.";
    case "recommend":
      for (const [genre, list] of recommendations) {
        if (text.toLowerCase().includes(genre)) {
          const pick = list[Math.floor(Math.random() * list.length)];
          return `How about ${pick}?`;
        }
      }
      return "Tell me a genre (sci-fi, comedy, action) and I'll suggest something!";
    case "goodbye":
      return "Goodbye! 👋";
    default:
      return "I can add reminders or recommend movies. Try 'remind me to...' or 'recommend a comedy'.";
  }
}

console.log("🤖 Personal Assistant - Type 'bye' to exit\n");

function chat(): void {
  rl.question("You: ", (input: string) => {
    const text = input.trim();
    if (!text) {
      chat();
      return;
    }

    const intent = detectIntent(text);
    const reply = getReply(intent, text);
    console.log(`Assistant: ${reply}\n`);

    if (intent === "goodbye") {
      rl.close();
      return;
    }
    chat();
  });
}

chat();
