# Activity 1: Trend Detector 📈

## Your Mission

Build a **Trend Detector** that analyzes a sequence of numbers and reports whether the data is **increasing**, **decreasing**, or **stable** (no clear trend).

## What You'll Practice

- Looping through arrays
- Comparing consecutive values
- Pattern recognition in number sequences
- Making decisions based on counts

## Steps

### Step 1: Create the Function

Write a function `detectTrend(numbers: number[]): string` that:
- Takes an array of numbers (e.g., daily temperatures, sales, scores)
- Returns `"increasing"`, `"decreasing"`, or `"stable"`

### Step 2: Count Up vs Down

As you loop through the array, count:
- How many times the next number is **greater** than the previous
- How many times the next number is **smaller** than the previous

### Step 3: Decide the Trend

- If more "up" steps → return `"increasing"`
- If more "down" steps → return `"decreasing"`
- If ties or too few data points → return `"stable"`

### Step 4: Test With Examples

```typescript
console.log(detectTrend([1, 2, 3, 4, 5]));      // "increasing"
console.log(detectTrend([100, 90, 80, 70]));   // "decreasing"
console.log(detectTrend([5, 5, 5, 5]));        // "stable"
console.log(detectTrend([1, 3, 2, 4, 3]));    // "stable" or based on majority
```

## Challenge Extensions

- Add a **confidence** level: "strongly increasing" vs "slightly increasing" based on how clear the trend is
- Handle empty arrays and single-element arrays
- Add a **summary** that says "4 out of 5 steps went up"

## Hints

- Use a `for` loop starting at index 1 (so you can compare with index 0)
- Compare `numbers[i]` with `numbers[i - 1]`
- Use two counters: `upCount` and `downCount`

## Success Checklist

- [ ] Function handles arrays of length 2 or more
- [ ] Correctly identifies increasing sequences
- [ ] Correctly identifies decreasing sequences
- [ ] Handles stable (all same) sequences
- [ ] Handles mixed/uncertain sequences gracefully
