# Chapter 3: Math Operations - The Language of AI

## 🎯 Learning Objectives

1. Use all TypeScript math operators: `+  -  *  /  %  **`
2. Use `Math.floor()` for integer division
3. Understand order of operations (PEMDAS)
4. Use `Math.round()` and `.toFixed()` for rounding
5. Apply math to real AI problems like recommendation scores

**Time Estimate**: 45-60 minutes

---

## 💡 Did You Know?

🎮 Every game score uses math. Every GPS route uses geometry. Every AI recommendation calculates a match score. **Math powers it all!**

---

## ➕ The Math Operators

```typescript
console.log(10 + 3);   // 13   addition
console.log(10 - 3);   // 7    subtraction
console.log(10 * 3);   // 30   multiplication
console.log(10 / 3);   // 3.333... division
console.log(Math.floor(10 / 3));  // 3  (integer division)
console.log(10 % 3);   // 1    modulo (remainder)
console.log(10 ** 3);  // 1000 exponent (10 to the power 3)
```

### What's Modulo (%)?

The remainder after dividing. Super useful!

```typescript
console.log(10 % 3);   // 1  (10 ÷ 3 = 3 remainder 1)
console.log(15 % 5);   // 0  (15 ÷ 5 = 3 remainder 0)
console.log(7 % 2);    // 1  (odd numbers always give 1)
console.log(8 % 2);    // 0  (even numbers always give 0)
```

**AI uses modulo for**: cycling through lists, checking even/odd, wrapping around (like a clock)

---

## 🔢 Order of Operations (PEMDAS)

TypeScript follows math rules: Parentheses → Exponents → Multiply/Divide → Add/Subtract

```typescript
console.log(2 + 3 * 4);     // 14  (multiply first)
console.log((2 + 3) * 4);   // 20  (parentheses override)
console.log(2 ** 3 + 1);    // 9   (exponent first: 8 + 1)
```

---

## 🔵 Rounding: Math.round() and .toFixed()

```typescript
const pi = 3.14159265;
console.log(Math.round(pi));           // 3
console.log(pi.toFixed(2));             // "3.14" (string!)
console.log(Number(pi.toFixed(2)));     // 3.14 (number)

// For AI scores!
const matchScore = 0.8745;
console.log(`Match: ${(matchScore * 100).toFixed(1)}%`);  // Match: 87.5%
```

---

## 📦 The Math Object

TypeScript/JavaScript has a built-in `Math` object:

```typescript
Math.abs(-5)      // 5 (absolute value)
Math.min(3, 7)    // 3
Math.max(3, 7)    // 7
Math.floor(4.9)   // 4
Math.ceil(4.1)    // 5
Math.random()     // 0 to 1 (random)
Math.sqrt(16)     // 4
Math.PI           // 3.14159...
```

---

## 🤖 AI Uses Math: Recommendation Score

Netflix calculates a match score!

```typescript
const genreMatch = 0.9;
const directorMatch = 0.7;
const ratingMatch = 0.8;

const matchScore = (genreMatch * 0.5 + directorMatch * 0.3 + ratingMatch * 0.2);
console.log(`Match score: ${(matchScore * 100).toFixed(1)}%`);  // 80.0%
```

---

## 📝 Chapter Summary

| Operator | Name | Example | Result |
|----------|------|---------|--------|
| `+` | Addition | `5 + 3` | `8` |
| `-` | Subtraction | `5 - 3` | `2` |
| `*` | Multiplication | `5 * 3` | `15` |
| `/` | Division | `5 / 2` | `2.5` |
| `Math.floor(a/b)` | Integer division | `Math.floor(5/2)` | `2` |
| `%` | Modulo | `5 % 2` | `1` |
| `**` | Exponent | `5 ** 2` | `25` |

---

*Next up → [Chapter 4: Strings and Text](../chapter-04-strings/README.md)*
