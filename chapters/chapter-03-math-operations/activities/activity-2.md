# Activity 2: AI Score Calculator

## Goal
Build a calculator that computes an AI confidence score from multiple factors.

## Instructions
Create `ai_score_calculator.ts`:

1. Define 3 factors (0.0 to 1.0):
   - `keywordMatch` (e.g., 0.85)
   - `contextMatch` (e.g., 0.72)
   - `relevanceMatch` (e.g., 0.90)

2. Use weighted average: keyword 50%, context 30%, relevance 20%

3. Convert to percentage and display with 1 decimal place

4. Use modulo to check: if the score is even or odd (as integer)
   - Hint: `Math.round(score * 100) % 2`

## Expected Output
```
AI Confidence Factors:
Keyword: 85%
Context: 72%
Relevance: 90%
-------------------
Weighted Score: 83.4%
Score is even: false
```
