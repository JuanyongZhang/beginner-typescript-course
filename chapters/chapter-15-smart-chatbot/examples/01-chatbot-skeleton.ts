/**
 * Chapter 15 - Example 1: Chatbot Skeleton
 *
 * Basic structure: input -> process -> output
 * The foundation every chatbot needs!
 */

import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("🤖 Chatbot Skeleton - Type 'bye' to exit\n");

function processMessage(input: string): string {
  // Placeholder: echo back with prefix
  return `You said: ${input}`;
}

function chat() {
  rl.question("You: ", (userInput: string) => {
    const trimmed: string = userInput.trim();

    if (trimmed.toLowerCase() === "bye") {
      console.log("Bot: Goodbye! 👋");
      rl.close();
      return;
    }

    if (trimmed.length === 0) {
      console.log("Bot: (You didn't type anything!)\n");
      chat();
      return;
    }

    const reply: string = processMessage(trimmed);
    console.log(`Bot: ${reply}\n`);
    chat();
  });
}

chat();

/*
 * EXPECTED FLOW:
 * 🤖 Chatbot Skeleton - Type 'bye' to exit
 *
 * You: Hello
 * Bot: You said: Hello
 *
 * You: bye
 * Bot: Goodbye! 👋
 *
 * AI CONNECTION:
 * Every chatbot has this loop: read -> process -> respond.
 * The "process" part gets smarter with intent detection and AI models!
 */
