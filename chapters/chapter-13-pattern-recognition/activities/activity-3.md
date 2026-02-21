# Activity 3: Prediction Challenge 🔮

## Your Mission

Create a **Number Pattern Predictor** that looks at a sequence of numbers and predicts the next value. Support at least two pattern types:
1. **Arithmetic** — same difference each time (2, 4, 6, 8 → 10)
2. **Repeating** — pattern repeats (1, 2, 3, 1, 2, 3 → 1)

## What You'll Practice

- Analyzing number sequences
- Detecting patterns (difference, repetition)
- Making predictions from past data
- Handling edge cases

## Steps

### Step 1: Arithmetic Pattern

If the sequence has a constant difference between terms:
```typescript
// [2, 4, 6, 8] → difference is 2, next is 10
function predictArithmetic(nums: number[]): number | null {
  if (nums.length < 2) return null;
  const diff = nums[1] - nums[0];
  for (let i = 2; i < nums.length; i++) {
    if (nums[i] - nums[i - 1] !== diff) return null; // Not arithmetic
  }
  return nums[nums.length - 1] + diff;
}
```

### Step 2: Repeating Pattern

If the sequence repeats a block:
```typescript
// [1, 2, 3, 1, 2, 3, 1, 2, 3] → next is 1
function predictRepeating(nums: number[]): number | null {
  for (let len = 1; len <= nums.length / 2; len++) {
    const pattern = nums.slice(0, len);
    let valid = true;
    for (let i = len; i < nums.length; i += len) {
      const chunk = nums.slice(i, i + len);
      if (chunk.length !== pattern.length || !chunk.every((v, j) => v === pattern[j])) {
        valid = false;
        break;
      }
    }
    if (valid) return pattern[(nums.length) % len];
  }
  return null;
}
```

### Step 3: Combine Both

```typescript
function predictNext(nums: number[]): number | null {
  const arith = predictArithmetic(nums);
  if (arith !== null) return arith;
  return predictRepeating(nums);
}
```

### Step 4: Test

```typescript
console.log(predictNext([2, 4, 6, 8]));           // 10
console.log(predictNext([1, 2, 3, 1, 2, 3, 1, 2])); // 3
console.log(predictNext([5, 10, 15, 20]));         // 25
```

## Challenge Extensions

- Add **geometric** patterns (2, 4, 8, 16 → 32)
- Return a string like `"Arithmetic (+2)"` or `"Repeating [1,2,3]"` to show what pattern was found
- Handle **multi-step** patterns (Fibonacci-like: add previous two)

## Hints

- For repeating: the pattern length must divide the array length evenly
- For arithmetic: verify the same difference holds for all consecutive pairs
- Use `nums.length % patternLen` to get the index of the next element in the pattern

## Success Checklist

- [ ] Arithmetic sequences are predicted correctly
- [ ] Repeating sequences are predicted correctly
- [ ] Returns `null` for sequences with no clear pattern
- [ ] Handles short sequences (minimum 2 for arithmetic, enough for repeat)
