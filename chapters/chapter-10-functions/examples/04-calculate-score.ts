/**
 * Chapter 10 - Example 4: Calculate Score Function
 *
 * Recommendation systems score how well an item matches a user.
 * This is a simplified version!
 */

function calculateMatchScore(
  userRating: number,
  similarity: number,
  popularityBonus: number = 0
): number {
  // Base score: user's typical rating adjusted by how similar the item is
  let score = userRating * similarity;

  // Add popularity boost (0-10)
  score += popularityBonus;

  // Scale to 0-100
  score = score * 10;
  if (score > 100) score = 100;
  if (score < 0) score = 0;

  return Math.round(score);
}

console.log("--- Recommendation Score Calculator ---\n");

console.log("User usually rates 4 stars, 80% similar item:");
console.log(`  Score: ${calculateMatchScore(4, 0.8)}%`);

console.log("\nUser rates 5 stars, 60% similar, +3 popularity bonus:");
console.log(`  Score: ${calculateMatchScore(5, 0.6, 3)}%`);

console.log("\nPerfect match:");
console.log(`  Score: ${calculateMatchScore(5, 1.0, 5)}%`);

/*
 * EXPECTED OUTPUT:
 * --- Recommendation Score Calculator ---
 *
 * User usually rates 4 stars, 80% similar item:
 *   Score: 32%
 *
 * User rates 5 stars, 60% similar, +3 popularity bonus:
 *   Score: 60%
 *
 * Perfect match:
 *   Score: 100%
 *
 * AI CONNECTION:
 * Netflix, Spotify, etc. compute scores for every item.
 * Higher score = more likely to recommend.
 * Our formula is simplified; real ones use collaborative
 * filtering and complex models!
 */
