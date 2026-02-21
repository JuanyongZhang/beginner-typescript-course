# Chapter 8 Visuals: Lists and Arrays

## 1. Array as Row of Boxes

```
Index:    0      1      2      3      4
       ┌─────┬─────┬─────┬─────┬─────┐
Array: │ "a" │ "b" │ "c" │ "d" │ "e" │
       └─────┴─────┴─────┴─────┴─────┘
         ↑                           ↑
       first                      last (length=5)
```

---

## 2. Array Methods - Mutating vs New

```
MUTATING (change original):
  push(x)    → add at end
  pop()      → remove from end, return it
  shift()    → remove from start, return it
  unshift(x) → add at start
  splice()   → add/remove at index
  sort()     → sort in place
  reverse()  → reverse in place

RETURNS NEW (doesn't change original):
  slice(a,b)  → copy from a to b
  filter(fn)  → new array with matching items
  map(fn)     → new array with transformed items
  [...arr]    → spread = copy
```

---

## 3. 2D Array (Matrix)

```
grid[row][col]

     col 0  col 1  col 2
       ┌─────┬─────┬─────┐
row 0  │  1  │  2  │  3  │
       ├─────┼─────┼─────┤
row 1  │  4  │  5  │  6  │
       ├─────┼─────┼─────┤
row 2  │  7  │  8  │  9  │
       └─────┴─────┴─────┘

grid[1][2] = 6
```

---

## 4. Map / Filter / Reduce Flow

```
MAP: Transform each
  [1,2,3].map(x => x*2)  →  [2,4,6]

FILTER: Keep if true
  [1,2,3,4,5].filter(x => x > 2)  →  [3,4,5]

REDUCE: Combine to one value
  [1,2,3].reduce((a,b) => a+b, 0)  →  6
  acc: 0→1→3→6
```

---

## 5. AI Data as Arrays

```
Playlist:     ['Song1','Song2','Song3', ...]
History:      ['Video A','Video B','Video A', ...]
Pixels (1D): [0, 2, 5, 9, 5, 2, 0]
Pixels (2D): [[0,0,9],[0,9,9],[9,9,9]]
Training:    [[input1, label1], [input2, label2], ...]
```

---

## 6. Spread and Copy

```
const a = [1, 2, 3];
const b = [...a];   // b is a COPY
b.push(4);          // a is still [1,2,3], b is [1,2,3,4]

const c = a;        // c REFERENCES a (same array!)
c.push(4);          // a AND c are both [1,2,3,4]
```
