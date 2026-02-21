/**
 * Mid-Project 2: Interactive Chatbot
 * Intent detection, memory, personality.
 */

import * as readline from "readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const memory: { userName: string | null } = { userName: null };

function detectIntent(text: string): string {
  const l = text.toLowerCase();
  if (/my name is|i'm |i am /.test(l)) return "set_name";
  if (/hello|hi|hey/.test(l)) return "greeting";
  if (/bye|exit|quit/.test(l)) return "goodbye";
  if (/joke|funny/.test(l)) return "joke";
  if (/recommend|suggest/.test(l)) return "recommend";
  return "unknown";
}

const responses: Record<string, string[]> = {
  greeting: ["Hi!", "Hello! 👋", "Hey there!"],
  goodbye: ["Bye! 👋", "See you!"],
  joke: ["Why did the code cross the road? To get to the other function! 😄", "What's a programmer's favorite snack? Cookies! 🍪"],
  recommend: ["Try a sci-fi movie!", "How about a comedy?"],
  unknown: ["I'm not sure. Try 'joke' or 'recommend'!"],
};

function getReply(intent: string, text: string): string {
  if (intent === "set_name") {
    const m = text.match(/(?:my name is|i'm|i am)\s+(\w+)/i);
    if (m) memory.userName = m[1];
    return `Nice to meet you, ${memory.userName}!`;
  }
  const opts = responses[intent] ?? responses.unknown;
  let r = opts[Math.floor(Math.random() * opts.length)];
  if (memory.userName && intent === "greeting") r = `Hi ${memory.userName}! ${r}`;
  return r;
}

console.log("🤖 Interactive Chatbot - Type 'bye' to exit\n");
function chat(): void {
  rl.question("You: ", (input) => {
    const intent = detectIntent(input);
    if (intent === "goodbye") {
      console.log("Bot: " + (memory.userName ? `Bye ${memory.userName}!` : "Bye!"));
      rl.close();
      return;
    }
    console.log("Bot:", getReply(intent, input), "\n");
    chat();
  });
}
chat();
