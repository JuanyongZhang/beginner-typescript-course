# Chapter 2 Quiz: Variables and Data Types

---

**Q1 — Multiple Choice**

What does this code print?
```typescript
let score: number = 100;
score = score + 50;
console.log(score);
```
A) 100  B) 50  C) 150  D) Error

**Answer: C — 150**

---

**Q2 — Data Type ID**

What type is each value?
```typescript
const a = 42;
const b = "hello";
const c = 3.14;
const d = false;
const e = "123";
```

**Answers:** a=number, b=string, c=number, d=boolean, e=**string** (has quotes!)

---

**Q3 — True or False**

Variable names can start with a number.

**Answer: FALSE** — `1score = 100` causes an error.

---

**Q4 — Fill in the Blank**

Complete the code so `ageNumber + 5` equals 30:
```typescript
const ageText = "25";
const ageNumber = ________(ageText);
console.log(ageNumber + 5);
```

**Answer:** `Number` or `parseInt` → `Number(ageText)` or `parseInt(ageText)`

---

**Q5 — Error Detection**

Find the bug:
```typescript
const user name = "Alex";
console.log(user name);
```

**Answer:** Space in variable name — use `userName` (camelCase).

---

**Q6 — Multiple Choice**

What does `typeof 3.14` return?

A) "int"  B) "string"  C) "number"  D) "float"

**Answer: C** — In TypeScript, both integers and decimals are "number".

---

**Q7 — Template Literal**

What outputs "Hello Alex"?
A) `console.log("Hello " + name);`  
B) `console.log(\`Hello ${name}\`);` ✅  
C) `console.log("Hello $name");`  
D) Both A and B ✅  

**Answer: D** — Both work! Template literals are preferred.

---

**Q8 — const vs let**

Can you reassign a `const` variable?

**Answer: NO** — Use `let` when the value will change.

---

**Q9 — Type Conversion**

Fix this error:
```typescript
const score = 9500;
console.log("Your score: " + score);
```

**Answer:** Actually this works! JavaScript auto-converts. For explicit conversion: `String(score)`.

---

**Q10 — Applied AI**

A Netflix AI needs these variables. What type for each?
```typescript
username          // "MovieFan99"
totalWatched      // 247
avgRating         // 4.2
isSubscribed      // yes/no
```

**Answer:** string, number, number, boolean

---

**Score:** 10/10 = Variables Master! | 7-9 = Great! | Below 7 = Re-read and practice!
