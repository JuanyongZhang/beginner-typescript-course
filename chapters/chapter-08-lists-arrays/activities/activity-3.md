# Activity 3: History Analyzer 📜

## Your Mission

Simulate a "watch history" or "search history" - a list of items the user has "viewed." Build an analyzer that finds: most viewed item, how many unique items, and the order of first view.

## What You'll Practice

- Arrays storing history (strings)
- Finding unique items
- Counting occurrences
- indexOf for "first seen at"
- Optional: object/Map for counts (or nested loops)

## Steps

### Step 1: Sample History

Create a sample history (or let user add items):
`const history: string[] = ['Video A', 'Video B', 'Video A', 'Video C', 'Video A', 'Video B'];`

### Step 2: Most Viewed

Count how many times each item appears. Find the one with the highest count.
Hint: Loop through, use an object to store counts: `counts[item] = (counts[item] || 0) + 1`

Or use a simpler approach: for each unique item, filter and get length.

### Step 3: Unique Items

Get list of unique items: use a Set or loop and only add if not seen.
`const unique: string[] = [...new Set(history)];`

### Step 4: First View Order

For each unique item, find the first index where it appears: `history.indexOf(item)`
Sort unique by this index to get "order first viewed."

### Step 5: Display Report

```
History: [Video A, Video B, Video A, Video C, Video A, Video B]
Most viewed: Video A (3 times)
Unique items: 3
First view order: Video A, Video B, Video C
```

### Step 6: Optional - User Input

Let user type items to add to history, then type "analyze" to see the report.

## Example Output

```
--- History Analyzer ---
Most viewed: Video A (3 times)
Unique items: 3
Order first seen: Video A, Video B, Video C
```

## Challenge Extensions

- Show a "top 3" most viewed
- Time-based: assume each view has a "timestamp" (simplified as index)
- Suggest "you might have missed" - items in similar position not viewed
- Export history as string

## Hints

- `new Set(history)` gives unique values; `[...set]` converts to array
- For counts: `const counts: Record<string, number> = {};` then `counts[x] = (counts[x]||0)+1`
- `indexOf` returns first occurrence
- Sort unique by indexOf: `unique.sort((a,b) => history.indexOf(a) - history.indexOf(b))`

## Success Checklist

- [ ] Finds most viewed item and count
- [ ] Gets unique items list
- [ ] Shows first view order
- [ ] Clear, readable output
