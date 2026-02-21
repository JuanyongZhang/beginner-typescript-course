/**
 * Chapter 11 - Activity 2 Solution: Matrix Calculator
 */

enum Op {
  Create,
  Sum,
  Add,
}

function createMatrix(rows: number, cols: number, fill: number): number[][] {
  const result: number[][] = [];
  for (let r = 0; r < rows; r++) {
    result[r] = [];
    for (let c = 0; c < cols; c++) {
      result[r][c] = fill;
    }
  }
  return result;
}

function sumMatrix(m: number[][]): number {
  let total = 0;
  for (const row of m) {
    for (const cell of row) {
      total += cell;
    }
  }
  return total;
}

function addMatrices(a: number[][], b: number[][]): number[][] {
  const result: number[][] = [];
  for (let r = 0; r < a.length; r++) {
    result[r] = [];
    for (let c = 0; c < a[r].length; c++) {
      result[r][c] = a[r][c] + b[r][c];
    }
  }
  return result;
}

const m1 = createMatrix(2, 3, 1);
const m2 = createMatrix(2, 3, 2);
console.log("createMatrix(2,3,1):", m1);
console.log("sumMatrix:", sumMatrix(m1));
console.log("addMatrices:", addMatrices(m1, m2));
