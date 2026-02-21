/**
 * Chapter 7 - Example 5: Pattern Generator with Nested Loops
 *
 * Nested loops = loop inside a loop! Great for grids,
 * patterns, and 2D data (like images - rows and columns).
 */

// Simple grid: 3 rows, 4 columns
console.log('3x4 Grid:');
for (let row: number = 0; row < 3; row++) {
  let line: string = '';
  for (let col: number = 0; col < 4; col++) {
    line += `[${row},${col}] `;
  }
  console.log(line);
}

// Multiplication table (5x5)
console.log('\nMultiplication Table (5x5):');
for (let i: number = 1; i <= 5; i++) {
  let line: string = '';
  for (let j: number = 1; j <= 5; j++) {
    line += `${(i * j).toString().padStart(3)} `;
  }
  console.log(line);
}

// Pattern: pyramid of stars
console.log('\nPyramid:');
for (let i: number = 1; i <= 5; i++) {
  const spaces: string = ' '.repeat(5 - i);
  const stars: string = '*'.repeat(2 * i - 1);
  console.log(spaces + stars);
}

/*
 * NESTED LOOP: Outer runs once, inner runs fully each time
 * row 0: col 0,1,2,3
 * row 1: col 0,1,2,3
 * row 2: col 0,1,2,3
 *
 * AI CONNECTION:
 * Images are 2D grids of pixels. To process every pixel,
 * we use nested loops: for each row, for each column.
 * Same idea for game boards, spreadsheets, and neural nets!
 */
