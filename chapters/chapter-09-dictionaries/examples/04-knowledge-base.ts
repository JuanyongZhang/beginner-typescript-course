/**
 * Chapter 9 - Example 4: Simple Knowledge Base
 *
 * Build a mini "AI" that stores facts and can look them up!
 * This is like a tiny knowledge graph.
 */

const knowledgeBase = new Map<string, string>();

// Add facts (entity -> information)
knowledgeBase.set("TypeScript", "A programming language that adds types to JavaScript.");
knowledgeBase.set("AI", "Artificial Intelligence - machines that can learn and make decisions.");
knowledgeBase.set("ChatGPT", "An AI chatbot that can answer questions and have conversations.");
knowledgeBase.set("Netflix", "A streaming service that uses AI to recommend shows.");
knowledgeBase.set("Siri", "Apple's voice assistant powered by AI.");

console.log("--- Simple Knowledge Base ---\n");

// Look up a fact
const query: string = "AI";
const answer = knowledgeBase.get(query);

if (answer) {
  console.log(`Q: What is ${query}?`);
  console.log(`A: ${answer}\n`);
} else {
  console.log(`Sorry, I don't know about "${query}".\n`);
}

// List all topics we know
console.log("Topics I know about:");
const topics = Array.from(knowledgeBase.keys());
for (const topic of topics) {
  console.log(`  - ${topic}`);
}

console.log(`\nTotal facts stored: ${knowledgeBase.size}`);

/*
 * EXPECTED OUTPUT:
 * --- Simple Knowledge Base ---
 *
 * Q: What is AI?
 * A: Artificial Intelligence - machines that can learn and make decisions.
 *
 * Topics I know about:
 *   - TypeScript
 *   - AI
 *   - ChatGPT
 *   - Netflix
 *   - Siri
 *
 * Total facts stored: 5
 *
 * AI CONNECTION:
 * Real knowledge graphs (like Wikipedia's) store billions of facts.
 * Each entity links to related entities. Search engines use these!
 */
