# Chapter 14 Quiz: Introduction to AI Libraries

## Question 1 (Easy)
**What does `Math.random()` return?**
- A) A random integer from 0 to 100
- B) A random number from 0 (inclusive) to 1 (exclusive)
- C) A random string
- D) A random date

<details>
<summary>Answer</summary>
**B** — Math.random() returns a decimal between 0 and 1, including 0 but not 1.
</details>

---

## Question 2 (Easy)
**How do you convert a JSON string to an object?**
- A) `JSON.toObject(str)`
- B) `JSON.parse(str)`
- C) `JSON.decode(str)`
- D) `parseJSON(str)`

<details>
<summary>Answer</summary>
**B** — JSON.parse() parses a JSON string and returns a JavaScript object.
</details>

---

## Question 3 (Medium)
**In JavaScript/TypeScript, what is the month index for December?**
- A) 12
- B) 11
- C) 10
- D) 1

<details>
<summary>Answer</summary>
**B** — Months are 0-indexed: January=0, February=1, ..., December=11.
</details>

---

## Question 4 (Medium)
**What does `npm install lodash` do?**
- A) Runs the lodash program
- A) Downloads and installs the lodash package
- C) Uninstalls lodash
- D) Creates a new project

<details>
<summary>Answer</summary>
**B** — npm install downloads the package and adds it to your project's dependencies.
</details>

---

## Question 5 (Medium)
**What does `Math.floor(4.9)` return?**
- A) 5
- B) 4
- C) 4.9
- D) 0

<details>
<summary>Answer</summary>
**B** — Math.floor rounds down to the nearest integer. 4.9 → 4.
</details>

---

## Question 6 (Medium)
**Why do AI applications use libraries?**
- A) To make code longer
- B) To reuse pre-built code instead of writing everything from scratch
- C) Libraries are required by law
- D) They don't use libraries

<details>
<summary>Answer</summary>
**B** — Libraries provide ready-made solutions. AI apps use math libraries, data libraries, and AI frameworks.
</details>

---

## Question 7 (Hard)
**What does `JSON.stringify(obj, null, 2)` do?**
- A) Parses a string into an object
- B) Converts an object to a JSON string with 2-space indentation
- C) Deletes the object
- D) Encrypts the object

<details>
<summary>Answer</summary>
**B** — JSON.stringify converts object to string. The third argument (2) adds pretty-printing with 2-space indent.
</details>

---

## Question 8 (Easy)
**What does `Math.max(3, 7, 2)` return?**
- A) 2
- B) 3
- C) 4
- D) 7

<details>
<summary>Answer</summary>
**D** — Math.max returns the largest of the given numbers.
</details>

---

## Question 9 (Hard)
**A timestamp in JavaScript represents:**
- A) The current year
- B) Milliseconds since January 1, 1970
- C) Seconds since the program started
- D) A random number

<details>
<summary>Answer</summary>
**B** — getTime() returns milliseconds since Unix epoch (Jan 1, 1970 00:00:00 UTC).
</details>

---

## Question 10 (Medium)
**To get a random integer from 1 to 6 (dice), you would use:**
- A) `Math.random() * 6`
- B) `Math.floor(Math.random() * 6) + 1`
- C) `Math.ceil(Math.random() * 6)`
- D) `Math.round(Math.random() * 6)`

<details>
<summary>Answer</summary>
**B** — Math.random()*6 gives 0–5.999; floor gives 0–5; +1 gives 1–6. Option C could give 0 when random is near 0.
</details>
