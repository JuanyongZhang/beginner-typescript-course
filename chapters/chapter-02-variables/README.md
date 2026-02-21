# Chapter 2: Variables and Data Types - How AI Stores Information

## 🎯 Learning Objectives

By the end of this chapter, you will be able to:

1. **Create variables** using `let` and `const`
2. **Understand data types**: number, string, boolean
3. **Use type annotations** (TypeScript's superpower!)
4. **Convert between data types** using `Number()`, `String()`, `parseInt()`
5. **Explain how AI uses variables** to remember user information

**Time Estimate**: 45-60 minutes

---

## 💡 Did You Know?

🤖 **Siri remembers your name** using a variable. When you say "Hey Siri, call me Alex," it stores "Alex" in a variable and uses it every conversation!

📱 **Netflix tracks everything** in variables: your favorite genres, last-watched show, how long you paused at minute 42 — all stored in variables.

🎮 **Every game character** has variables: `health = 100`, `speed = 5`, `attack_damage = 25`. Change those, and the character changes!

---

## 📖 What is a Variable?

Imagine you're building a chatbot. It needs to remember things about the user. How does it do that? **Variables!**

Think of a variable as a **labeled box**:

```
  ┌─────────────────┐
  │  label: name   │
  │  value: "Alex" │
  └─────────────────┘
```

You put something in, give it a label, and retrieve it whenever you need it.

---

## 🔑 `let` vs `const` — TypeScript's Way

**`const`** = constant — value never changes (use this by default!)
**`let`** = can change — use when the value will update

```typescript
const name: string = "Alex";    // Won't change
let score: number = 100;         // Will change as player scores!
```

---

## ✏️ Creating Your First Variable

```typescript
// Format:  const/let variable_name: type = value
const name: string = "Alex";        // text
const age: number = 13;             // whole or decimal number
const height: number = 5.4;         // decimal
const isLoggedIn: boolean = true;   // true or false
```

The `=` sign doesn't mean "equals" like in math. It means **"store this value"**.

### Type Inference (Shortcut!)

TypeScript is smart — you can often skip the type:

```typescript
const name = "Alex";   // TypeScript knows it's string
const age = 13;       // TypeScript knows it's number
```

---

## 🔢 The Main Data Types

### 1. `number` — All Numbers (integers and decimals)

```typescript
const age: number = 13;
const score: number = 1500;
const rating: number = 4.7;
const matchScore: number = 0.87;

console.log(typeof age);  // "number"
```

**AI uses numbers for**: view counts, similarity scores (0.0–1.0), game levels

### 2. `string` — Text

```typescript
const username: string = "CoolCoder2025";
const favoriteSong: string = "Blinding Lights";
const chatbotReply: string = "Hello! How can I help you?";

console.log(typeof username);  // "string"
```

Always wrap strings in quotes — single `'hello'` or double `"hello"` or backticks `` `hello` `` all work!

**AI uses strings for**: user messages, song/movie names, chatbot replies

### 3. `boolean` — True or False

```typescript
const isPremium: boolean = true;
const hasWatched: boolean = false;
const isSpam: boolean = false;

console.log(typeof isPremium);  // "boolean"
```

**AI uses booleans for**: is this spam? is the user logged in?

---

## 🗂️ Data Types Quick Reference

```
┌──────────┬─────────────────┬──────────────────────────┐
│ Type     │ Looks like      │ Example                  │
├──────────┼─────────────────┼──────────────────────────┤
│ number   │ number          │ 42, -5, 3.14, 0.87       │
│ string   │ in quotes       │ "hello", '42', `hi`       │
│ boolean  │ true or false   │ true, false              │
└──────────┴─────────────────┴──────────────────────────┘
```

**Trick**: `"42"` is a string (has quotes), `42` is a number (no quotes)!

---

## 🔍 The `typeof` Operator

Not sure what type something is? Ask TypeScript!

```typescript
const x = 42;
const y = 3.14;
const z = "hello";
const a = true;

console.log(typeof x);   // "number"
console.log(typeof y);   // "number"
console.log(typeof z);   // "string"
console.log(typeof a);   // "boolean"
```

---

## 🔄 Changing Variables (with `let`)

Variables declared with `let` can change!

```typescript
let score: number = 0;
console.log(score);          // 0

score = 100;                 // Player scored!
console.log(score);          // 100

score = score + 50;          // Add 50 more
console.log(score);          // 150
```

**Note**: You cannot reassign `const` variables!

---

## 🔁 Type Conversion

Sometimes you need to switch types:

```typescript
// String to Number
const ageText: string = "13";
const ageNumber: number = Number(ageText);   // or parseInt(ageText)
console.log(ageNumber + 1);                   // 14

// Number to String
const score: number = 9500;
const message: string = "Your score: " + score;  // Auto-converts!
console.log(message);                        // Your score: 9500

// Or use String()
const message2: string = "Score: " + String(score);

// String to decimal
const priceText: string = "4.99";
const price: number = parseFloat(priceText);
console.log(price * 2);                      // 9.98
```

---

## 🎨 Template Literals — The Best Way to Build Text!

Use backticks `` ` `` and `${variable}` to embed variables:

```typescript
const name: string = "Jordan";
const score: number = 9500;
const level: number = 5;

// Template literal (clean and beautiful!):
console.log(`Hello ${name}! Score: ${score}`);
console.log(`You're on level ${level}. Score: ${score}. Keep going, ${name}!`);

// Math inside template literals:
const items: number = 3;
const price: number = 4.99;
console.log(`Total: $${(items * price).toFixed(2)}`);  // Total: $14.97
```

---

## 📛 Variable Naming Rules

```
✅ VALID                      ❌ INVALID
─────────────────────────     ───────────────────────
userName = "Alex"             user name = "Alex"   ← space!
score1 = 100                  1score = 100          ← starts with number!
totalScore = 500              total-score = 500     ← hyphen!
isLoggedIn = true             let = "hello"        ← reserved word!
```

**Best practices:**
- Descriptive: `userAge` not `x`
- camelCase: `favoriteColor` (common in TypeScript/JavaScript)
- Readable: `totalRecommendations` not `tr`

---

## 🤖 AI in Action: Netflix User Profile

```typescript
// How Netflix might store your profile
const username: string = "MovieFan99";
const totalWatched: number = 247;
const avgRating: number = 4.2;
const isSubscribed: boolean = true;

console.log(`Welcome back, ${username}!`);
console.log(`You've watched ${totalWatched} shows.`);
console.log(`Your average rating: ${avgRating} stars`);
```

---

## 📝 Chapter Summary

| Concept | TypeScript | Example |
|---------|------------|---------|
| Variable | `const` or `let` | `const score = 100` |
| number | All numbers | `age = 13`, `rating = 4.5` |
| string | Text in quotes | `name = "Alex"` |
| boolean | true or false | `isOnline = true` |
| typeof | Check type | `typeof 42` → `"number"` |
| Number() | Convert to number | `Number("42")` → `42` |
| String() | Convert to string | `String(100)` → `"100"` |
| parseInt() | String to integer | `parseInt("13")` → `13` |
| Template literal | Embed variables | `` `Hi ${name}` `` |

---

## ✅ Self-Assessment Checklist

- [ ] Create a variable with `const` and type annotation
- [ ] Create variables for number, string, boolean
- [ ] Use `typeof` to check a variable
- [ ] Change a `let` variable's value
- [ ] Convert `"25"` to number using `Number()` or `parseInt()`
- [ ] Use template literals to combine text and variables

---

*Next up → [Chapter 3: Math Operations](../chapter-03-math-operations/README.md)*
