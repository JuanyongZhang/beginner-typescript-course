/**
 * Chapter 10 - Example 3: Prediction Function
 *
 * Build a simple "AI" prediction function!
 * Real AI is more complex, but the idea is the same.
 */

/**
 * Simple prediction: estimate rating based on average and trend
 * (Simplified - real AI uses neural networks!)
 */
function predictRating(
  averageRating: number,
  trend: string,
  bias: number = 0
): number {
  let prediction = averageRating + bias;

  if (trend === "up") {
    prediction += 0.5;
  } else if (trend === "down") {
    prediction -= 0.5;
  }

  // Clamp between 1 and 5 (like star ratings)
  if (prediction > 5) prediction = 5;
  if (prediction < 1) prediction = 1;

  return Math.round(prediction * 10) / 10; // One decimal place
}

console.log("--- AI Prediction Function ---\n");

const avg = 4.2;
console.log(`Average rating: ${avg}`);
console.log(`Prediction (trend up): ${predictRating(avg, "up")}`);
console.log(`Prediction (trend down): ${predictRating(avg, "down")}`);
console.log(`Prediction (neutral): ${predictRating(avg, "neutral")}`);
console.log(`Prediction (with bias +0.3): ${predictRating(avg, "up", 0.3)}`);

/*
 * EXPECTED OUTPUT:
 * --- AI Prediction Function ---
 *
 * Average rating: 4.2
 * Prediction (trend up): 4.7
 * Prediction (trend down): 3.7
 * Prediction (neutral): 4.2
 * Prediction (with bias +0.3): 5
 *
 * AI CONNECTION:
 * predict() is the core of ML! Given inputs (features),
 * it outputs a prediction. We use simple rules; neural
 * nets use millions of learned parameters.
 */
