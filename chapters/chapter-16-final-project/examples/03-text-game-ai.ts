/**
 * Chapter 16 - Example 3: Text Game with AI Opponent
 *
 * Rock-Paper-Scissors with a simple AI that sometimes predicts.
 * Template for Game AI project!
 */

import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const choices: string[] = ["rock", "paper", "scissors"];
const wins: Record<string, string> = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper",
};

let playerWins: number = 0;
let aiWins: number = 0;
let lastPlayerChoice: string = "";

function getAIChoice(): string {
  // Easy: random. Hard: try to counter last player choice
  if (lastPlayerChoice && Math.random() < 0.4) {
    return wins[lastPlayerChoice];
  }
  return choices[Math.floor(Math.random() * 3)];
}

function playRound(player: string): void {
  player = player.toLowerCase();
  if (!choices.includes(player)) {
    console.log("Invalid! Choose rock, paper, or scissors.\n");
    return;
  }

  lastPlayerChoice = player;
  const ai: string = getAIChoice();

  console.log(`You: ${player}  |  AI: ${ai}`);

  if (player === ai) {
    console.log("Tie!\n");
    return;
  }

  if (wins[player] === ai) {
    playerWins++;
    console.log("You win! 🎉\n");
  } else {
    aiWins++;
    console.log("AI wins! 🤖\n");
  }

  console.log(`Score: You ${playerWins} - ${aiWins} AI\n`);
}

console.log("🪨📄✂️ Rock-Paper-Scissors vs AI\n");
console.log("Type: rock, paper, scissors, or quit\n");

function gameLoop(): void {
  rl.question("Your choice: ", (input: string) => {
    const choice = input.trim().toLowerCase();
    if (choice === "quit") {
      console.log(`Final: You ${playerWins} - ${aiWins} AI. Bye! 👋`);
      rl.close();
      return;
    }
    playRound(choice);
    gameLoop();
  });
}

gameLoop();
