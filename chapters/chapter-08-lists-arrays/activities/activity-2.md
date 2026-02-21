# Activity 2: Score Tracker & Analyzer 📊

## Your Mission

Build a program that lets users enter multiple scores (e.g., game scores or quiz results). Store them in an array, then analyze: average, highest, lowest, and how many are above a threshold.

## What You'll Practice

- Storing multiple values in an array
- reduce, Math.max, Math.min
- filter for counting
- User input in a loop (add scores until "done")

## Steps

### Step 1: Create Scores Array

`let scores: number[] = [];`

### Step 2: Enter Scores Loop

Ask "Enter a score (or 'done' to finish):"
- If they type a number, push it and ask again
- If they type "done", exit the loop

### Step 3: Handle Edge Case

If they enter "done" with no scores, say "No scores entered." and exit.

### Step 4: Calculate Statistics

- **Sum**: `scores.reduce((a, b) => a + b, 0)`
- **Average**: sum / scores.length
- **Max**: `Math.max(...scores)`
- **Min**: `Math.min(...scores)`

### Step 5: Count Above Threshold

Ask "What threshold? (Count scores above this):" and use `filter`:
`const above = scores.filter(s => s >= threshold).length;`

### Step 6: Display Results

Print a nice summary with all stats.

## Example Output

```
Enter score (or 'done'): 85
Enter score (or 'done'): 92
Enter score (or 'done'): 78
Enter score (or 'done'): done

--- Results ---
Scores: [85, 92, 78]
Average: 85.0
Highest: 92
Lowest: 78
How many above 80? 2
```

## Challenge Extensions

- Sort scores and show median (middle value)
- Letter grade distribution (how many A, B, C, etc.)
- Export as a simple string or "report"
- Add ability to remove the last entered score (undo)

## Hints

- Use `Number(input)` and check `isNaN` for invalid numbers
- `...scores` spreads the array for Math.max/min
- Keep asking in a loop until "done"
- Use toFixed(1) for average decimals

## Success Checklist

- [ ] Collects multiple scores until "done"
- [ ] Handles empty (no scores)
- [ ] Calculates average, max, min
- [ ] Counts scores above threshold
- [ ] Clear, formatted output
