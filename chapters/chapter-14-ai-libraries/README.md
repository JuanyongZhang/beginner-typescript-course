# Chapter 14: Introduction to AI Libraries - Using Pre-Built Tools

## 🎯 Learning Objectives

By the end of this chapter, you will be able to:

1. **Use npm** to install and manage packages
2. **Import modules** in TypeScript with `import`
3. **Use built-in objects**: `Math`, `Date`, `JSON`
4. **Work with JSON** — the data format of the web and AI APIs
5. **Understand** how AI apps use libraries instead of writing everything from scratch

**Time Estimate**: 50-60 minutes

---

## 💡 Did You Know?

📦 **npm has over 2 million packages** — Someone probably already solved the problem you're working on!

🤖 **Most AI apps use libraries** — TensorFlow, LangChain, and others let developers build AI without writing math from scratch!

🕐 **The `Date` object** powers timestamps — Every tweet, message, and log entry uses dates. AI uses them for "time series" analysis!

---

## 📖 Introduction: Why Use Libraries?

### Don't Reinvent the Wheel

Imagine building a car from scratch. You'd need to invent the wheel, the engine, the steering... That would take years! Instead, we use parts made by others.

**Libraries** = Pre-written code you can reuse. They're like Lego blocks for programming!

### What AI Libraries Do

- **Math libraries**: Random numbers, statistics, matrices
- **Data libraries**: Read CSV, parse JSON, handle databases
- **AI libraries**: Pre-trained models, embeddings, chat APIs

We'll start with TypeScript's built-in tools, then explore npm.

---

## 📦 npm: The Package Manager

### What is npm?

**npm** (Node Package Manager) comes with Node.js. It lets you:
- Install packages: `npm install package-name`
- Use them in your code: `import x from 'package-name'`

### Your First Package

```bash
mkdir my-project
cd my-project
npm init -y          # Creates package.json
npm install lodash   # Install a popular utility library
```

### package.json

```json
{
  "name": "my-project",
  "version": "1.0.0",
  "dependencies": {
    "lodash": "^4.17.21"
  }
}
```

---

## 🔢 The Math Object

### Built-in Math (No Install Needed!)

```typescript
console.log(Math.PI);           // 3.14159...
console.log(Math.sqrt(16));     // 4
console.log(Math.pow(2, 10));   // 1024
console.log(Math.abs(-5));      // 5
console.log(Math.round(3.7));   // 4
console.log(Math.floor(3.7));   // 3
console.log(Math.ceil(3.2));    // 4
console.log(Math.min(3, 1, 4)); // 1
console.log(Math.max(3, 1, 4)); // 4
```

### Random Numbers (Super Useful for AI Simulations!)

```typescript
// Random number between 0 and 1
console.log(Math.random());

// Random integer 1-6 (dice)
const dice: number = Math.floor(Math.random() * 6) + 1;

// Random in range [min, max] inclusive
function randomInRange(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
```

**AI Connection**: Random numbers simulate uncertainty. Monte Carlo methods use randomness to estimate probabilities!

---

## 📅 The Date Object

### Creating and Using Dates

```typescript
const now: Date = new Date();
console.log(now);                    // Full date string
console.log(now.getFullYear());      // 2025
console.log(now.getMonth());         // 0-11 (January = 0)
console.log(now.getDate());          // Day of month
console.log(now.getHours());         // 0-23
console.log(now.getTime());          // Milliseconds since 1970 (timestamp)
```

### Date Arithmetic

```typescript
const today: Date = new Date();
const tomorrow: Date = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);

const diffMs: number = tomorrow.getTime() - today.getTime();
const diffDays: number = diffMs / (1000 * 60 * 60 * 24);
console.log(`Days until tomorrow: ${diffDays}`);
```

**AI Connection**: Time series data (stock prices, weather) use timestamps. AI predicts future values from past timestamps!

---

## 📄 Working with JSON

### What is JSON?

**JSON** (JavaScript Object Notation) is the language of the web:
- APIs return JSON (including AI APIs like ChatGPT!)
- Config files use JSON
- Data is stored in JSON format

```json
{
  "name": "Alex",
  "age": 12,
  "hobbies": ["coding", "games"]
}
```

### Parse and Stringify

```typescript
const jsonString: string = '{"name":"Alex","age":12}';
const obj = JSON.parse(jsonString);
console.log(obj.name);  // "Alex"
console.log(obj.age);   // 12

const backToJson: string = JSON.stringify(obj);
console.log(backToJson);  // '{"name":"Alex","age":12}'
```

### Handling API-Like Data

```typescript
const apiResponse: string = `
{
  "results": [
    {"title": "Movie A", "score": 9.2},
    {"title": "Movie B", "score": 8.5}
  ]
}
`;
const data = JSON.parse(apiResponse);
for (const item of data.results) {
  console.log(`${item.title}: ${item.score}`);
}
```

---

## 📝 Code Examples in This Chapter

- `01-math-module.ts` — Math object methods
- `02-date-module.ts` — Date manipulation
- `03-random-simulation.ts` — Random number simulations
- `04-json-data.ts` — Working with JSON
- `05-library-showcase.ts` — Utility showcase

---

## 🎯 Hands-On Activities

### Activity 1: Random Data Generator
Generate random datasets for testing your AI ideas.

### Activity 2: Date Calculator
Calculate age, days until event, and time spans.

### Activity 3: Data Processing Pipeline
Read JSON, transform it, and output formatted results.

---

## 📚 Chapter Summary

### Key Takeaways

✅ **npm** installs packages; `import` uses them
✅ **Math** provides random, sqrt, round, min, max
✅ **Date** handles timestamps and time arithmetic
✅ **JSON.parse()** turns JSON string → object; **JSON.stringify()** turns object → string
✅ **Libraries** = reuse code others wrote — AI apps depend on them!

### New Vocabulary

| Term | Meaning |
|------|---------|
| **npm** | Node Package Manager — installs JavaScript packages |
| **import** | Brings code from another file or package |
| **JSON** | Text format for data (used by APIs) |
| **Timestamp** | Number of milliseconds since Jan 1, 1970 |

---

## 🚀 What's Next?

In **Chapter 15: Mini-Project - Build a Smart Chatbot**, you'll integrate everything:
- Intent detection, context, response generation
- A full working chatbot!

Ready? → [Chapter 15: Mini-Project - Smart Chatbot](../chapter-15-smart-chatbot/README.md)
