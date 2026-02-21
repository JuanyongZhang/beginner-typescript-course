# Activity 2: Add Memory to Chatbot 🧠

## Your Mission

Add **memory** to your chatbot so it can:
1. Remember the user's name
2. Remember the last intent/topic
3. Use that context to personalize responses

## What You'll Practice

- Storing state across turns
- Extracting info from natural language ("My name is Alex")
- Conditional responses based on memory
- Keeping memory updated

## Steps

### Step 1: Define Memory Structure

```typescript
interface ChatbotMemory {
  userName: string | null;
  lastIntent: string | null;
  messageCount: number;
}
const memory: ChatbotMemory = { userName: null, lastIntent: null, messageCount: 0 };
```

### Step 2: Extract Name

When the user says "My name is Alex" or "I'm Jordan" or "Call me Sam", extract and store the name:

```typescript
function extractName(text: string): string | null {
  const m = text.match(/(?:my name is|i'm|i am|call me)\s+(\w+)/i);
  return m ? m[1] : null;
}
```

### Step 3: Update Memory Each Turn

After processing each message:
- If name extracted → `memory.userName = name`
- `memory.lastIntent = intent`
- `memory.messageCount++`

### Step 4: Use Memory in Responses

- Greeting when `memory.userName` exists: "Hi again, Alex!"
- Goodbye: "Goodbye, Alex! Come back soon!"
- If they ask "What's my name?" and we know it: "Your name is Alex!"

## Challenge Extensions

- Remember **favorite topic** (e.g., if they keep asking about games)
- Remember **mood** (happy/sad) from sentiment and adjust tone
- Add a "forget" command that clears memory
- Save memory to a file (advanced) so it persists across runs

## Hints

- Update memory BEFORE generating the reply
- Check `memory.userName` when building greeting/goodbye
- Be careful with regex: `\w+` matches letters/numbers/underscore

## Success Checklist

- [ ] Name is extracted and stored
- [ ] Greeting uses name on second+ message
- [ ] Goodbye uses name
- [ ] lastIntent and messageCount update correctly
