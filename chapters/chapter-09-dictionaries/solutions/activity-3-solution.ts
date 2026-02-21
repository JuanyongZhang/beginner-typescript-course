/**
 * Chapter 9 - Activity 3 Solution: AI Knowledge Base
 */

const knowledgeBase = new Map<string, string>();
knowledgeBase.set("robot", "A machine that can do tasks automatically");
knowledgeBase.set("algorithm", "Step-by-step instructions for solving a problem");
knowledgeBase.set("neural network", "AI that learns from examples, like the brain");
knowledgeBase.set("AI", "Artificial Intelligence - machines that can learn");
knowledgeBase.set("machine learning", "When computers learn patterns from data");

function lookup(topic: string): void {
  const fact = knowledgeBase.get(topic);
  if (fact) {
    console.log(`Q: What is ${topic}?`);
    console.log(`A: ${fact}\n`);
  } else {
    console.log(`I don't know about "${topic}".\n`);
  }
}

console.log("--- AI Knowledge Base ---\n");
lookup("robot");
lookup("spaceship");

console.log("Topics I know:");
const topics = Array.from(knowledgeBase.keys());
for (const t of topics) {
  console.log(`  - ${t}`);
}
