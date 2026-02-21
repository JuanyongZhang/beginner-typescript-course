# Activity 1: Movie Match Score

## Goal
Calculate a similarity score between two users' movie ratings (like Netflix does!).

## Instructions
Create `movie_match.ts`:

1. Create rating variables for User A and User B (1-10 scale):
   - `actionRatingA` and `actionRatingB`
   - `comedyRatingA` and `comedyRatingB`
   - `horrorRatingA` and `horrorRatingB`

2. Calculate the difference in each genre:
   `const actionDiff = Math.abs(actionRatingA - actionRatingB)`

3. Calculate average difference

4. Convert to similarity: `1 - (avgDiff / 10)`

5. Print the result as a percentage using `.toFixed(1)`

## Example Values
User A: action=8, comedy=6, horror=3
User B: action=7, comedy=8, horror=4

## Expected Output
```
User A ratings: Action=8, Comedy=6, Horror=3
User B ratings: Action=7, Comedy=8, Horror=4
Similarity: 86.7%
You two have similar taste! 🎬
```

## Bonus
Add a 4th genre and recalculate!
