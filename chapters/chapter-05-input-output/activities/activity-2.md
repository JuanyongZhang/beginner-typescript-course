# Activity 2: Interactive Quiz Maker 📝

## Your Mission

Build a simple 3-question quiz that asks the user questions and tells them their score at the end!

## What You'll Practice

- Multiple input prompts in sequence
- Checking answers (we'll use simple string comparison)
- Calculating and displaying a score
- Template literals for feedback

## Steps

### Step 1: Set Up Your Quiz

Create a variable to track the score: `let score: number = 0;`

### Step 2: Ask Question 1

Ask: "What is 2 + 2?"
- If the answer is "4", add 1 to the score and say "Correct! ✓"
- Otherwise, say "Incorrect. The answer is 4."

### Step 3: Ask Question 2

Ask: "What is the capital of France?"
- If the answer is "Paris" (case-insensitive - use `.toLowerCase()`), add 1 and congratulate
- Otherwise, give the correct answer

### Step 4: Ask Question 3

Ask any question you want! Pick something fun - your favorite animal, a movie trivia, etc.

### Step 5: Show Results

At the end, use a template literal:
```
Quiz complete! You got [score] out of 3 correct!
That's [percentage]% - [encouraging message based on score]
```

### Step 6: Add Encouraging Messages

Give different feedback based on score:
- 3/3: "Perfect! You're a genius! 🌟"
- 2/3: "Great job! Almost perfect! 👏"
- 1/3: "Good try! Keep practicing! 💪"
- 0/3: "Don't give up! You'll get it next time! 🎯"

## Challenge Extensions

- Add 2 more questions
- Make it a topic quiz (all about animals, space, games, etc.)
- Add a timer (optional - advanced!)
- Shuffle the questions each run (pick random order)

## Hints

- Use nested `rl.question()` - each question waits for the previous one
- For "2 + 2", the user might type "4" or " 4 " - consider using `.trim()`
- Calculate percentage: `(score / 3) * 100`

## Success Checklist

- [ ] 3 questions asked in order
- [ ] Score increases for correct answers
- [ ] Final score displayed
- [ ] Encouraging message based on performance
- [ ] Program handles wrong answers gracefully
