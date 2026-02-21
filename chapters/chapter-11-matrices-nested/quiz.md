# Chapter 11 Quiz: Matrices and Nested Arrays

## Question 1
How do you access the element in row 2, column 1 of matrix `m`?

**A)** m[1][2]  
**B)** m[2][1]  
**C)** m(2, 1)  
**D)** m.row(2).col(1)  

<details><summary>Answer</summary>B - matrix[row][col], so row 2 col 1 is m[2][1].</details>

---

## Question 2
What is a tuple in TypeScript?

**A)** A 2D array  
**B)** A fixed-size array with specific types for each position  
**C)** A Map  
**D)** A function  

<details><summary>Answer</summary>B - Tuples like [number, number] fix the length and types.</details>

---

## Question 3
For a grayscale image matrix, what does 0 usually mean?

**A)** White  
**B)** Black  
**C)** Transparent  
**D)** Red  

<details><summary>Answer</summary>B - In grayscale, 0 = black, 255 = white.</details>

---

## Question 4
What does "transpose" do to a matrix?

**A)** Add all elements  
**B)** Swap rows and columns  
**C)** Multiply by 2  
**D)** Rotate 90 degrees visually  

<details><summary>Answer</summary>B - Transpose swaps rows and columns (row becomes col).</details>

---

## Question 5
Which creates a 2x3 matrix filled with zeros?

**A)** `[[0,0],[0,0],[0,0]]`  
**B)** `[[0,0,0],[0,0,0]]`  
**C)** `[0,0,0,0,0,0]`  
**D)** `Matrix.zeros(2,3)`  

<details><summary>Answer</summary>B - 2 rows, 3 columns each.</details>

---

## Question 6
An enum is used for:

**A)** Storing many numbers  
**B)** Named constants (e.g., Empty, X, O)  
**C)** Loops  
**D)** String concatenation  

<details><summary>Answer</summary>B - Enums give names to numeric constants.</details>

---

## Question 7
In a nested loop over a matrix, the outer loop typically goes over:

**A)** Columns  
**B)** Rows  
**C)** Cells  
**D)** Values  

<details><summary>Answer</summary>B - Usually outer = rows, inner = columns.</details>

---

## Question 8
Why does AI use matrices for images?

**A)** Images are stored as grids of pixel values  
**B)** Matrices are fast  
**C)** They look pretty  
**D)** Only for black and white  

<details><summary>Answer</summary>A - Each pixel = a number (or 3 for RGB).</details>

---

## Question 9
`const pos: [number, number] = [3, 5]` - what is pos[0]?

**A)** 5  
**B)** 3  
**C)** [3, 5]  
**D)** undefined  

<details><summary>Answer</summary>B - pos[0] is the first element, 3.</details>

---

## Question 10
A "jagged" array is:

**A)** An array where rows have different lengths  
**B)** A sorted array  
**C)** A 1D array  
**D)** An empty array  

<details><summary>Answer</summary>A - Jagged = rows can have different column counts.</details>
