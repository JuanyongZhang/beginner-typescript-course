/**
 * Final Project - Starter: Text Game with AI
 * Rock-Paper-Scissors or Guess the Number
 */

const choices = ["rock", "paper", "scissors"];
const wins: Record<string, string> = { rock: "scissors", paper: "rock", scissors: "paper" };

function playRPS(player: string): string {
  const p = player.toLowerCase();
  if (!choices.includes(p)) return "Invalid! Use rock, paper, or scissors.";
  const ai = choices[Math.floor(Math.random() * 3)];
  if (p === ai) return `Tie! Both ${p}`;
  if (wins[p] === ai) return `You win! ${p} beats ${ai} 🎉`;
  return `AI wins! ${ai} beats ${p} 🤖`;
}

console.log(playRPS("rock"));
console.log(playRPS("paper"));
