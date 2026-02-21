# Activity 3: AI Knowledge Base 🤖

## 🎯 Goal

Build a simple "AI" knowledge base that stores facts and can answer questions! Use a **Map** to store topic → fact. Add at least 5 facts, then look up 2 of them.

## 📋 Requirements

1. Create a `Map<string, string>` named `knowledgeBase`.

2. Add at least 5 facts. Examples:
   - "robot" → "A machine that can do tasks automatically"
   - "algorithm" → "Step-by-step instructions for solving a problem"
   - "neural network" → "AI that learns from examples, like the brain"
   - (Add 2 more of your choice!)

3. Create a function or reuse code to look up a topic:
   - If found: print "Q: What is [topic]?" and "A: [fact]"
   - If not found: print "I don't know about [topic]."

4. Test lookups for 2 topics (one that exists, one that doesn't).

5. Use `Object.keys()` style: actually use `Array.from(knowledgeBase.keys())` to list all topics the AI "knows."

## 💡 Hints

- `knowledgeBase.set(key, value)` to add
- `knowledgeBase.get(key)` returns the value or undefined
- `Array.from(map.keys())` gives you all keys

## ✅ Success Criteria

- [ ] At least 5 facts in the Map
- [ ] Lookup works for existing topics
- [ ] Graceful message for unknown topics
- [ ] Can list all known topics

## 🤖 AI Connection

Real AI systems like ChatGPT use huge knowledge bases. Yours is tiny, but the idea is the same: store facts, retrieve on demand. Knowledge graphs connect millions of entities!
