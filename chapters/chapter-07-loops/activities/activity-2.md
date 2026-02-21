# Activity 2: Number Pattern Generator 📐

## Your Mission

Create a program that generates a number pattern using nested loops. The user picks the size, and you print patterns like a times table or a number pyramid!

## What You'll Practice

- Nested for loops (loop inside loop)
- Building strings character by character
- User input for parameters
- Geometric/numeric patterns

## Steps

### Step 1: Choose a Pattern

Pick one (or do both!):
- **Option A**: Multiplication table (e.g., 5x5 or user-sized)
- **Option B**: Number pyramid - each row has row-number of digits:
  ```
  1
  22
  333
  4444
  ```

### Step 2: Get Size from User

Ask: "Enter size (e.g., 5 for 5x5):" and convert to number.

### Step 3: Outer Loop (Rows)

`for (let row = 0; row < size; row++)` - each iteration = one row

### Step 4: Inner Loop (Columns or Cells)

For a table: `for (let col = 0; col < size; col++)` and print `row * col` or `(row+1) * (col+1)` for 1-based.

For pyramid: inner loop runs `row + 1` times, print the row number.

### Step 5: Format Nicely

Use `padStart()` or spaces so numbers align. Example: `${(i*j).toString().padStart(3)}`

### Step 6: Print Each Row

Build a string for each row, then `console.log(line)`.

## Example: 4x4 Multiplication Table

```
    1   2   3   4
1   1   2   3   4
2   2   4   6   8
3   3   6   9  12
4   4   8  12  16
```

## Challenge Extensions

- Add a checkerboard pattern (alternate 0 and 1)
- Generate a square of sequential numbers (1, 2, 3... n²)
- Let user choose: "1=table, 2=pyramid, 3=square"
- Add a border around the pattern using + - |

## Hints

- Nested: for each row, loop through each column
- `' '.repeat(n)` creates n spaces
- `num.toString().padStart(3)` pads to 3 characters
- Pyramid: inner loop `col < row + 1` or `col <= row`

## Success Checklist

- [ ] Gets size from user
- [ ] Uses nested loops correctly
- [ ] Generates a coherent pattern
- [ ] Output is readable (aligned, clear)
- [ ] Pattern matches the chosen type (table or pyramid)
