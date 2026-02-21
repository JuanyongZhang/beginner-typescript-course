# Chapter 10: Functions - Building AI Components

## 🤖 Did You Know?

Every time ChatGPT predicts the next word, it's calling a **function**! AI systems are built from thousands of small functions: `predict()`, `classify()`, `calculateScore()`. Learn to build your own!

---

## 🎯 Learning Objectives

By the end of this chapter, you will:

1. Write **function declarations** with typed parameters and return types
2. Use **arrow functions** for concise code
3. Apply **default parameters** and **rest parameters**
4. Understand **function overloading** basics
5. Build **modular AI components** like prediction and classification functions

---

## 📖 What Are Functions?

### Functions = Reusable Blocks

A function is like a **recipe** or **machine**: you give it inputs, it does something, and (optionally) gives you an output.

```
┌─────────────────────────────────────┐
│  Function: calculateScore           │
│  Input: rating (5), similarity (0.8) │
│  Output: 4.0                        │
└─────────────────────────────────────┘
```

### Why Functions Matter for AI

- **predict(item)**: Given data, return a prediction
- **classify(text)**: Given text, return a category
- **calculateScore(user, item)**: Given user and item, return match score

---

## 🔑 Key Concepts

### 1. Function Declarations

```typescript
function greet(name: string): string {
  return `Hello, ${name}!`;
}
console.log(greet("Alex")); // "Hello, Alex!"
```

### 2. Arrow Functions

```typescript
const double = (x: number): number => x * 2;
const add = (a: number, b: number): number => a + b;
```

### 3. Parameters with Types

```typescript
function predict(rating: number, trend: string): number {
  if (trend === "up") return rating + 1;
  return rating;
}
```

### 4. Default Parameters

```typescript
function greet(name: string, greeting: string = "Hello"): string {
  return `${greeting}, ${name}!`;
}
greet("Sam");        // "Hello, Sam!"
greet("Alex", "Hi"); // "Hi, Alex!"
```

### 5. Rest Parameters

```typescript
function sum(...numbers: number[]): number {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
}
sum(1, 2, 3, 4); // 10
```

### 6. Return Type Annotations

Always specify what your function returns (when not obvious):

```typescript
function getCategory(score: number): string {
  if (score >= 80) return "high";
  if (score >= 50) return "medium";
  return "low";
}
```

---

## 🤖 AI Connection: Modular AI Components

| AI Component | Function Idea | Parameters | Returns |
|--------------|---------------|-------------|---------|
| **Predictor** | predict | features, weights | prediction score |
| **Classifier** | classify | text, categories | category name |
| **Scorer** | calculateScore | userPrefs, item | 0-100 score |
| **Formatter** | formatResponse | rawText | user-friendly text |

---

## 📚 Examples Overview

- **01-function-basics.ts**: Basic function declarations and calls
- **02-arrow-functions.ts**: Arrow function syntax
- **03-predict-function.ts**: Build a prediction function
- **04-calculate-score.ts**: Scoring function with parameters
- **05-classify-function.ts**: Classification function

---

## ⚠️ Common Mistakes

1. **Forgetting return** - functions that should return a value need `return`
2. **Wrong parameter order** - match the order when calling
3. **Missing types** - always add types for parameters and return
4. **Arrow function body** - use `{}` and `return` if multiple lines

---

## ✅ Self-Assessment Checklist

Before moving on, can you:

- [ ] Write a function with typed parameters and return type?
- [ ] Use arrow functions?
- [ ] Use default and rest parameters?
- [ ] Build a simple prediction or classification function?
- [ ] Explain how AI uses functions as components?

---

## 🚀 What's Next?

In **Chapter 11**, you'll learn **advanced data structures** - 2D arrays, matrices, and nested data! AI uses these for images, game boards, and datasets.
