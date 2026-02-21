# Chapter 5 Quiz: User Input and Output

## Question 1
What do we use to get user input in TypeScript?
- A) `input()`
- B) `rl.question()`
- C) `getInput()`
- D) `read()`

**Answer: B** - We use the readline module's `rl.question()` method.

---

## Question 2
Which symbol do we use for template literals?
- A) Double quotes ""
- B) Single quotes ''
- C) Backticks ``
- D) Parentheses ()

**Answer: C** - Template literals use backticks.

---

## Question 3
How do we insert a variable into a template literal?
- A) `+ variable +`
- B) `$variable`
- C) `${variable}`
- D) `{variable}`

**Answer: C** - Use `${variable}` inside template literals.

---

## Question 4
What does `rl.close()` do?
- A) Clears the screen
- B) Closes the readline interface and allows the program to exit
- C) Saves the input to a file
- D) Restarts the program

**Answer: B** - It closes the input stream so the program can finish.

---

## Question 5
When using nested `rl.question()` calls, when does the second question appear?
- A) Immediately
- B) After the user answers the first question
- C) Never
- D) Only if the first answer is correct

**Answer: B** - The callback runs after the user responds, so the second question appears inside that callback.

---

## Question 6
To convert user input "42" to a number, we use:
- A) `parseInt("42")`
- B) `Number("42")`
- C) Both A and B work
- D) `toNumber("42")`

**Answer: C** - Both `Number("42")` and `parseInt("42", 10)` work.

---

## Question 7
Which method makes a string lowercase for easier comparison?
- A) `lower()`
- B) `toLowerCase()`
- C) `small()`
- D) `lowercase()`

**Answer: B** - `string.toLowerCase()` converts to lowercase.

---

## Question 8
What is the flow of a chatbot program?
- A) Output → Process → Input
- B) Input → Process → Output
- C) Process → Input → Output
- D) Output → Input → Process

**Answer: B** - Chatbots get input, process it, then produce output.

---

## Question 9
The readline module connects to:
- A) The keyboard only
- B) process.stdin (input) and process.stdout (output)
- C) A file
- D) The internet

**Answer: B** - readline uses process.stdin and process.stdout for terminal I/O.

---

## Question 10
Why do we use `.trim()` on user input?
- A) To make it uppercase
- B) To remove extra spaces at the start and end
- C) To split the string
- D) To reverse the string

**Answer: B** - `.trim()` removes leading and trailing whitespace.
