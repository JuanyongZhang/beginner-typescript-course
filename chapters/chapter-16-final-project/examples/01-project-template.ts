/**
 * Chapter 16 - Example 1: Project Template
 *
 * Starter template for your final project.
 * Replace placeholders with your own logic!
 */

import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// === YOUR DATA (customize!) ===
const data: string[] = ["item1", "item2", "item3"];

// === MAIN MENU ===
function showMenu(): void {
  console.log("\n--- Main Menu ---");
  console.log("1. Option A");
  console.log("2. Option B");
  console.log("3. Quit");
  console.log("");
}

// === HANDLERS (replace with your logic!) ===
function handleOptionA(): void {
  console.log("You chose A! Data:", data);
}

function handleOptionB(): void {
  console.log("You chose B!");
}

// === MAIN LOOP ===
function main(): void {
  showMenu();
  rl.question("Choice: ", (answer: string) => {
    const choice: string = answer.trim();
    if (choice === "1") handleOptionA();
    else if (choice === "2") handleOptionB();
    else if (choice === "3") {
      console.log("Goodbye! 👋");
      rl.close();
      return;
    } else {
      console.log("Invalid. Try 1, 2, or 3.");
    }
    main();
  });
}

console.log("🚀 Welcome to My AI Project!\n");
main();
