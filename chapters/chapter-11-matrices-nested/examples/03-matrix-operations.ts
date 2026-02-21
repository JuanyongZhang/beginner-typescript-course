/**
 * Chapter 11 - Example 3: Matrix Operations
 *
 * Add two matrices and transpose a matrix.
 * AI does billions of these operations!
 */

const matrixA: number[][] = [
  [1, 2],
  [3, 4],
];

const matrixB: number[][] = [
  [5, 6],
  [7, 8],
];

// Add two matrices (same size)
function addMatrices(a: number[][], b: number[][]): number[][] {
  const result: number[][] = [];
  for (let row = 0; row < a.length; row++) {
    result[row] = [];
    for (let col = 0; col < a[row].length; col++) {
      result[row][col] = a[row][col] + b[row][col];
    }
  }
  return result;
}

// Transpose: swap rows and columns
function transpose(m: number[][]): number[][] {
  const result: number[][] = [];
  for (let col = 0; col < m[0].length; col++) {
    result[col] = [];
    for (let row = 0; row < m.length; row++) {
      result[col][row] = m[row][col];
    }
  }
  return result;
}

console.log("--- Matrix Operations ---\n");
console.log("Matrix A + Matrix B:");
const sum = addMatrices(matrixA, matrixB);
for (const row of sum) {
  console.log(" ", row.join(" "));
}

console.log("\nTranspose of A (rows become columns):");
const transposed = transpose(matrixA);
for (const row of transposed) {
  console.log(" ", row.join(" "));
}

/*
 * EXPECTED OUTPUT:
 * --- Matrix Operations ---
 *
 * Matrix A + Matrix B:
 *   6 8
 *   10 12
 *
 * Transpose of A (rows become columns):
 *   1 3
 *   2 4
 *
 * AI CONNECTION:
 * Neural networks multiply and add huge matrices.
 * Matrix operations are the core of deep learning!
 */
