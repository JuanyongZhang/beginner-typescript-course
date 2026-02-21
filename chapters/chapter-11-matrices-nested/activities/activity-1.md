# Activity 1: Pixel Art Creator 🎨

## 🎯 Goal

Create a small "pixel art" image using a 2D array. Each cell holds a number that maps to a character. You'll design your own 5×5 or 6×6 image!

## 📋 Requirements

1. Create a 2D array (5×5 or 6×6) where each cell is a number 0, 1, or 2.

2. Use:
   - 0 = space (empty)
   - 1 = "■" (filled block)
   - 2 = "▲" (triangle) or another symbol

3. Design a simple shape: heart, star, letter, or abstract pattern.

4. Write a loop to "render" the grid: for each cell, print the right character.

5. Bonus: Use a tuple type for a coordinate: `const pos: [number, number] = [2, 2];` and use it to mark the "center" of your art.

## 💡 Hints

- `matrix[row][col]` - row first, then column
- Use nested for loops: outer = rows, inner = columns
- Build a string for each row, then console.log it

## ✅ Success Criteria

- [ ] 2D array created with your design
- [ ] Correct loop to display the grid
- [ ] Output looks like your intended shape
- [ ] Code runs without errors

## 🤖 AI Connection

Image generation AI (like DALL-E) works with grids of numbers. Your 5×5 is tiny, but the idea is the same: each position has a value that determines what we "draw"!
