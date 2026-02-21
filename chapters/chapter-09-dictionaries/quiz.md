# Chapter 9 Quiz: Objects and Maps

## Question 1
What is an interface in TypeScript?

**A)** A way to connect to the internet  
**B)** A blueprint that defines the shape of an object  
**C)** A type of loop  
**D)** A function that returns objects  

<details><summary>Answer</summary>B - An interface defines what properties an object should have and their types.</details>

---

## Question 2
How do you add a key-value pair to a Map?

**A)** `map.add(key, value)`  
**B)** `map.set(key, value)`  
**C)** `map.put(key, value)`  
**D)** `map[key] = value`  

<details><summary>Answer</summary>B - Map uses .set() to add key-value pairs.</details>

---

## Question 3
What does `Object.keys(obj)` return?

**A)** An array of values  
**B)** An array of key-value pairs  
**C)** An array of keys  
**D)** The number of keys  

<details><summary>Answer</summary>C - Object.keys() returns an array of the object's property names.</details>

---

## Question 4
What does the `?` mean in `email?: string`?

**A)** The email might be a number  
**B)** The property is optional (might be undefined)  
**C)** The email is required  
**D)** The email is a question  

<details><summary>Answer</summary>B - The ? makes the property optional in the interface.</details>

---

## Question 5
How do you get a value from a Map by key?

**A)** `map.value(key)`  
**B)** `map.get(key)`  
**C)** `map.find(key)`  
**D)** `map[key]`  

<details><summary>Answer</summary>B - Map uses .get(key) to retrieve the value.</details>

---

## Question 6
Which AI use case best fits a Map?

**A)** Storing a list of numbers  
**B)** Storing user ID → user preferences  
**C)** Storing a single score  
**D)** Storing a loop counter  

<details><summary>Answer</summary>B - Maps are perfect for ID → data lookups like user profiles.</details>

---

## Question 7
What does `obj.prop ?? "default"` do?

**A)** Always returns "default"  
**B)** Returns obj.prop if it exists, otherwise "default"  
**C)** Throws an error  
**D)** Returns true or false  

<details><summary>Answer</summary>B - The ?? (nullish coalescing) operator returns the right side when the left is null or undefined.</details>

---

## Question 8
`Object.entries(obj)` returns:

**A)** Just the keys  
**B)** Just the values  
**C)** Pairs of [key, value]  
**D)** The object itself  

<details><summary>Answer</summary>C - Object.entries() returns an array of [key, value] pairs.</details>

---

## Question 9
Why would AI use a knowledge base (Map)?

**A)** To loop through data  
**B)** To store facts and look them up quickly by topic  
**C)** To do math  
**D)** To print output  

<details><summary>Answer</summary>B - Knowledge graphs and Q&A systems store topic → fact for fast lookup.</details>

---

## Question 10
Which is better for dynamic key-value pairs that change often?

**A)** A fixed object with an interface  
**B)** A Map  
**C)** A string  
**D)** A number  

<details><summary>Answer</summary>B - Map is designed for dynamic key-value storage with .set() and .get().</details>
