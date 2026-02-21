/**
 * Mini-Project 10: Game AI Opponent
 * Guess the number with AI hints.
 */

const secret = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess(guess: number): string {
  attempts++;
  if (guess === secret) return `Correct! 🎉 (in ${attempts} tries)`;
  if (guess < secret) return "Too low! Try higher.";
  return "Too high! Try lower.";
}

// Demo: simulate a few guesses
console.log("Secret (for demo):", secret);
console.log("Guess 50:", checkGuess(50));
console.log("Guess 25:", checkGuess(25));
console.log("Guess 37:", checkGuess(37));
// In real game, loop with readline until correct
