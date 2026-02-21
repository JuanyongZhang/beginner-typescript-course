/**
 * Chapter 11 - Example 5: Game Board (Tic-Tac-Toe)
 *
 * Represent a game board as a 2D array.
 * AI game opponents use boards like this!
 */

type Cell = " " | "X" | "O";

const board: Cell[][] = [
  ["X", "O", " "],
  [" ", "X", "O"],
  [" ", " ", "X"],
];

function printBoard(b: Cell[][]): void {
  console.log("--- Tic-Tac-Toe Board ---\n");
  console.log("  0 1 2");
  for (let row = 0; row < b.length; row++) {
    let line = `${row} `;
    for (let col = 0; col < b[row].length; col++) {
      line += b[row][col] + " ";
    }
    console.log(line);
  }
}

function checkWinner(b: Cell[][]): Cell | null {
  // Check rows
  for (const row of b) {
    if (row[0] !== " " && row[0] === row[1] && row[1] === row[2]) {
      return row[0];
    }
  }
  // Check columns
  for (let col = 0; col < 3; col++) {
    if (b[0][col] !== " " && b[0][col] === b[1][col] && b[1][col] === b[2][col]) {
      return b[0][col];
    }
  }
  // Check diagonals
  if (b[0][0] !== " " && b[0][0] === b[1][1] && b[1][1] === b[2][2]) {
    return b[0][0];
  }
  if (b[0][2] !== " " && b[0][2] === b[1][1] && b[1][1] === b[2][0]) {
    return b[0][2];
  }
  return null;
}

printBoard(board);
const winner = checkWinner(board);
console.log(winner ? `\nWinner: ${winner}!` : "\nNo winner yet.");

/*
 * EXPECTED OUTPUT:
 * --- Tic-Tac-Toe Board ---
 *
 *   0 1 2
 * 0 X O
 * 1   X O
 * 2     X
 *
 * Winner: X!
 *
 * AI CONNECTION:
 * Game AI (chess, tic-tac-toe, Go) stores the board
 * as a 2D structure. It "looks" at the board and
 * decides the best move using similar logic!
 */
