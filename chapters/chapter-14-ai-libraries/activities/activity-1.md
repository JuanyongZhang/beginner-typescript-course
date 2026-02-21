# Activity 1: Random Data Generator 🎲

## Your Mission

Create a **Random Data Generator** that produces fake datasets for testing your AI programs. Generate arrays of random numbers, random words, and random "user" objects.

## What You'll Practice

- Using `Math.random()` and `Math.floor()`
- Creating helper functions
- Building structured data
- Working with arrays and objects

## Steps

### Step 1: Random Number Array

Write a function `randomNumbers(count: number, min: number, max: number): number[]` that returns an array of `count` random integers between `min` and `max` (inclusive).

```typescript
console.log(randomNumbers(5, 1, 100));  // e.g. [42, 7, 91, 33, 58]
```

### Step 2: Random Word Picker

Create an array of words (e.g., adjectives). Write `randomWords(count: number): string[]` that returns `count` random words from your list (with possible repeats).

```typescript
const words = ["happy", "sad", "excited", "calm", "curious"];
console.log(randomWords(3));  // e.g. ["excited", "happy", "calm"]
```

### Step 3: Random User Generator

Create a function that returns a random "user" object:

```typescript
interface FakeUser {
  id: number;
  name: string;
  age: number;
  score: number;
}
// Generate one or many fake users
```

### Step 4: Export as JSON

Use `JSON.stringify()` to output your generated data. Pretty-print it with `JSON.stringify(data, null, 2)`.

## Challenge Extensions

- Add `randomTimestamps(count: number)` — array of random timestamps from the last 7 days
- Create `randomDataset(size: number)` that returns a full dataset (array of users with scores)
- Add a seed option (advanced) so the same seed gives the same "random" sequence

## Hints

- `Math.floor(Math.random() * (max - min + 1)) + min` gives integer in [min, max]
- Use a `for` loop to build arrays
- For names, pick from two arrays: `["Alex","Sam","Jordan"]` and `["Smith","Lee","Chen"]`

## Success Checklist

- [ ] Random number array works within specified range
- [ ] Random words come from your word list
- [ ] Fake users have plausible id, name, age, score
- [ ] Can export generated data as formatted JSON
