# Chapter 9: Objects and Maps - How AI Organizes Knowledge

## 🤖 Did You Know?

When Netflix recommends a movie "because you liked Stranger Things," it's using something like a **dictionary** behind the scenes! AI stores **key-value pairs** to remember: "This user (key) → likes these shows (value)." Let's learn how!

---

## 🎯 Learning Objectives

By the end of this chapter, you will:

1. Create and use **TypeScript objects** with interfaces for type safety
2. Use **Map** for key-value storage (like Python's dict)
3. Work with **Object.keys**, **Object.values**, and **Object.entries**
4. Add **optional properties** to objects
5. Connect objects and Maps to **AI knowledge graphs**, **user profiles**, and **word embeddings**

---

## 📖 What Are Objects and Maps?

### Objects: Named Pairs of Data

Think of an object like a **profile card** or **index card**. Each piece of info has a **label** (key) and a **value**:

```
┌─────────────────────────────────┐
│  User Profile Card              │
├─────────────────────────────────┤
│  name:     "Alex"                │
│  age:      12                   │
│  grade:    "7th"                │
│  likesAI:  true                 │
└─────────────────────────────────┘
```

### Maps: Key → Value Lookups

A Map is like a **real dictionary**: you look up a **word (key)** and get its **definition (value)**. AI uses this for:
- **Knowledge graphs**: "Paris" → capital of France
- **User preferences**: "user_123" → liked movies list
- **Word embeddings** (simplified): "happy" → [0.8, -0.2, 0.5]

---

## 🔑 Key Concepts

### 1. Creating Objects with Interfaces

An **interface** defines the shape of your object. TypeScript will help you catch mistakes!

```typescript
interface UserProfile {
  name: string;
  age: number;
  grade: string;
}

const alex: UserProfile = {
  name: "Alex",
  age: 12,
  grade: "7th"
};
```

### 2. Accessing Properties

```typescript
console.log(alex.name);   // "Alex"
console.log(alex["age"]); // 12 (bracket notation)
```

### 3. The Map Object

```typescript
const wordMeaning = new Map<string, string>();
wordMeaning.set("AI", "Artificial Intelligence");
wordMeaning.set("ML", "Machine Learning");
console.log(wordMeaning.get("AI")); // "Artificial Intelligence"
```

### 4. Object Methods

```typescript
const profile = { name: "Sam", age: 11 };
console.log(Object.keys(profile));   // ["name", "age"]
console.log(Object.values(profile)); // ["Sam", 11]
console.log(Object.entries(profile)); // [["name", "Sam"], ["age", 11]]
```

### 5. Optional Properties

Sometimes a property might not exist:

```typescript
interface ChatUser {
  name: string;
  age: number;
  favoriteEmoji?: string;  // Optional - might be undefined
}
```

---

## 🤖 AI Connection: How AI Uses Key-Value Pairs

| AI Use Case | Key | Value |
|-------------|-----|-------|
| **User Profile** | User ID | Preferences, history |
| **Knowledge Base** | Question/Entity | Answer/Facts |
| **Word Embeddings** | Word | Vector of numbers |
| **Recommendation** | Item ID | Similarity score |
| **Chatbot Memory** | Session ID | Conversation history |

---

## 📚 Examples Overview

- **01-object-basics.ts**: Creating objects with interfaces
- **02-user-profile.ts**: User profile object with type safety
- **03-word-counter.ts**: Count word frequencies using Map
- **04-knowledge-base.ts**: Build a simple knowledge base
- **05-recommendation-map.ts**: Map-based recommendation scores

---

## ⚠️ Common Mistakes

1. **Forgetting type annotations** when creating objects from interfaces
2. **Using `Object` when you need `Map`** - Map is better for dynamic key-value pairs
3. **Accessing optional properties** without checking if they exist
4. **Typo in key names** - interfaces help catch these!

---

## ✅ Self-Assessment Checklist

Before moving on, can you:

- [ ] Create an object with an interface?
- [ ] Add and get values from a Map?
- [ ] Use Object.keys, Object.values, Object.entries?
- [ ] Add optional properties to an interface?
- [ ] Explain how AI uses key-value pairs?

---

## 🚀 What's Next?

In **Chapter 10**, you'll learn **functions** - reusable blocks of code! AI components like `predict()` and `classify()` are just functions. Let's build them!
