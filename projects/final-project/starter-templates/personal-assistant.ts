/**
 * Final Project - Starter: Personal AI Assistant
 * Add: chat, reminders, recommendations, memory
 */

import * as readline from "readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const reminders: string[] = [];
let userName: string = "";

console.log("🤖 Personal Assistant - Commands: hello, remind X, list, recommend GENRE, bye\n");

function chat(): void {
  rl.question("You: ", (input) => {
    const text = input.trim().toLowerCase();
    if (text === "bye") {
      console.log(userName ? `Bye ${userName}!` : "Bye!");
      rl.close();
      return;
    }
    if (text.startsWith("remind ")) {
      reminders.push(text.slice(7));
      console.log("Got it!\n");
    } else if (text === "list") {
      console.log(reminders.length ? reminders.join("\n") : "No reminders.\n");
    } else if (text.startsWith("recommend ")) {
      const genre = text.slice(10);
      const suggestions: Record<string, string> = { sci fi: "Star Wars", comedy: "Superbad", action: "Die Hard" };
      console.log("Try:", suggestions[genre] ?? "Tell me a genre (sci fi, comedy, action)\n");
    } else if (text.includes("name is") || text.includes("i'm ")) {
      const m = input.match(/(?:name is|i'm)\s+(\w+)/i);
      if (m) userName = m[1];
      console.log(`Hi ${userName}!\n`);
    } else {
      console.log("Commands: remind X, list, recommend GENRE, bye\n");
    }
    chat();
  });
}
chat();
