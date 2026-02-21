// Example 5: AI-style calculator
const baseScore = 1000;
const timeBonus = 250;
const accuracyMultiplier = 1.5;

const total = (baseScore + timeBonus) * accuracyMultiplier;
console.log(`Your score: ${Math.round(total)}`);

const confidence = 0.8745;
console.log(`AI confidence: ${(confidence * 100).toFixed(2)}%`);
