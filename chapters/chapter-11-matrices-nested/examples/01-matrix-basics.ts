/**
 * Chapter 11 - Example 1: Matrix Basics
 *
 * Create and access 2D arrays.
 * AI uses 2D arrays for images, boards, and datasets!
 */

// A 3x3 matrix (3 rows, 3 columns)
const matrix: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

console.log("--- 2D Matrix ---\n");

// Access by row, then column (row comes first!)
console.log("Top-left (row 0, col 0):", matrix[0][0]);
console.log("Center (row 1, col 1):", matrix[1][1]);
console.log("Bottom-right (row 2, col 2):", matrix[2][2]);

console.log("\nRow 1:", matrix[1]);
console.log("Number of rows:", matrix.length);
console.log("Number of columns in row 0:", matrix[0].length);

// Loop through every cell
console.log("\nAll elements:");
for (let row = 0; row < matrix.length; row++) {
  for (let col = 0; col < matrix[row].length; col++) {
    console.log(`  [${row}][${col}] = ${matrix[row][col]}`);
  }
}

/*
 * EXPECTED OUTPUT:
 * --- 2D Matrix ---
 *
 * Top-left (row 0, col 0): 1
 * Center (row 1, col 1): 5
 * Bottom-right (row 2, col 2): 9
 *
 * Row 1: [ 4, 5, 6 ]
 * Number of rows: 3
 * Number of columns in row 0: 3
 *
 * AI CONNECTION:
 * Images are 2D grids of numbers. A 100x100 grayscale
 * image = 10,000 numbers in a matrix!
 */
