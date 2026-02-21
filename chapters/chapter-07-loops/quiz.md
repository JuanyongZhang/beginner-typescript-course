# Chapter 7 Quiz: Loops

## Question 1
What does `i++` do?
- A) Adds 10 to i
- B) Adds 1 to i (same as i = i + 1)
- C) Multiplies i by 2
- D) Does nothing

**Answer: B** - `i++` increments i by 1.

---

## Question 2
In `for (let i = 0; i < 5; i++)`, how many times does the loop run?
- A) 4 times
- B) 5 times
- C) 6 times
- D) Forever

**Answer: B** - i goes 0, 1, 2, 3, 4 (5 iterations). When i=5, condition fails.

---

## Question 3
What is `for (const item of array)` used for?
- A) To change the array
- B) To loop through each element (no index needed)
- C) To create a new array
- D) To sort the array

**Answer: B** - for...of iterates over each item in order.

---

## Question 4
When should you use a while loop instead of a for loop?
- A) Never
- B) When you don't know how many times to repeat in advance
- C) Only for arrays
- D) Only for numbers

**Answer: B** - while is good when the end condition isn't a simple count.

---

## Question 5
What does `break` do inside a loop?
- A) Pause the loop
- B) Exit the loop immediately
- C) Skip to the next iteration
- D) Restart the loop

**Answer: B** - break exits the loop right away.

---

## Question 6
What does `continue` do inside a loop?
- A) Exit the loop
- B) Skip the rest of this iteration, go to the next
- C) Add 1 to the counter
- D) Print something

**Answer: B** - continue skips to the next iteration.

---

## Question 7
In nested loops, the inner loop runs:
- A) Once total
- B) Once per outer loop iteration
- C) Only if the outer loop breaks
- D) At random times

**Answer: B** - The inner loop runs fully for each outer loop iteration.

---

## Question 8
In AI training, an "epoch" means:
- A) One single example
- B) One full pass through all training data
- C) One minute of training
- D) The final accuracy

**Answer: B** - An epoch = one complete loop through the dataset.

---

## Question 9
Linear search checks:
- A) Only the first item
- B) Only the last item
- C) Each item in order until found
- D) Random items

**Answer: C** - Linear search goes through items one by one.

---

## Question 10
For a 3x4 grid, how many times does the inner loop run in total?
- A) 3
- B) 4
- C) 7
- D) 12

**Answer: D** - Outer runs 3 times, inner runs 4 each time: 3 × 4 = 12.
