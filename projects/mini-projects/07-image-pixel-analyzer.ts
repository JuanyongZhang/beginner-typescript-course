/**
 * Mini-Project 7: Image Pixel Analyzer
 * Analyze a grid of numbers (simplified "pixels").
 */

const pixelGrid: number[][] = [
  [10, 20, 30],
  [40, 50, 60],
  [70, 80, 90],
];

function analyzePixels(grid: number[][]): void {
  let sum = 0, count = 0, min = Infinity, max = -Infinity;
  for (const row of grid) {
    for (const val of row) {
      sum += val;
      count++;
      if (val < min) min = val;
      if (val > max) max = val;
    }
  }
  console.log("Pixel Stats:");
  console.log("  Count:", count);
  console.log("  Sum:", sum);
  console.log("  Average:", (sum / count).toFixed(1));
  console.log("  Min:", min, "Max:", max);
}

analyzePixels(pixelGrid);
