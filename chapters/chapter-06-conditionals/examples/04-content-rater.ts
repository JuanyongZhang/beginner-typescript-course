/**
 * Chapter 6 - Example 4: Content Rater
 *
 * AI rates content! Like YouTube's age restrictions or
 * movie content ratings. We'll use keywords to rate text.
 */

const review: string = 'This movie was amazing and so fun! I loved every minute!';
const lowerReview: string = review.toLowerCase();

// Count positive and negative keywords (simplified sentiment)
const positiveWords: string[] = ['amazing', 'love', 'great', 'awesome', 'fun', 'best', 'excellent'];
const negativeWords: string[] = ['bad', 'terrible', 'hate', 'boring', 'worst', 'awful'];

let positiveCount: number = 0;
let negativeCount: number = 0;

for (const word of positiveWords) {
  if (lowerReview.includes(word)) positiveCount++;
}
for (const word of negativeWords) {
  if (lowerReview.includes(word)) negativeCount++;
}

// Decide rating
let rating: string;
if (positiveCount > negativeCount && positiveCount >= 2) {
  rating = '⭐ Positive - Great content!';
} else if (negativeCount > positiveCount) {
  rating = '👎 Negative - Might need review';
} else {
  rating = '😐 Neutral - Mixed feelings';
}

console.log(`Review: "${review}"`);
console.log(`Sentiment: ${rating}`);

/*
 * AI CONNECTION:
 * Sentiment analysis is a real AI task! Companies use it to:
 * - Monitor social media (how do people feel about our product?)
 * - Filter reviews (show the positive ones first)
 * - Detect toxic comments
 * Ours uses simple keyword counting. Real AI learns from data!
 */
