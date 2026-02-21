# Chapter 11: Advanced Data Structures - Matrices and Nested Arrays

## 🤖 Did You Know?

That cute face filter on TikTok? It's a **grid of numbers**! Every image is stored as a 2D matrix of pixel values. AI "sees" images as rows and columns of numbers. Let's learn how!

---

## 🎯 Learning Objectives

By the end of this chapter, you will:

1. Create and access **2D arrays** (matrices)
2. Work with **nested arrays** and understand row/column indexing
3. Perform basic **matrix operations** (add, transpose)
4. Use **tuples** for fixed-size pairs
5. Use **enums** for named constants
6. Connect matrices to **image pixels**, **game boards**, and **datasets**

---

## 📖 What Are Matrices and Nested Arrays?

### 2D Array = Grid of Values

```
Matrix (3×3):
┌───┬───┬───┐
│ 1 │ 2 │ 3 │  row 0
├───┼───┼───┤
│ 4 │ 5 │ 6 │  row 1
├───┼───┼───┤
│ 7 │ 8 │ 9 │  row 2
└───┴───┴───┘
  col 0  1  2

Access: matrix[row][col]  →  matrix[1][2] = 6
```

### AI Uses Matrices For

- **Images**: Each pixel = one number (or 3 for RGB)
- **Game boards**: Tic-tac-toe, chess
- **Datasets**: Rows = samples, columns = features
- **Neural networks**: Weights stored as matrices

---

## 🔑 Key Concepts

### 1. Creating 2D Arrays

```typescript
const matrix: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];
```

### 2. Accessing Elements

```typescript
console.log(matrix[0][0]); // 1 (top-left)
console.log(matrix[1][2]);  // 6 (row 1, col 2)
```

### 3. Tuples (Fixed-Size Pairs)

```typescript
const point: [number, number] = [10, 20];
const rgb: [number, number, number] = [255, 128, 0];
```

### 4. Enums (Named Constants)

```typescript
enum Cell { Empty, X, O }
const board: Cell[][] = [[Cell.Empty, Cell.X], [Cell.O, Cell.Empty]];
```

### 5. Looping Over a Matrix

```typescript
for (let row = 0; row < matrix.length; row++) {
  for (let col = 0; col < matrix[row].length; col++) {
    console.log(matrix[row][col]);
  }
}
```

---

## 🤖 AI Connection

| Use Case | Matrix Shape | Meaning |
|----------|--------------|---------|
| **Grayscale image** | height × width | Each cell = pixel brightness 0-255 |
| **Tic-tac-toe** | 3 × 3 | Each cell = X, O, or empty |
| **Dataset** | samples × features | Rows = data points, cols = attributes |
| **Game map** | rows × cols | Each cell = terrain type |

---

## 📚 Examples Overview

- **01-matrix-basics.ts**: Create and access 2D arrays
- **02-image-pixels.ts**: Represent images as number grids
- **03-matrix-operations.ts**: Add, transpose matrices
- **04-ascii-art-matrix.ts**: Draw using 2D arrays
- **05-game-board.ts**: Tic-tac-toe board representation

---

## ⚠️ Common Mistakes

1. **Wrong index order**: matrix[row][col] not matrix[col][row]
2. **Out of bounds**: Check row/col before accessing
3. **Jagged arrays**: Rows can have different lengths - be careful!
4. **Copying**: `matrix2 = matrix1` copies reference, not values. Use spread or loop to copy.

---

## ✅ Self-Assessment Checklist

Before moving on, can you:

- [ ] Create a 2D array and access elements?
- [ ] Loop through all elements in a matrix?
- [ ] Use tuples for coordinate pairs?
- [ ] Use enums for cell states?
- [ ] Explain how images are represented as matrices?

---

## 🚀 What's Next?

In **Chapter 12**, you'll learn to **work with data files** - read CSV, write JSON, and analyze datasets. Real AI trains on data from files!
