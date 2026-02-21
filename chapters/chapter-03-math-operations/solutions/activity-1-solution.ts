// Activity 1 Solution: Movie Match Score
const actionRatingA = 8;
const comedyRatingA = 6;
const horrorRatingA = 3;
const actionRatingB = 7;
const comedyRatingB = 8;
const horrorRatingB = 4;

const actionDiff = Math.abs(actionRatingA - actionRatingB);
const comedyDiff = Math.abs(comedyRatingA - comedyRatingB);
const horrorDiff = Math.abs(horrorRatingA - horrorRatingB);

const avgDiff = (actionDiff + comedyDiff + horrorDiff) / 3;
const similarity = 1 - avgDiff / 10;

console.log("User A ratings: Action=" + actionRatingA + ", Comedy=" + comedyRatingA + ", Horror=" + horrorRatingA);
console.log("User B ratings: Action=" + actionRatingB + ", Comedy=" + comedyRatingB + ", Horror=" + horrorRatingB);
console.log(`Similarity: ${(similarity * 100).toFixed(1)}%`);
console.log("You two have similar taste! 🎬");
