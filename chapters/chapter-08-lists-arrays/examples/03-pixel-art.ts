/**
 * Chapter 8 - Example 3: Pixel Art - Images as Arrays
 *
 * A simple image = grid of numbers! Each number = brightness (0-9).
 * AI "sees" images as arrays of numbers (pixels).
 */

// Simple 1D: a row of pixels (0=black, 9=white)
const row: number[] = [0, 2, 5, 9, 5, 2, 0];
console.log('1D pixel row:', row);

// 2D: rows of pixels = simple "image"
const pixels: number[][] = [
  [0, 0, 9, 9, 0, 0],  // row 0
  [0, 9, 9, 9, 9, 0],  // row 1
  [9, 9, 9, 9, 9, 9],  // row 2
  [0, 9, 9, 9, 9, 0],  // row 3
  [0, 0, 9, 9, 0, 0],  // row 4
];

// Display as ASCII art
console.log('\nSimple "circle" (0=dark, 9=light):');
for (const line of pixels) {
  const chars: string = line.map((p: number) => (p > 4 ? '#' : '.')).join('');
  console.log('  ', chars);
}

// Access: pixels[row][col]
console.log('\nCenter pixel:', pixels[2][3]);  // row 2, col 3

/*
 * IMAGE = 2D ARRAY:
 * pixels[row][col] = brightness at that position
 *
 * Real AI images: each pixel has 3 numbers (R, G, B)
 * Our simplified: one number = grayscale
 *
 * AI processes millions of pixels this way!
 */
