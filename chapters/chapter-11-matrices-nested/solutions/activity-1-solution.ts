/**
 * Chapter 11 - Activity 1 Solution: Pixel Art Creator
 */

const art: number[][] = [
  [0, 0, 1, 0, 0],
  [0, 1, 1, 1, 0],
  [1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1],
  [0, 1, 1, 1, 0],
]; // Simple heart shape

const symbols: string[] = [" ", "■", "▲"];
const center: [number, number] = [2, 2];

console.log("--- Pixel Art ---\n");
for (let row = 0; row < art.length; row++) {
  let line = "";
  for (let col = 0; col < art[row].length; col++) {
    const isCenter = row === center[0] && col === center[1];
    line += isCenter ? "●" : symbols[art[row][col]];
  }
  console.log(line);
}
