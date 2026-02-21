# Chapter 7: Loops - Teaching AI to Repeat Tasks 🔄

## Welcome!

AI doesn't do things once - it does them **thousands** or **millions** of times! Process every email, every pixel in an image, every example in a training set. That's what **loops** are for: repeating code until we're done.

---

## Learning Objectives

By the end of this chapter, you will:

1. **Use for loops** to repeat code a known number of times
2. **Use while and do-while** when the end condition varies
3. **Loop through arrays** with for...of and indexed for
4. **Use break and continue** to control loop flow
5. **Understand** how AI uses loops for training and processing data

---

## Why Loops Matter for AI

- **Training**: AI trains by looping through data many times (epochs)
- **Processing**: Chatbots process each message; filters check each email
- **Search**: Find the best recommendation by looping through options
- **Images**: Each pixel processed in nested loops (rows × columns)
- **Batch processing**: Handle thousands of items without writing thousands of lines

---

## Part 1: For Loops

### The Classic For Loop

```typescript
for (let i: number = 0; i < 5; i++) {
  console.log(`Step ${i}`);
}
```

**Three parts:**
1. **Init** (`let i = 0`): Runs once at the start
2. **Condition** (`i < 5`): Checked before each iteration - if false, stop
3. **Update** (`i++`): Runs after each iteration

**Result:** Prints Step 0, Step 1, Step 2, Step 3, Step 4.

### Looping Through Arrays

**With index (when you need the position):**
```typescript
const arr: string[] = ['a', 'b', 'c'];
for (let i: number = 0; i < arr.length; i++) {
  console.log(`${i}: ${arr[i]}`);
}
```

**With for...of (when you just need each item):**
```typescript
for (const item of arr) {
  console.log(item);
}
```

---

## Part 2: While Loops

Use when you **don't know** how many times to repeat:

```typescript
let count: number = 0;
while (count < 3) {
  console.log(count);
  count++;
}
```

**Warning:** Make sure the condition eventually becomes false! Otherwise you get an **infinite loop** (program hangs).

### Do-While: Run at Least Once

```typescript
do {
  console.log('This runs at least once!');
} while (false);  // Condition is false, but body ran once
```

---

## Part 3: Break and Continue

### Break - Exit the Loop

```typescript
for (let i: number = 0; i < 10; i++) {
  if (i === 5) break;  // Exit when we find 5
  console.log(i);      // Prints 0, 1, 2, 3, 4
}
```

### Continue - Skip to Next Iteration

```typescript
for (let i: number = 0; i < 5; i++) {
  if (i === 2) continue;  // Skip when i is 2
  console.log(i);         // Prints 0, 1, 3, 4
}
```

---

## Part 4: Nested Loops

A loop **inside** another loop. The inner loop runs completely for each outer iteration:

```typescript
for (let row: number = 0; row < 3; row++) {
  for (let col: number = 0; col < 4; col++) {
    console.log(`[${row},${col}]`);
  }
}
```

**Result:** [0,0], [0,1], [0,2], [0,3], [1,0], [1,1], ... [2,3]. Total: 3 × 4 = 12 prints.

**Use cases:** Grids, tables, 2D arrays, images (rows and columns of pixels).

---

## Part 5: AI Connection - Processing Data Sequences

### Training Epochs

AI training typically looks like:

```
for (let epoch = 0; epoch < 100; epoch++) {
  for (const example of trainingData) {
    // Process example, update model
  }
  // Check if accuracy improved
}
```

Each **epoch** = one full pass through the training data. Many epochs = model gets better.

### Batch Processing

Real AI processes data in batches (groups) for efficiency. Same loop idea - repeat over a batch of items.

### Search and Iteration

- Find a matching song in a playlist → loop until found
- Get the best recommendation → loop through all options, track the best
- Process every pixel in an image → nested loops (rows × cols)

---

## Code Examples Summary

| Example | What It Does |
|---------|--------------|
| 01-for-loop-basics.ts | for, for...of, indexed for |
| 02-while-loop.ts | while, do-while |
| 03-ai-training-simulation.ts | Simulate training over epochs |
| 04-search-algorithm.ts | Linear search with break |
| 05-pattern-generator.ts | Nested loops for grids/patterns |

---

## Activities

1. **Countdown Timer** - for loop counting backward
2. **Number Pattern Generator** - Nested loops for tables/pyramids
3. **AI Training Simulator** - Simulate epochs with progress bar

---

## Common Mistakes to Avoid

1. **Infinite loop** - Condition never false (e.g., forget to increment i)
2. **Off-by-one** - Use `i < 5` for 0-4, not `i <= 5` for 0-5 (6 times!)
3. **Modifying loop variable incorrectly** - Can cause unexpected behavior
4. **Nested loop wrong variable** - Use different names (row, col not both i)
5. **Forgetting break** - Search might continue after finding the item

---

## Self-Assessment Checklist

Before moving to Chapter 8, can you:

- [ ] Write a for loop with init, condition, update?
- [ ] Use for...of to loop through an array?
- [ ] Write a while loop that eventually stops?
- [ ] Use break to exit a loop early?
- [ ] Write nested loops for a 2D pattern?
- [ ] Update a variable inside a loop (e.g., running total)?

---

## Key Terms

| Term | Definition |
|------|------------|
| **Loop** | Code that repeats |
| **Iteration** | One pass through the loop body |
| **Epoch** | One full pass through training data (AI) |
| **Break** | Exit the loop immediately |
| **Continue** | Skip rest of iteration, go to next |
| **Nested loop** | Loop inside another loop |
| **Infinite loop** | Loop that never ends (usually a bug!) |

---

## What's Next?

In **Chapter 8: Lists and Arrays**, we'll learn how to **store sequences** of data - playlists, histories, sensor readings. Arrays are AI's main "memory" for storing lots of related items. We'll use loops to process them!

---

## Quick Reference

```typescript
// For loop
for (let i = 0; i < n; i++) { }

// For...of (arrays)
for (const item of array) { }

// While
while (condition) { }

// Do-while
do { } while (condition);

// Break - exit loop
if (found) break;

// Continue - skip to next
if (skipThis) continue;

// Nested
for (let i = 0; i < rows; i++) {
  for (let j = 0; j < cols; j++) { }
}
```

---

## Did You Know? 🤖

**GPT models** train for many "epochs" on enormous datasets. One epoch over the whole dataset can take days or weeks on supercomputers! Each epoch, the model gets a tiny bit better. Thousands of epochs = the smart model you interact with. Your training simulator captures the same idea - just much faster!
