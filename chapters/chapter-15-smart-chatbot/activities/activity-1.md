# Activity 1: Build Intent Detector 🎯

## Your Mission

Create a **robust Intent Detector** that recognizes at least 5 different intents from user messages. Your detector should return a clear intent string for each input.

## What You'll Practice

- Pattern matching with `includes()`, `match()`, regex
- Organizing keyword rules
- Handling edge cases (empty input, unknown intent)
- Type-safe intent types

## Steps

### Step 1: Define Your Intents

Choose at least 5 intents. Examples:
- `greeting` — hello, hi, hey
- `goodbye` — bye, see you, exit
- `question` — contains "?"
- `request_help` — help, assist, how do I
- `request_joke` — joke, funny
- `compliment` — great, awesome, love
- `complaint` — bad, hate, terrible

### Step 2: Create the Function

```typescript
type Intent = "greeting" | "goodbye" | "question" | "request_help" | "unknown";

function detectIntent(text: string): Intent {
  const lower = text.toLowerCase().trim();
  if (lower.length === 0) return "unknown";
  // Add your rules here...
  return "unknown";
}
```

### Step 3: Add Priority

Some messages match multiple rules (e.g., "Hello, can you help?"). Decide which intent wins. Common approach: check goodbye first, then greeting, then specific requests, then question, then unknown.

### Step 4: Test With 10+ Messages

```typescript
const tests = ["Hello!", "Bye", "What is TypeScript?", "Tell me a joke", ...];
for (const t of tests) {
  console.log(`"${t}" → ${detectIntent(t)}`);
}
```

## Challenge Extensions

- Add `request_weather` — weather, temperature, forecast
- Add `request_recommendation` — recommend, suggest, what should I
- Handle variations: "hi there", "hey!!", "HELLO"
- Return confidence score (e.g., 0.8 for strong match, 0.3 for weak)

## Hints

- Use `lower.includes("word")` for simple keyword check
- Use `lower.match(/pattern/)` for regex
- Order matters: check most specific intents first

## Success Checklist

- [ ] At least 5 intents recognized
- [ ] Empty/whitespace returns "unknown"
- [ ] Handles case (HELLO = hello)
- [ ] No false positives on common phrases
