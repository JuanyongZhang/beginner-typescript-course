# Activity 3: Game Board Designer 🎮

## 🎯 Goal

Design a simple game board (e.g., 3×3 or 4×4) and write functions to display it and count pieces. Use **tuples** for coordinates and a **type** for cell values!

## 📋 Requirements

1. Define a type for cell: `type Cell = " " | "X" | "O"` (or use an enum: `enum Cell { Empty, X, O }`).

2. Create a 3×3 board (2D array of Cell) with some X and O placed. Leave some empty.

3. Write `printBoard(board: Cell[][]): void` that prints the board with row/column labels like:
   ```
     0 1 2
   0 X O
   1   X O
   2     X
   ```

4. Write `getCell(board: Cell[][], pos: [number, number]): Cell` that takes a tuple [row, col] and returns the cell at that position. Handle out-of-bounds by returning " " or Empty.

5. Write `countPiece(board: Cell[][], piece: Cell): number` that counts how many of that piece are on the board.

6. Test with your sample board.

## 💡 Hints

- Tuple: `const pos: [number, number] = [1, 2];` then `pos[0]` is row, `pos[1]` is col
- Bounds check: `if (row < 0 || row >= board.length || col < 0 || col >= board[0].length) return " ";`
- countPiece: loop through all cells, increment when match

## ✅ Success Criteria

- [ ] Board type defined
- [ ] printBoard shows labels and grid
- [ ] getCell works with tuple and handles bounds
- [ ] countPiece returns correct count
- [ ] Code runs without errors

## 🤖 AI Connection

Game AI (chess bots, tic-tac-toe solvers) use boards like this. They call getCell to "look" at the board and countPiece to evaluate who's winning!
