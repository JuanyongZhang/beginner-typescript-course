# Chapter 6 Quiz: Conditional Statements

## Question 1
Which operator checks if two values are exactly equal?
- A) `=`
- B) `==`
- C) `===`
- D) `equals`

**Answer: C** - `===` checks strict equality (value and type).

---

## Question 2
What does `!` do?
- A) Creates a variable
- B) Reverses a boolean (true → false, false → true)
- C) Means "not equal"
- D) Concatenates strings

**Answer: B** - `!` is the NOT operator; it flips the boolean.

---

## Question 3
In `if (a && b)`, when does the block run?
- A) When a is true
- B) When b is true
- C) When both a AND b are true
- D) When either a or b is true

**Answer: C** - `&&` means BOTH conditions must be true.

---

## Question 4
What is the result of `(5 >= 5)`?
- A) false
- B) true
- C) 5
- D) Error

**Answer: B** - 5 is greater than or equal to 5, so true.

---

## Question 5
Which checks if a string contains a word?
- A) `str.has('word')`
- B) `str.contains('word')`
- C) `str.includes('word')`
- D) `str.find('word')`

**Answer: C** - `string.includes()` returns true if the substring exists.

---

## Question 6
In a chain of if / else if / else, how many blocks run?
- A) All of them
- B) Only the first true condition
- C) The last one
- D) Two - the if and the else

**Answer: B** - Only the first matching condition runs; the rest are skipped.

---

## Question 7
What does the ternary operator do?
- A) `condition ? valueIfTrue : valueIfFalse`
- B) Runs three times
- C) Creates three variables
- D) Compares three values

**Answer: A** - Ternary is a shorthand for simple if/else.

---

## Question 8
For spam detection, we might check: `msg.includes('free') || msg.includes('winner')`. This means:
- A) Message must have both words
- B) Message needs either word to trigger
- C) Message must have neither word
- D) Message length must match

**Answer: B** - `||` means OR - at least one must be true.

---

## Question 9
To make "HELLO" and "hello" match the same, we use:
- A) `str.upper()`
- B) `str.toLowerCase()`
- C) `str.same()`
- D) `str.compare()`

**Answer: B** - Convert to lowercase before comparing.

---

## Question 10
AI classification (spam/not spam, happy/sad) uses:
- A) Only loops
- B) Only math
- C) Conditional logic (if/else) based on rules or learned patterns
- D) Only variables

**Answer: C** - Classification is decision-making: check conditions, pick a category.
