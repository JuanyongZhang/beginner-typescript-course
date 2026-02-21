/**
 * Chapter 11 - Activity 3 Solution: Game Board Designer
 */

type Cell = " " | "X" | "O";

const board: Cell[][] = [
  ["X", "O", " "],
  [" ", "X", "O"],
  [" ", " ", "X"],
];

function printBoard(b: Cell[][]): void {
  console.log("  0 1 2");
  for (let row = 0; row < b.length; row++) {
    let line = `${row} `;
    for (let col = 0; col < b[row].length; col++) {
      line += b[row][col] + " ";
    }
    console.log(line);
  }
}

function getCell(b: Cell[][], pos: [number, number]): Cell {
  const [row, col] = pos;
  if (row < 0 || row >= b.length || col < 0 || col >= b[0].length) {
    return " ";
  }
  return b[row][col];
}

function countPiece(b: Cell[][], piece: Cell): number {
  let count = 0;
  for (const row of b) {
    for (const cell of row) {
      if (cell === piece) count++;
    }
  }
  return count;
}

console.log("--- Game Board ---\n");
printBoard(board);
console.log("\ngetCell([1,1]):", getCell(board, [1, 1]));
console.log("countPiece X:", countPiece(board, "X"));
console.log("countPiece O:", countPiece(board, "O"));
