# Activity 1: Build a Mood Detector 😊😐😢

## Your Mission

Create a program that reads what the user types and detects their mood! Use keywords to classify their message as happy, sad, angry, or neutral.

## What You'll Practice

- if/else if/else chains
- String methods (includes, toLowerCase)
- Logical operators (&&, ||)
- Building a simple AI classifier

## Steps

### Step 1: Get User Input

Use readline to ask: "How are you feeling today? (Tell me in a few words)"

### Step 2: Define Mood Keywords

Create arrays or check for words like:
- **Happy**: happy, great, awesome, amazing, good, love, excited, fun
- **Sad**: sad, terrible, bad, down, unhappy, awful, miss
- **Angry**: angry, mad, frustrated, hate, annoying

### Step 3: Classify the Mood

Check which keywords appear in the user's message. Use `.toLowerCase()` so "HAPPY" and "Happy" both work!

### Step 4: Respond Appropriately

Based on the detected mood:
- Happy → "That's awesome! Keep the positive vibes! 😊"
- Sad → "I'm sorry to hear that. Hope things get better! 💙"
- Angry → "Take a deep breath. You've got this! 🌟"
- Neutral/None → "Thanks for sharing. How can I help?"

### Step 5: Handle Mixed Feelings

What if they say "I'm sad but also excited"? Pick the first match, or create a "mixed" category!

## Challenge Extensions

- Add more moods: excited, calm, anxious, confused
- Give different responses based on intensity (many happy words = super happy)
- Use emoji that matches the mood
- Ask a follow-up question based on the mood

## Hints

- `message.toLowerCase().includes('happy')` returns true if "happy" is in the message
- Check more specific moods first, then fall back to neutral
- You can use || to check multiple words: `msg.includes('happy') || msg.includes('great')`

## Success Checklist

- [ ] Detects at least 3 moods (happy, sad, angry)
- [ ] Case-insensitive (works with capitals)
- [ ] Gives appropriate response for each mood
- [ ] Handles messages with no mood words (neutral)
