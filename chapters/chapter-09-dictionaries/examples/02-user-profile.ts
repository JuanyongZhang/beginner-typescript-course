/**
 * Chapter 9 - Example 2: User Profile Object
 *
 * A chatbot or app remembers users with objects!
 * Type safety ensures we don't make mistakes.
 */

interface UserProfile {
  username: string;
  age: number;
  favoriteGenres: string[];
  totalWatchTime?: number; // Optional - user might not have watched yet
}

// Create a user profile like Netflix or Spotify might store
const userAlex: UserProfile = {
  username: "alex_gamer",
  age: 12,
  favoriteGenres: ["sci-fi", "adventure", "comedy"],
  totalWatchTime: 45, // hours
};

const userSam: UserProfile = {
  username: "sam_coder",
  age: 11,
  favoriteGenres: ["documentary", "action"],
  // No totalWatchTime - that's OK, it's optional!
};

console.log("--- User Profiles (AI-Style) ---\n");
console.log(`User: ${userAlex.username}`);
console.log(`Likes: ${userAlex.favoriteGenres.join(", ")}`);
console.log(`Watch time: ${userAlex.totalWatchTime ?? "unknown"} hours`);

console.log(`\nUser: ${userSam.username}`);
console.log(`Likes: ${userSam.favoriteGenres.join(", ")}`);
console.log(`Watch time: ${userSam.totalWatchTime ?? "unknown"} hours`);

// Safe access to optional property
if (userSam.totalWatchTime !== undefined) {
  console.log(`\nSam has watched ${userSam.totalWatchTime} hours!`);
} else {
  console.log(`\nSam hasn't started watching yet.`);
}

/*
 * EXPECTED OUTPUT:
 * --- User Profiles (AI-Style) ---
 *
 * User: alex_gamer
 * Likes: sci-fi, adventure, comedy
 * Watch time: 45 hours
 *
 * User: sam_coder
 * Likes: documentary, action
 * Watch time: unknown hours
 *
 * Sam hasn't started watching yet.
 *
 * AI CONNECTION:
 * Recommendation systems store profiles like this.
 * "Users who liked X also liked Y" uses these profiles!
 */
