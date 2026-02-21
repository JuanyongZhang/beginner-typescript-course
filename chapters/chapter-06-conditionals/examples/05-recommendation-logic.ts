/**
 * Chapter 6 - Example 5: Recommendation Logic
 *
 * Netflix, Spotify, TikTok - they all recommend based on
 * your preferences! Here's simplified recommendation logic.
 */

const userAge: number = 12;
const likesAction: boolean = true;
const likesComedy: boolean = true;
const watchedRecently: string[] = ['Marvel movie', 'Cartoon'];

// Build recommendation based on preferences
let recommendation: string;

if (userAge < 13) {
  recommendation = 'Family-friendly content';
  if (likesAction) {
    recommendation += ' - Try: Superhero Adventures!';
  } else if (likesComedy) {
    recommendation += ' - Try: Funny Animals!';
  }
} else if (likesAction && likesComedy) {
  recommendation = 'Action-Comedy: Buddy cop movies!';
} else if (likesAction) {
  recommendation = 'Action: New thriller just for you!';
} else if (likesComedy) {
  recommendation = 'Comedy: Top picks this week!';
} else {
  recommendation = 'Trending now - see what others love!';
}

console.log(`For you: ${recommendation}`);

// Switch-style logic for "recently watched" follow-up
const lastWatched: string = watchedRecently[watchedRecently.length - 1];
if (lastWatched.includes('Marvel')) {
  console.log('Since you liked Marvel: More superhero content queued!');
}
