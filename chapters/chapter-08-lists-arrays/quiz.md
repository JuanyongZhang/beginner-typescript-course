# Chapter 8 Quiz: Lists and Arrays

## Question 1
What is the index of the first element in an array?
- A) 1
- B) 0
- C) -1
- D) first

**Answer: B** - Arrays are 0-indexed; first element is at index 0.

---

## Question 2
Which method adds an element to the END of an array?
- A) add()
- B) append()
- C) push()
- D) insert()

**Answer: C** - push() adds to the end.

---

## Question 3
What does arr.pop() return?
- A) The entire array
- B) The last element (and removes it)
- C) The first element
- D) The array length

**Answer: B** - pop() removes and returns the last element.

---

## Question 4
arr.indexOf('x') returns -1 when:
- A) 'x' is at index 0
- B) 'x' is not in the array
- C) The array is empty
- D) 'x' is the last element

**Answer: B** - indexOf returns -1 when the element is not found.

---

## Question 5
What does filter do?
- A) Sorts the array
- B) Creates a new array with only elements that pass a test
- C) Removes duplicates
- D) Reverses the array

**Answer: B** - filter keeps elements where the callback returns true.

---

## Question 6
What does map do?
- A) Transforms each element into a new value
- B) Sorts the array
- C) Filters elements
- D) Adds elements

**Answer: A** - map creates a new array by transforming each element.

---

## Question 7
reduce((acc, val) => acc + val, 0) on [1,2,3] produces:
- A) [1,2,3]
- B) 6
- C) 0
- D) [0,1,2,3]

**Answer: B** - Sum: 0+1+2+3 = 6.

---

## Question 8
[...arr] creates:
- A) A reference to arr
- B) A shallow copy of arr
- C) An empty array
- D) A sorted version

**Answer: B** - Spread creates a copy (shallow - same items, new array).

---

## Question 9
To access row 2, column 3 in a 2D array `grid`:
- A) grid(2,3)
- B) grid[2,3]
- C) grid[2][3]
- D) grid.2.3

**Answer: C** - grid[row][col].

---

## Question 10
AI uses arrays to store:
- A) Only numbers
- B) Sequences: playlists, history, pixels, training data
- C) Only strings
- D) Only one value at a time

**Answer: B** - Arrays store sequences - exactly what AI needs for data!
