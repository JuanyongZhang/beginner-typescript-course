# Activity 2: Smart Grade Calculator 📊

## Your Mission

Build a grade calculator that takes a numeric score (0-100) and outputs the letter grade PLUS a personalized message. Make it "smart" by giving different feedback based on the grade!

## What You'll Practice

- Multiple conditions with else if
- Comparison operators (>=, <, etc.)
- Combining conditions
- User input and conditional output

## Steps

### Step 1: Get the Score

Ask the user: "Enter your score (0-100):" and convert to a number with `Number()`.

### Step 2: Validate Input

Check if the score is valid (0-100). If not, say "Invalid score. Please enter 0-100." and optionally ask again.

### Step 3: Assign Letter Grade

- 90-100: A
- 80-89: B
- 70-79: C
- 60-69: D
- 0-59: F

### Step 4: Add Smart Feedback

For each grade range, give different encouragement:
- A: "Outstanding! You're a star! 🌟"
- B: "Great job! Keep it up! 👏"
- C: "Good work! Room to grow! 📈"
- D: "You passed! Let's aim higher next time! 💪"
- F: "Don't give up! Practice makes perfect! 🎯"

### Step 5: Special Cases

- Perfect 100: "PERFECT SCORE! Incredible! 🏆"
- Just barely passed (60-65): "Whew! You made it! Now let's do better next time."
- Just missed next grade (79, 89): "So close! You almost got a [next letter]!"

## Challenge Extensions

- Add + and - (A+, A-, B+ etc.) for more precision
- Calculate average if they enter multiple scores
- Compare to "last time" (store previous score in variable)
- Add a "study tips" suggestion based on the subject (make it up!)

## Hints

- `else if (score >= 80 && score < 90)` for B
- Check highest ranges first: if (score >= 90) before if (score >= 80)
- Use `Number(input)` and check for `isNaN(score)` to handle invalid input

## Success Checklist

- [ ] Converts input to number correctly
- [ ] Handles invalid input (negative, over 100, non-numbers)
- [ ] Correct letter grade for each range
- [ ] Different encouraging message per grade
- [ ] At least one special case (100, or "just missed")
