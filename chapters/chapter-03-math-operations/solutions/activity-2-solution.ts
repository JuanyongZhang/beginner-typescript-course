// Activity 2 Solution: AI Score Calculator
const keywordMatch = 0.85;
const contextMatch = 0.72;
const relevanceMatch = 0.9;

const weightedScore = keywordMatch * 0.5 + contextMatch * 0.3 + relevanceMatch * 0.2;
const scorePercent = weightedScore * 100;
const isEven = Math.round(scorePercent) % 2 === 0;

console.log("AI Confidence Factors:");
console.log(`Keyword: ${(keywordMatch * 100).toFixed(0)}%`);
console.log(`Context: ${(contextMatch * 100).toFixed(0)}%`);
console.log(`Relevance: ${(relevanceMatch * 100).toFixed(0)}%`);
console.log("-------------------");
console.log(`Weighted Score: ${scorePercent.toFixed(1)}%`);
console.log(`Score is even: ${isEven}`);
