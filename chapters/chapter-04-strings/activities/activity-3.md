# Activity 3: Text Analyzer

## Goal
Create a simple text analyzer that reports string statistics (like NLP tools!).

## Instructions
Create `text_analyzer.ts`:

1. Analyze a string (e.g., "AI will change the world in amazing ways")

2. Report:
   - Total character count (`.length`)
   - Word count (split by space)
   - Uppercase version
   - Lowercase version
   - First 10 characters (`.slice(0, 10)`)
   - Last 5 characters (`.slice(-5)`)

3. Use template literals for all output

## Expected Output
```
Text: AI will change the world in amazing ways
Characters: 38
Words: 8
Uppercase: AI WILL CHANGE THE WORLD...
First 10: AI will ch
Last 5: ways
```
