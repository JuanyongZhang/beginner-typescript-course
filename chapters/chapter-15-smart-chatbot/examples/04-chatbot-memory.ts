/**
 * Chapter 15 - Example 4: Chatbot Memory
 *
 * Remember user name and context across messages.
 * Context makes chatbots feel smarter!
 */

interface ChatbotMemory {
  userName: string | null;
  lastIntent: string | null;
  messageCount: number;
  topics: string[];
}

const memory: ChatbotMemory = {
  userName: null,
  lastIntent: null,
  messageCount: 0,
  topics: [],
};

function extractName(text: string): string | null {
  const lower: string = text.toLowerCase();
  const patterns = [
    /(?:my name is|i'm|i am|call me)\s+(\w+)/i,
    /^(\w+)$/, // Just a name (short message)
  ];
  for (const p of patterns) {
    const m = text.match(p);
    if (m && m[1].length > 1 && m[1].length < 20) return m[1];
  }
  return null;
}

function updateMemory(text: string, intent: string): void {
  memory.messageCount++;

  const name = extractName(text);
  if (name) memory.userName = name;

  memory.lastIntent = intent;
}

function getPersonalizedGreeting(): string {
  if (memory.userName) {
    return `Welcome back, ${memory.userName}! 👋`;
  }
  return "Hello! What's your name?";
}

function getContextAwareReply(intent: string, baseReply: string): string {
  if (memory.userName && !baseReply.includes(memory.userName)) {
    // Optionally add name to replies
    if (intent === "greeting" && memory.messageCount > 1) {
      return `Hi again, ${memory.userName}! ${baseReply}`;
    }
  }
  return baseReply;
}

// Demo
console.log("--- Chatbot Memory ---\n");

updateMemory("Hello", "greeting");
console.log("After 'Hello':", memory);

updateMemory("My name is Alex", "ask_name");
console.log("After 'My name is Alex':", memory);

console.log("\nPersonalized greeting:", getPersonalizedGreeting());
console.log("Context-aware:", getContextAwareReply("greeting", "How can I help?"));

/*
 * AI CONNECTION:
 * ChatGPT remembers the whole conversation (context window).
 * We store key facts (name, last topic). Same principle!
 */
