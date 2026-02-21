# Chapter 6: Conditional Statements - How AI Makes Decisions 🧠

## Welcome!

Have you ever wondered how Instagram knows if a comment is mean? Or how your email filters spam? **AI makes decisions** - and so can your programs! In this chapter, we learn **conditional statements**: the `if`, `else if`, and `else` that let programs choose what to do.

---

## Learning Objectives

By the end of this chapter, you will:

1. **Use if, else if, and else** to control program flow
2. **Understand comparison operators** (===, !==, <, >, <=, >=)
3. **Combine conditions** with logical operators (&&, ||, !)
4. **Build classification systems** like spam filters and mood detectors
5. **See how AI decision-making** works with rules and conditions

---

## Why Conditionals Matter for AI

AI constantly makes decisions:

- **Spam filter**: Is this email spam? Yes or no.
- **Sentiment analysis**: Is this review positive or negative?
- **Content moderation**: Should we flag this post?
- **Game AI**: Should the enemy attack or retreat?
- **Recommendations**: Does this user like action movies?

All of these use **conditional logic**: check something, then choose an action. We're learning the same building blocks!

---

## Part 1: Basic If/Else

### The Simplest Form

```typescript
const score: number = 85;

if (score >= 70) {
  console.log('You passed!');
} else {
  console.log('Keep studying!');
}
```

**What happens:**
1. The condition `score >= 70` is evaluated (true or false)
2. If **true**, the first block runs
3. If **false**, the `else` block runs
4. Only one block runs - never both!

### Multiple Options: else if

```typescript
if (score >= 90) {
  console.log('Grade: A');
} else if (score >= 80) {
  console.log('Grade: B');
} else if (score >= 70) {
  console.log('Grade: C');
} else {
  console.log('Grade: Needs work');
}
```

**Order matters!** We check from highest to lowest. If we checked `>= 70` first, a score of 95 would incorrectly get "Grade: C" because 95 >= 70 is true.

---

## Part 2: Comparison Operators

These create **boolean** (true/false) values:

| Operator | Meaning        | Example   |
|----------|----------------|-----------|
| `===`    | Equal to       | `5 === 5` → true |
| `!==`    | Not equal to   | `3 !== 5` → true |
| `>`      | Greater than   | `10 > 5` → true |
| `<`      | Less than      | `2 < 7` → true |
| `>=`     | Greater or equal | `5 >= 5` → true |
| `<=`     | Less or equal  | `3 <= 5` → true |

**Important:** Use `===` for equality, not `=`. The single `=` is for assigning variables!

---

## Part 3: Logical Operators

Combine multiple conditions:

### AND (&&)
Both must be true:
```typescript
if (age >= 13 && hasPermission) {
  console.log('Access granted');
}
```

### OR (||)
At least one must be true:
```typescript
if (isRaining || isSnowing) {
  console.log('Bring a jacket!');
}
```

### NOT (!)
Flips true to false, false to true:
```typescript
if (!isSpam) {
  console.log('Deliver this email');
}
```

---

## Part 4: Ternary Operator

A shorthand for simple if/else when you're assigning a value:

```typescript
const status: string = score >= 60 ? 'Pass' : 'Fail';
```

Same as:
```typescript
let status: string;
if (score >= 60) {
  status = 'Pass';
} else {
  status = 'Fail';
}
```

---

## Part 5: Switch Statements

When you have many equal comparisons, `switch` can be cleaner:

```typescript
switch (command) {
  case 'hello':
    console.log('Hi there!');
    break;
  case 'bye':
    console.log('Goodbye!');
    break;
  case 'help':
    console.log('Commands: hello, bye, help');
    break;
  default:
    console.log('Unknown command');
}
```

**Don't forget `break`!** Without it, execution "falls through" to the next case.

---

## Part 6: AI Decision-Making and Classification

### How Classification Works

1. **Input**: A message, email, image, or piece of data
2. **Features**: Extract things to check (words, patterns, colors)
3. **Rules or model**: Apply conditions or a trained model
4. **Output**: A category (spam/safe, happy/sad, cat/dog)

### Rule-Based vs Learned

- **Rule-based** (what we're doing): We write explicit if/else rules. "If it contains 'free' and '!!!', it's spam."
- **Learned** (advanced AI): A model learns from thousands of examples. We don't write each rule - the AI discovers patterns.

Both produce decisions. Rule-based is transparent and easy to understand. Learned can handle more complex patterns but is a "black box."

### Real Examples

- **Spam filter**: Check for keywords, suspicious patterns, sender reputation
- **Sentiment analysis**: Count positive/negative words, check context
- **Content rating**: Keywords, length, user reports
- **Game difficulty**: Track wins/losses, adjust enemy strength

---

## Code Examples Summary

| Example | What It Does |
|---------|--------------|
| 01-basic-if.ts | Simple if/else, ternary |
| 02-spam-filter.ts | Classify spam using keywords |
| 03-game-ai.ts | Adaptive difficulty logic |
| 04-content-rater.ts | Sentiment from keywords |
| 05-recommendation-logic.ts | Recommend based on preferences |

---

## Activities

1. **Mood Detector** - Classify user message as happy/sad/angry/neutral
2. **Smart Grade Calculator** - Score → letter grade + feedback
3. **Simple Spam Filter** - Detect spam from keywords and patterns

---

## Common Mistakes to Avoid

1. **Using = instead of ===** - = assigns, === compares
2. **Wrong order in else if** - Check specific/higher values first
3. **Forgetting break in switch** - Causes fall-through
4. **Not using .toLowerCase()** - "FREE" won't match "free"
5. **Overcomplicating** - Start simple, add conditions as needed

---

## Self-Assessment Checklist

Before moving to Chapter 7, can you:

- [ ] Write if, else if, and else correctly?
- [ ] Use ===, !==, <, >, <=, >= in conditions?
- [ ] Combine conditions with && and ||?
- [ ] Use .includes() to check if a string contains text?
- [ ] Build a program that classifies input into categories?
- [ ] Handle "none of the above" with else?

---

## Key Terms

| Term | Definition |
|------|------------|
| **Conditional** | Code that runs only when a condition is true |
| **Boolean** | true or false |
| **Comparison** | Checking if two values have a relationship (equal, greater, etc.) |
| **Logical operator** | &&, \|\|, ! - combine or invert booleans |
| **Classification** | Putting something into a category |
| **Ternary** | `a ? b : c` - shorthand if/else for values |
| **Switch** | Multi-way branch on one value |

---

## What's Next?

In **Chapter 7: Loops**, we'll learn how to **repeat** actions - process multiple messages, simulate AI training, search through data. Loops let AI handle lots of data without writing the same code over and over!

---

## Quick Reference

```typescript
// If/else
if (condition) { } else if (condition) { } else { }

// Comparisons
a === b   a !== b   a > b   a < b   a >= b   a <= b

// Logical
a && b   // both true
a || b   // at least one true
!a       // flip boolean

// Ternary
const x = condition ? valueIfTrue : valueIfFalse;

// String check
str.includes('word')
str.toLowerCase().includes('word')  // case-insensitive
```

---

## Did You Know? 🤖

**The first spam email** was sent in 1978 to 400 people! Early filters used simple keyword rules. Today's AI learns from billions of emails, but the idea - "does this message look like spam?" - is the same. You're thinking like an AI engineer!
