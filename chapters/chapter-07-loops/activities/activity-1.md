# Activity 1: Countdown Timer ⏱️

## Your Mission

Create a countdown program that starts from a number the user enters and counts down to zero, printing each number. Add a "BLAST OFF! 🚀" at the end!

## What You'll Practice

- for loops (counting backward)
- User input with readline
- Converting string to number
- Simple loop control

## Steps

### Step 1: Get the Starting Number

Ask the user: "Enter countdown start number:" and convert to a number.

### Step 2: Validate Input

Make sure it's a positive integer. If not, say "Please enter a positive number."

### Step 3: Count Down with a For Loop

Use a for loop that starts at the number and goes down to 0:
- `for (let i = start; i >= 0; i--)`
- Print each number: `console.log(i)` or `console.log(i + '...')`

### Step 4: Blast Off!

When the loop finishes (i is 0), print "BLAST OFF! 🚀" (or do it right after the loop).

### Step 5: Add a Delay? (Optional Advanced)

You could use `setTimeout` to pause between numbers - but that's optional! A simple fast countdown is fine.

## Example Output

```
Enter countdown start number: 5
5...
4...
3...
2...
1...
0...
BLAST OFF! 🚀
```

## Challenge Extensions

- Add a 1-second pause between numbers (setTimeout)
- Count down from 10 if they enter something invalid
- Print "Ignition sequence start!" at the beginning
- Support counting UP instead if they enter a negative (make it count up to 0)

## Hints

- `i--` decreases i by 1 each time
- Start: `i = start`, Condition: `i >= 0`, Update: `i--`
- Put the "BLAST OFF" after the closing brace of the for loop

## Success Checklist

- [ ] Gets number from user
- [ ] Validates (positive number)
- [ ] Counts down correctly to 0
- [ ] Prints each number
- [ ] Prints "BLAST OFF!" at the end
