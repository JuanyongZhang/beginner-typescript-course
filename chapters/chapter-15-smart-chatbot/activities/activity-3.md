# Activity 3: Personality Module 🎭

## Your Mission

Add a **Personality Module** to your chatbot so it can switch between different tones:
- **Formal** — "Good day. How may I assist you?"
- **Friendly** — "Hey! What's up? How can I help?"
- **Silly** — "Yo! 🤪 Ready for some fun?!"

## What You'll Practice

- Organizing response sets by personality
- Parameterizing response generation
- Making the chatbot configurable
- Keeping code maintainable

## Steps

### Step 1: Define Personalities

```typescript
type Personality = "formal" | "friendly" | "silly";

const responsesByPersonality: Record<Personality, Record<string, string[]>> = {
  formal: {
    greeting: ["Good day. How may I assist you?", "Greetings. What do you need?"],
    goodbye: ["Farewell. Have a pleasant day.", "Goodbye. Take care."],
    // ...
  },
  friendly: {
    greeting: ["Hey! What's up? 👋", "Hi! How can I help?"],
    goodbye: ["Bye! Talk soon! 👋", "See you later!"],
    // ...
  },
  silly: {
    greeting: ["Yo! 🤪 Ready for fun?!", "Helloooo! *waves*"],
    goodbye: ["Peace out! ✌️", "Later, alligator! 🐊"],
    // ...
  },
};
```

### Step 2: Add Personality Parameter

```typescript
let currentPersonality: Personality = "friendly";

function getResponse(intent: string, personality: Personality): string {
  const options = responsesByPersonality[personality][intent]
    ?? responsesByPersonality[personality]["unknown"];
  return options[Math.floor(Math.random() * options.length)];
}
```

### Step 3: Allow Switching

When user says "Be formal" or "Act silly", update `currentPersonality`:

```typescript
if (lower.includes("be formal") || lower.includes("formal mode")) {
  currentPersonality = "formal";
  return "I'll be more formal from now on.";
}
```

### Step 4: Test All Three

Run your chatbot and switch between personalities. Confirm the tone changes!

## Challenge Extensions

- Add **supportive** personality (empathy, encouragement)
- Add **robot** personality (short, mechanical replies)
- Let user set personality at start: "Choose: 1=Formal, 2=Friendly, 3=Silly"
- Save preferred personality in memory

## Hints

- Keep same intents across personalities — only the wording changes
- Use a default for missing intent in a personality
- One "switch" intent can handle "be formal", "act silly", etc.

## Success Checklist

- [ ] At least 3 personalities with different wording
- [ ] Can switch personality via user command
- [ ] All intents have responses for each personality
- [ ] Tone difference is noticeable
