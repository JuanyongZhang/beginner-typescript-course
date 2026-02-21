/**
 * Chapter 11 - Example 4: ASCII Art with 2D Array
 *
 * Use a matrix to "draw" - each cell = a character!
 */

// 5x7 grid: 1 = draw, 0 = space
// This makes a simple smiley shape!
const art: number[][] = [
  [0, 0, 1, 1, 0],
  [0, 1, 0, 0, 1],
  [0, 1, 0, 0, 1],
  [0, 0, 1, 1, 0],
  [0, 0, 0, 0, 0],
  [0, 1, 0, 0, 1],
  [0, 0, 1, 1, 0],
];

console.log("--- ASCII Art from Matrix ---\n");

for (const row of art) {
  let line = "";
  for (const cell of row) {
    line += cell === 1 ? "■" : " ";
  }
  console.log(line);
}

// You could use different chars for different "colors"
console.log("\nWith different symbols:");
const symbols: [string, string] = ["█", "░"];
for (const row of art) {
  let line = "";
  for (const cell of row) {
    line += symbols[cell];
  }
  console.log(line);
}

/*
 * EXPECTED OUTPUT:
 * --- ASCII Art from Matrix ---
 *
 *   ■■
 *  ■  ■
 *  ■  ■
 *   ■■
 *
 *  ■  ■
 *   ■■
 *
 * AI CONNECTION:
 * Pixel art, game sprites, and even font rendering
 * use 2D arrays. Each cell = one "pixel" or character!
 */
