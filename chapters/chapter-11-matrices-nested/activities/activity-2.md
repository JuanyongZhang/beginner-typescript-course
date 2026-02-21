# Activity 2: Matrix Calculator 📐

## 🎯 Goal

Build functions that work with 2D matrices: create, add, and find the sum of all elements. Integrate **enums** for operation types!

## 📋 Requirements

1. Create a function `createMatrix(rows: number, cols: number, fill: number): number[][]` that returns a matrix filled with the given number. Example: `createMatrix(2, 3, 0)` → `[[0,0,0],[0,0,0]]`.

2. Create `sumMatrix(m: number[][]): number` that returns the sum of all elements.

3. Create `addMatrices(a: number[][], b: number[][]): number[][]` that adds two same-size matrices element by element.

4. Use an enum:
   ```typescript
   enum Op { Create, Sum, Add }
   ```
   Then write a function `applyOp(op: Op, ...args): any` that:
   - If Create: call createMatrix with args
   - If Sum: call sumMatrix with args
   - If Add: call addMatrices with args

5. Test all operations with sample matrices.

## 💡 Hints

- createMatrix: `for (let r=0; r<rows; r++) { result[r] = []; for (let c=0; c<cols; c++) result[r][c] = fill; }`
- sumMatrix: nested loop, add each cell to total
- addMatrices: assume same dimensions, add a[r][c] + b[r][c]

## ✅ Success Criteria

- [ ] createMatrix works for any rows/cols
- [ ] sumMatrix returns correct total
- [ ] addMatrices works for 2x2 or similar
- [ ] Enum used for operation selection
- [ ] Code runs without errors

## 🤖 AI Connection

Neural networks constantly add and sum matrices. Matrix math is the backbone of deep learning. Your calculator is the same operations, just on tiny matrices!
