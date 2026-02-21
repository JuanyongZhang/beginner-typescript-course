// Example 2: AI Recommendation Score (like Netflix!)
const genreMatch = 0.9;
const directorMatch = 0.7;
const ratingMatch = 0.8;

const matchScore = genreMatch * 0.5 + directorMatch * 0.3 + ratingMatch * 0.2;
console.log(`Match score: ${(matchScore * 100).toFixed(1)}%`);
