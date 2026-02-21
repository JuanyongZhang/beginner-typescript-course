# Activity 3: AI Prediction Module 🤖

## 🎯 Goal

Build a mini "AI" module with two functions: one that predicts a category, and one that calculates a confidence score. Practice combining functions!

## 📋 Requirements

1. **classifyEmoji(text: string): string**
   - If text includes "happy", "love", or "cool" → return "😊"
   - If text includes "sad", "angry", or "bad" → return "😢"
   - Otherwise → return "😐"

2. **confidenceScore(matches: number, totalKeywords: number): number**
   - Return a score 0-100 based on matches/totalKeywords
   - Formula: `(matches / totalKeywords) * 100`, rounded
   - If totalKeywords is 0, return 0

3. **predictWithConfidence(text: string): void** (or return an object)
   - Call classifyEmoji to get the emoji
   - Count how many keywords matched (you can hardcode 3 positive, 3 negative)
   - Call confidenceScore with matches and 6 (total keywords to check)
   - Print: "Prediction: [emoji] | Confidence: [score]%"

4. Test with: "I feel so happy today!", "This is bad and angry", "The weather is nice".

## 💡 Hints

- Use `.includes()` to check for keywords
- confidenceScore: `Math.round((matches / totalKeywords) * 100)`
- In predictWithConfidence, loop through keywords and count matches

## ✅ Success Criteria

- [ ] classifyEmoji returns correct emoji for each case
- [ ] confidenceScore works (e.g., 2/6 ≈ 33%)
- [ ] predictWithConfidence prints formatted output
- [ ] Code runs without errors

## 🤖 AI Connection

Real AI returns both a prediction and a confidence score. "I'm 95% sure this is a cat." Your module does the same idea in a simple way!
