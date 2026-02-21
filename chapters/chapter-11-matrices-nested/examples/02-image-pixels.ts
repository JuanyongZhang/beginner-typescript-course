/**
 * Chapter 11 - Example 2: Image as Pixel Grid
 *
 * Images are stored as 2D grids of numbers!
 * 0 = black, 255 = white (grayscale)
 */

// Tiny 4x4 "image" - each number = brightness (0=black, 255=white)
const image: number[][] = [
  [0, 64, 128, 255],
  [64, 128, 192, 255],
  [128, 192, 255, 192],
  [255, 255, 192, 128],
];

console.log("--- Image as Number Grid (Grayscale) ---\n");
console.log("0 = black, 255 = white\n");

// "Display" as simple blocks
const toBlock = (value: number): string => {
  if (value < 64) return "░░";
  if (value < 128) return "▒▒";
  if (value < 192) return "▓▓";
  return "██";
};

console.log("Rendered:");
for (const row of image) {
  let line = "";
  for (const pixel of row) {
    line += toBlock(pixel);
  }
  console.log(line);
}

console.log("\nRaw pixel values:");
for (let r = 0; r < image.length; r++) {
  console.log(`Row ${r}: ${image[r].join(", ")}`);
}

/*
 * EXPECTED OUTPUT:
 * --- Image as Number Grid (Grayscale) ---
 *
 * 0 = black, 255 = white
 *
 * Rendered:
 * ░░▒▒▓▓██
 * ▒▒▓▓████
 * ▓▓████▓▓
 * ████▓▓▒▒
 *
 * AI CONNECTION:
 * AI "sees" images as matrices. Face detection, filters,
 * and object recognition all work on these number grids!
 */
