/**
 * Chapter 9 - Example 5: Recommendation Scores with Map
 *
 * Store item IDs and their "match scores" - like Netflix recommendations!
 */

// Map: movie title -> recommendation score (0-100)
const recommendationScores = new Map<string, number>();

// Simulate AI calculating scores for a user who likes "Stranger Things"
recommendationScores.set("Stranger Things", 100); // They already like it
recommendationScores.set("Wednesday", 92);
recommendationScores.set("The Witcher", 85);
recommendationScores.set("Black Mirror", 78);
recommendationScores.set("Squid Game", 88);
recommendationScores.set("Romantic Comedy", 15); // Not their style
recommendationScores.set("Sports Documentary", 10);

console.log("--- Recommendation Scores (Netflix-Style) ---\n");
console.log("Based on your likes, here are your top picks:\n");

// Convert to array, sort by score (highest first), take top 5
const sorted = Array.from(recommendationScores.entries())
  .sort((a, b) => b[1] - a[1])
  .slice(0, 5);

let rank = 1;
for (const [title, score] of sorted) {
  const stars = "★".repeat(Math.floor(score / 20)) + "☆".repeat(5 - Math.floor(score / 20));
  console.log(`${rank}. ${title} (${score}% match) ${stars}`);
  rank++;
}

console.log("\n(Only showing top 5 - AI picks the best matches!)");

/*
 * EXPECTED OUTPUT:
 * --- Recommendation Scores (Netflix-Style) ---
 *
 * Based on your likes, here are your top picks:
 *
 * 1. Stranger Things (100% match) ★★★★★
 * 2. Wednesday (92% match) ★★★★★
 * 3. Squid Game (88% match) ★★★★★
 * 4. The Witcher (85% match) ★★★★☆
 * 5. Black Mirror (78% match) ★★★☆☆
 *
 * (Only showing top 5 - AI picks the best matches!)
 *
 * AI CONNECTION:
 * Recommendation systems compute scores for every item.
 * They store item -> score in a Map, then sort and show top results!
 */
