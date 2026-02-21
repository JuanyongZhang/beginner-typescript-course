# Chapter 10 Quiz: Functions

## Question 1
What does a function return when it has return type `void`?

**A)** Nothing (no return value)  
**B)** The number 0  
**C)** An empty string  
**D)** undefined only  

<details><summary>Answer</summary>A - void means the function doesn't return a meaningful value.</details>

---

## Question 2
Which is the correct arrow function syntax?

**A)** `function (x) => x * 2`  
**B)** `(x) => x * 2`  
**C)** `x => x * 2`  
**D)** Both B and C work  

<details><summary>Answer</summary>D - Arrow functions can have parentheses around params or omit them for single params.</details>

---

## Question 3
What does `...numbers` in a parameter list mean?

**A)** Rest parameters - collect all remaining arguments into an array  
**B)** Spread the array  
**C)** Optional parameter  
**D)** Default value  

<details><summary>Answer</summary>A - Rest parameters collect extra arguments into an array.</details>

---

## Question 4
How do you give a parameter a default value?

**A)** `param = "default"`  
**B)** `param: string = "default"`  
**C)** `param?: string` with logic inside  
**D)** Both A and B work  

<details><summary>Answer</summary>D - You can use `param = "default"` or `param: string = "default"` for default parameters.</details>

---

## Question 5
What is the return type of this function? `function add(a: number, b: number) { return a + b; }`

**A)** void  
**B)** number (inferred)  
**C)** string  
**D)** any  

<details><summary>Answer</summary>B - TypeScript infers the return type as number from the return expression.</details>

---

## Question 6
Why would AI use many small functions instead of one big function?

**A)** Easier to test and reuse  
**B)** Each piece does one job  
**C)** Easier to debug  
**D)** All of the above  

<details><summary>Answer</summary>D - Modular functions are easier to test, reuse, and debug.</details>

---

## Question 7
What does `clamp(15, 0, 10)` return if clamp caps value between min and max?

**A)** 15  
**B)** 0  
**C)** 10  
**D)** 5  

<details><summary>Answer</summary>C - 15 is above max 10, so it returns 10.</details>

---

## Question 8
Arrow functions are especially useful for:

**A)** Long functions with many lines  
**B)** Short, single-expression functions  
**C)** Functions that need `this`  
**D)** Async functions only  

<details><summary>Answer</summary>B - Arrow functions shine for short, concise callbacks and one-liners.</details>

---

## Question 9
A "classification" function in AI typically:

**A)** Returns a number  
**B)** Returns a category/label (e.g., "spam", "positive")  
**C)** Takes no parameters  
**D)** Only works with images  

<details><summary>Answer</summary>B - Classifiers put inputs into categories and return labels.</details>

---

## Question 10
What is a "prediction" function in AI?

**A)** A function that returns a guess/estimate based on inputs  
**B)** A function that prints output  
**C)** A function with no parameters  
**D)** A loop  

<details><summary>Answer</summary>A - Prediction functions take features and return an estimated value or label.</details>
