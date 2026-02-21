/**
 * Chapter 6 - Example 3: Game AI - Difficulty Adjuster
 *
 * Games use AI to adjust difficulty! If you're winning too
 * easily, the game gets harder. If you're struggling, it helps.
 */

const playerWins: number = 8;  // Out of last 10 games
const lossStreak: number = 4;  // Consecutive losses

let difficulty: string = 'Normal';  // Default

if (playerWins >= 8 && lossStreak <= 1) {
  difficulty = 'Hard';  // Player is dominating - make it challenging!
  console.log('AI: You're doing great! Increasing difficulty to HARD.');
} else if (lossStreak >= 3 || playerWins <= 2) {
  difficulty = 'Easy';  // Player needs help
  console.log('AI: Let me make it a bit easier for you.');
} else if (playerWins >= 6) {
  difficulty = 'Medium-Hard';
  console.log('AI: Stepping it up a notch!');
} else {
  console.log(`AI: Keeping difficulty at ${difficulty}.`);
}

console.log(`Current difficulty: ${difficulty}`);

/*
 * LOGICAL OPERATORS:
 * &&  AND - both must be true
 * ||  OR  - at least one must be true
 * !   NOT - flips true to false, false to true
 *
 * AI CONNECTION:
 * Adaptive difficulty is used in many games - from casual
 * mobile games to competitive esports. The AI "observes"
 * your performance and adjusts!
 */
