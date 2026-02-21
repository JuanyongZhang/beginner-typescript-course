# Chapter 13: Pattern Recognition Basics - How AI "Sees" Patterns

## 🎯 Learning Objectives

By the end of this chapter, you will be able to:

1. **Find patterns** in data sequences (strings, numbers, lists)
2. **Perform frequency analysis** — count how often things appear
3. **Use simple classification** — sort items into groups based on rules
4. **Make basic predictions** — guess what comes next from patterns
5. **Understand AI concepts**: pattern matching, features & labels, training vs. using

**Time Estimate**: 60-75 minutes

---

## 💡 Did You Know?

🔍 **Pattern recognition is the heart of AI** — Whether it's recognizing faces, understanding speech, or recommending movies, AI is finding patterns in data!

📊 **TikTok's algorithm** watches what you watch, how long you pause, and what you skip — then finds patterns to show you videos you'll love!

🎯 **Spam filters** use pattern recognition — they learned that words like "FREE MONEY" and "ACT NOW" often mean spam!

---

## 📖 Introduction: What is Pattern Recognition?

### Patterns Are Everywhere

Look around you! Patterns are everywhere:
- 🎵 **Music**: Repeating beats and rhythms
- 🌤️ **Weather**: Sunny mornings often mean sunny afternoons
- 📱 **Your phone**: Autocorrect predicts the next word from your typing patterns
- 🛒 **Shopping**: "Customers who bought X also bought Y" — that's pattern matching!

**Pattern recognition** = Finding what repeats or follows rules in data.

### How AI Uses Patterns

```
Data in  →  Find Patterns  →  Make Decisions
   ↓              ↓                  ↓
Numbers      "Most users       "Recommend this!"
Text         like sci-fi"      "Probably spam"
Images       "This shape      "It's a cat!"
              looks like..."
```

---

## 🔤 String Patterns

### Finding Patterns in Text

Strings have built-in pattern methods in TypeScript:

```typescript
const text: string = "Hello World";
console.log(text.includes("World"));   // true
console.log(text.startsWith("He"));    // true
console.log(text.endsWith("ld"));      // true
console.log(text.indexOf("o"));        // 4 (first position)
```

**AI Connection**: Chatbots use `includes()` to detect keywords like "hello" or "help"!

### Finding All Occurrences

```typescript
function countOccurrences(text: string, pattern: string): number {
  let count: number = 0;
  let pos: number = 0;
  while (true) {
    pos = text.indexOf(pattern, pos);
    if (pos === -1) break;
    count++;
    pos += pattern.length;
  }
  return count;
}

console.log(countOccurrences("banana", "na"));  // 2
```

---

## 📊 Frequency Analysis

### Counting How Often Things Appear

**Frequency** = How many times something appears. AI uses this for:
- Word clouds (common words)
- Spam detection (bad word frequency)
- Music recommendations (genre frequency)

```typescript
function countWords(words: string[]): Map<string, number> {
  const counts: Map<string, number> = new Map();
  
  for (const word of words) {
    const current: number = counts.get(word) ?? 0;
    counts.set(word, current + 1);
  }
  
  return counts;
}

const words: string[] = ["apple", "banana", "apple", "cherry", "apple"];
const freq = countWords(words);
console.log(freq);  // Map { 'apple' => 3, 'banana' => 1, 'cherry' => 1 }
```

### Finding the Most Common

```typescript
function findMostCommon(counts: Map<string, number>): string {
  let maxCount: number = 0;
  let maxWord: string = "";
  
  for (const [word, count] of counts) {
    if (count > maxCount) {
      maxCount = count;
      maxWord = word;
    }
  }
  return maxWord;
}
```

---

## 📈 Statistics Basics

### Simple Statistics AI Uses

**Mean (Average)**: Sum ÷ Count — "What's typical?"
**Mode**: Most common value — "What appears most?"
**Range**: Max - Min — "How spread out is the data?"

```typescript
function mean(numbers: number[]): number {
  const sum: number = numbers.reduce((a, b) => a + b, 0);
  return sum / numbers.length;
}

function mode(numbers: number[]): number {
  const counts: Map<number, number> = new Map();
  for (const n of numbers) {
    counts.set(n, (counts.get(n) ?? 0) + 1);
  }
  let maxCount = 0;
  let modeVal = numbers[0];
  for (const [val, count] of counts) {
    if (count > maxCount) {
      maxCount = count;
      modeVal = val;
    }
  }
  return modeVal;
}
```

---

## 🏷️ Simple Classification

### Sort Things Into Groups

**Classification** = Putting items into categories based on rules.

```
Input: "I love this movie!"
         ↓
Rule: Contains "love" or "amazing" → Positive
         ↓
Output: Positive sentiment
```

```typescript
function classifySentiment(text: string): string {
  const lower: string = text.toLowerCase();
  const positive: string[] = ["love", "amazing", "great", "awesome", "best"];
  const negative: string[] = ["hate", "terrible", "awful", "worst", "bad"];
  
  for (const word of positive) {
    if (lower.includes(word)) return "positive";
  }
  for (const word of negative) {
    if (lower.includes(word)) return "negative";
  }
  return "neutral";
}
```

### Features and Labels (AI Terms!)

- **Feature**: A piece of data we use to decide (e.g., "has word 'love'")
- **Label**: The category we assign (e.g., "positive", "negative")

---

## 🔮 Simple Prediction

### Guess What Comes Next

**Prediction** = Using past patterns to guess the future.

```typescript
function predictNext(numbers: number[]): number {
  if (numbers.length < 2) return numbers[0] ?? 0;
  
  // Simple: assume same difference continues
  const last: number = numbers[numbers.length - 1];
  const prev: number = numbers[numbers.length - 2];
  const diff: number = last - prev;
  
  return last + diff;
}

console.log(predictNext([1, 2, 3, 4]));  // 5 (adds 1 each time)
console.log(predictNext([10, 8, 6, 4])); // 2 (subtracts 2 each time)
```

---

## 🤖 AI Concepts: Training vs. Using

### Two Phases of AI

**Training** = Teaching the AI (showing examples, finding patterns)
**Using** = Applying what was learned (making predictions on new data)

```
Training Phase:
  Give data → AI finds patterns → Save the rules
  
Using Phase:
  New input → Apply saved rules → Get prediction
```

**Our rule-based approach**: We write the rules ourselves (classification). Real ML learns rules from data automatically!

---

## 📝 Code Examples in This Chapter

- `01-find-patterns.ts` — Find patterns in data sequences
- `02-simple-classifier.ts` — Rule-based text classifier
- `03-similarity-score.ts` — Calculate similarity between items
- `04-knn-simple.ts` — Simplified K-nearest-neighbors concept
- `05-accuracy-checker.ts` — Check prediction accuracy

---

## 🎯 Hands-On Activities

### Activity 1: Trend Detector
Detect if a number sequence is increasing, decreasing, or stable.

### Activity 2: Text Classifier
Build a classifier that sorts messages into categories.

### Activity 3: Prediction Challenge
Create a predictor that guesses the next number in a pattern.

---

## 📚 Chapter Summary

### Key Takeaways

✅ **Pattern recognition** = Finding what repeats or follows rules
✅ **Frequency analysis** = Counting how often things appear
✅ **Classification** = Sorting into groups by rules (features → labels)
✅ **Prediction** = Guessing from past patterns
✅ **Training vs. Using** = Teaching phase vs. applying phase

### New Vocabulary

| Term | Meaning |
|------|---------|
| **Pattern** | Something that repeats or follows a rule |
| **Frequency** | How often something appears |
| **Classification** | Sorting items into categories |
| **Prediction** | Guessing from patterns |
| **Feature** | Data used to make a decision |
| **Label** | The category we assign |

---

## 🚀 What's Next?

In **Chapter 14: Introduction to AI Libraries**, you'll learn:
- **npm packages** — Using pre-built tools
- **Math and Date** — Built-in objects
- **JSON** — Working with real data formats

Ready? → [Chapter 14: Introduction to AI Libraries](../chapter-14-ai-libraries/README.md)
