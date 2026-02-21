# Chapter 15: Mini-Project - Build a Smart Chatbot 🤖

## 🎯 Learning Objectives

By the end of this chapter, you will be able to:

1. **Structure a chatbot** with clear input → process → output flow
2. **Detect user intent** from text using pattern matching
3. **Generate appropriate responses** based on intent and context
4. **Add memory** so the chatbot remembers the conversation
5. **Personalize** responses (e.g., use the user's name)

**Time Estimate**: 75-90 minutes

---

## 💡 Did You Know?

💬 **ChatGPT handles billions of messages** — But every chatbot starts with the same basics: read input, understand intent, generate response!

🧠 **Intent detection** is how Siri and Alexa know you want the weather vs. playing music — They classify your request into an "intent" and route to the right handler.

📝 **Context matters** — "What's the weather?" after "In Boston" means "Boston weather." Memory makes chatbots smarter!

---

## 📖 Introduction: What Makes a Chatbot "Smart"?

### The Chatbot Pipeline

```
User Input  →  Intent Detection  →  Response Generation  →  Reply
     │                 │                      │
     │                 │                      │
  "Hello!"         greeting              "Hi! How can I help?"
  "What time?"    question_time         "It's 3:45 PM."
  "Tell me a joke" request_joke         "Why did the..."
```

### Key Components

1. **Intent Detector** — What does the user want? (greeting, question, request, goodbye)
2. **Response Generator** — Pick the right reply for that intent
3. **Memory/Context** — Remember name, previous messages, preferences
4. **Personality** — Tone, emojis, variation

---

## 🏗️ Chatbot Architecture

### Basic Structure

```typescript
// 1. Get user input
// 2. Detect intent
// 3. Generate response
// 4. Optionally update memory
// 5. Send reply
// 6. Loop or exit
```

### Intent Detection (Rule-Based)

```typescript
function detectIntent(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes("hello") || lower.includes("hi")) return "greeting";
  if (lower.includes("bye") || lower.includes("goodbye")) return "goodbye";
  if (lower.includes("time") || lower.includes("what time")) return "time";
  if (lower.includes("joke") || lower.includes("funny")) return "joke";
  if (lower.includes("name")) return "ask_name";
  if (lower.includes("?")) return "question";
  return "unknown";
}
```

---

## 💬 Response Generation

### Intent → Response Mapping

```typescript
const responses: Record<string, string[]> = {
  greeting: ["Hi there! 👋", "Hello! How can I help?", "Hey! What's up?"],
  goodbye: ["Bye! Talk soon! 👋", "Goodbye! Have a great day!"],
  time: ["I don't have a clock, but you can check your phone! 📱"],
  joke: ["Why did the scarecrow win an award? He was outstanding in his field! 🌾"],
  unknown: ["I'm not sure what you mean. Try asking something else!"],
};

function getResponse(intent: string): string {
  const options = responses[intent];
  if (!options) return "Hmm, I don't have a response for that.";
  return options[Math.floor(Math.random() * options.length)];
}
```

---

## 🧠 Adding Memory

### Store Context

```typescript
const memory: {
  userName?: string;
  lastIntent?: string;
  messageCount: number;
} = { messageCount: 0 };

// When user says "My name is Alex"
if (text.includes("name is") || text.includes("i'm ") || text.includes("i am ")) {
  const match = text.match(/name is (\w+)|i'm (\w+)|i am (\w+)/i);
  if (match) memory.userName = match[1] || match[2] || match[3];
}

// Use in response
if (memory.userName) {
  return `Great to see you again, ${memory.userName}!`;
}
```

---

## 📝 Code Examples in This Chapter

- `01-chatbot-skeleton.ts` — Basic chatbot structure
- `02-intent-detector.ts` — Detect user intent from text
- `03-response-generator.ts` — Generate appropriate responses
- `04-chatbot-memory.ts` — Remember conversation context
- `05-chatbot-complete.ts` — Full working chatbot

---

## 🎯 Hands-On Activities

### Activity 1: Build Intent Detector
Create a robust intent detector with 5+ intents.

### Activity 2: Add Memory to Chatbot
Make your chatbot remember the user's name and last topic.

### Activity 3: Personality Module
Add a configurable personality (formal, friendly, silly).

---

## 📚 Chapter Summary

### Key Takeaways

✅ **Chatbot flow**: Input → Intent → Response → (optional) Update memory
✅ **Intent detection**: Rule-based (keywords) or pattern-based
✅ **Response mapping**: Map each intent to one or more replies
✅ **Memory**: Store name, preferences, last intent for context
✅ **Personality**: Vary tone and wording for a more human feel

### New Vocabulary

| Term | Meaning |
|------|---------|
| **Intent** | What the user wants (greeting, question, request) |
| **Context** | Information from earlier in the conversation |
| **Response generation** | Choosing or creating the reply |

---

## 🚀 What's Next?

In **Chapter 16: Final Project**, you'll create your own AI app!
- Choose from 5 project options
- Plan, build, and present your project

Ready? → [Chapter 16: Final Project](../chapter-16-final-project/README.md)
