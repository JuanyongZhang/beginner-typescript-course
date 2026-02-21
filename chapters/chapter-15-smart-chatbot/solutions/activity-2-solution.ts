/**
 * Chapter 15 - Activity 2 Solution: Add Memory to Chatbot
 */

interface ChatbotMemory {
  userName: string | null;
  lastIntent: string | null;
  messageCount: number;
}

const memory: ChatbotMemory = { userName: null, lastIntent: null, messageCount: 0 };

function extractName(text: string): string | null {
  const m = text.match(/(?:my name is|i'm|i am|call me)\s+(\w+)/i);
  return m ? m[1] : null;
}

function updateMemory(text: string, intent: string): void {
  memory.messageCount++;
  const name = extractName(text);
  if (name) memory.userName = name;
  memory.lastIntent = intent;
}

function getGreeting(): string {
  if (memory.userName && memory.messageCount > 1) {
    return `Hi again, ${memory.userName}!`;
  }
  return "Hello! What's your name?";
}

function getGoodbye(): string {
  if (memory.userName) return `Goodbye, ${memory.userName}! Come back soon! 👋`;
  return "Goodbye! 👋";
}

// Demo
updateMemory("Hello", "greeting");
console.log("After Hello:", memory);

updateMemory("My name is Alex", "greeting");
console.log("After name:", memory);
console.log("Greeting:", getGreeting());
console.log("Goodbye:", getGoodbye());
