# Chapter 8: Lists and Arrays - AI's Memory System 📦

## Welcome!

Your Spotify playlist. Your YouTube watch history. The pixels in a photo. AI's training data. What do they have in common? They're all **sequences of data** - and we store them in **arrays**!

Arrays are AI's primary way to remember and organize lots of related information. Let's master them.

---

## Learning Objectives

By the end of this chapter, you will:

1. **Create and access** arrays with indexing
2. **Use array methods** - push, pop, shift, unshift, splice, slice
3. **Transform arrays** - map, filter, reduce
4. **Work with 2D arrays** for grids and images
5. **Understand** how AI stores sequences - playlists, history, pixels

---

## Why Arrays Matter for AI

- **Playlists**: Ordered list of songs
- **Watch history**: Ordered list of videos
- **Training data**: List of [input, label] pairs
- **Images**: 2D array of pixels (or 3D for color: rows × cols × RGB)
- **Sensor data**: Sequence of readings over time
- **Feature vectors**: List of numbers describing something (for ML)

---

## Part 1: Creating and Accessing Arrays

### Creating Arrays

```typescript
const fruits: string[] = ['apple', 'banana', 'cherry'];
const numbers: number[] = [10, 20, 30];
const empty: string[] = [];
```

### Indexing (0-based!)

```typescript
fruits[0];  // 'apple' - first
fruits[1];  // 'banana' - second
fruits[2];  // 'cherry' - third
fruits.length;  // 3
```

**Remember:** First index is 0, not 1! Last valid index is `length - 1`.

### Modifying Elements

```typescript
fruits[1] = 'blueberry';  // Change second element
```

---

## Part 2: Adding and Removing

### End of Array

```typescript
fruits.push('date');    // Add to end
const last = fruits.pop();  // Remove from end, return it
```

### Start of Array

```typescript
fruits.unshift('apricot');   // Add to front
const first = fruits.shift();  // Remove from front, return it
```

### Middle - Splice

```typescript
// splice(startIndex, deleteCount, ...itemsToAdd)
fruits.splice(1, 1);        // Remove 1 element at index 1
fruits.splice(2, 0, 'x');   // Insert 'x' at index 2 (delete 0)
```

---

## Part 3: Finding and Slicing

### indexOf and includes

```typescript
const i: number = fruits.indexOf('banana');  // 1, or -1 if not found
const has: boolean = fruits.includes('cherry');  // true
```

### slice - Copy a Part

```typescript
const copy: string[] = fruits.slice();        // Full copy
const part: string[] = fruits.slice(1, 3);  // From index 1 to 3 (not including 3)
```

---

## Part 4: Transform - map, filter, reduce

### map - Transform Each Element

```typescript
const nums: number[] = [1, 2, 3];
const doubled: number[] = nums.map((x: number) => x * 2);  // [2, 4, 6]
```

### filter - Keep Matching Elements

```typescript
const evens: number[] = nums.filter((x: number) => x % 2 === 0);  // [2]
```

### reduce - Combine to One Value

```typescript
const sum: number = nums.reduce((acc: number, val: number) => acc + val, 0);  // 6
```

**Reduce:** `(accumulator, currentValue) => newAccumulator`, starting value.

---

## Part 5: Sorting and Reversing

```typescript
const arr: number[] = [3, 1, 4, 1, 5];
arr.sort((a, b) => a - b);   // Ascending: [1, 1, 3, 4, 5]
arr.sort((a, b) => b - a);   // Descending: [5, 4, 3, 1, 1]
arr.reverse();               // Reverses in place
```

**Note:** `sort()` mutates the array! To keep original: `const sorted = [...arr].sort(...)`

---

## Part 6: Spreading and Destructuring

### Spread - Copy or Expand

```typescript
const copy: number[] = [...arr];           // Copy array
const max: number = Math.max(...arr);      // Expand as arguments
const combined: number[] = [...a, ...b];   // Combine arrays
```

### Destructuring

```typescript
const [first, second] = fruits;  // first='apple', second='banana'
const [head, ...rest] = fruits;   // head='apple', rest=['banana','cherry']
```

---

## Part 7: 2D Arrays (Matrices)

```typescript
const grid: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

grid[1][2];  // 6 - row 1, column 2

for (const row of grid) {
  for (const cell of row) {
    console.log(cell);
  }
}
```

**Use:** Images (pixels), game boards, spreadsheets, datasets.

---

## Part 8: AI Connection - Storing Sequences

- **Playlist**: Add/remove songs, play next (shift)
- **History**: Append views, find most viewed (count with object)
- **Recommendation queue**: Sort by score, filter top N
- **Training batch**: Array of examples, loop with for or forEach
- **Pixels**: 2D array, process each with nested loops

---

## Code Examples Summary

| Example | What It Does |
|---------|--------------|
| 01-array-basics.ts | Create, access, push, pop |
| 02-spotify-playlist.ts | Playlist management with methods |
| 03-pixel-art.ts | Simple image as 2D number array |
| 04-recommendation-queue.ts | Sort, filter, map for recommendations |
| 05-array-analysis.ts | reduce, Math.max/min, statistics |

---

## Activities

1. **Playlist Manager** - Add, remove, list, play next (menu-driven)
2. **Score Tracker & Analyzer** - Collect scores, compute stats
3. **History Analyzer** - Most viewed, unique items, first-seen order

---

## Common Mistakes to Avoid

1. **Off-by-one** - First index is 0; last is length-1
2. **Mutating when you need a copy** - Use [...arr] or slice()
3. **sort() mutates** - Copy first if you need the original
4. **indexOf returns -1** - Check for -1 when "not found"
5. **Forgetting that filter/map return NEW arrays** - They don't change the original

---

## Self-Assessment Checklist

Before moving to Chapter 9, can you:

- [ ] Create and access arrays by index?
- [ ] Use push, pop, shift, splice?
- [ ] Use map, filter, reduce?
- [ ] Find elements with indexOf and includes?
- [ ] Copy arrays with spread or slice?
- [ ] Work with 2D arrays (grid[row][col])?

---

## Key Terms

| Term | Definition |
|------|------------|
| **Array** | Ordered sequence of elements |
| **Index** | Position (0-based) |
| **Length** | Number of elements |
| **Mutate** | Change the original array |
| **Spread** | `...arr` - expand or copy |
| **map** | Transform each → new array |
| **filter** | Keep matching → new array |
| **reduce** | Combine all → single value |
| **2D array** | Array of arrays (rows and columns) |

---

## What's Next?

In **Chapter 9: Dictionaries (Objects)**, we'll learn **key-value pairs** - like a real dictionary (word → definition). AI uses these for user profiles, knowledge bases, and mapping relationships. Arrays store sequences; objects store named associations!

---

## Quick Reference

```typescript
const arr: string[] = ['a', 'b', 'c'];

arr[0]; arr.length;
arr.push(x); arr.pop();
arr.unshift(x); arr.shift();
arr.splice(i, n);
arr.indexOf(x); arr.includes(x);
arr.slice(a, b);

arr.map(x => ...);
arr.filter(x => ...);
arr.reduce((a, b) => ..., start);
arr.forEach(x => ...);

arr.sort((a,b) => a-b);
[...arr];  // copy
```

---

## Did You Know? 🤖

**Neural networks** process data in batches - arrays of examples. A batch might be 32 images at once, each image a 3D array (height × width × RGB). That's millions of numbers in nested arrays! Your playlist is the same idea - just simpler. Arrays are everywhere in AI!
