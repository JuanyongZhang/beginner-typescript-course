# Chapter 7 Visuals: Loops and Repetition

## 1. For Loop Flow (Mermaid)

```mermaid
flowchart TD
    A[Start] --> B[Initialize: let i = 0]
    B --> C{i < 5?}
    C -->|Yes| D[Run loop body]
    D --> E[i++]
    E --> C
    C -->|No| F[End - continue after loop]
```

---

## 2. For Loop Anatomy

```
for (let i = 0;  i < 5;  i++)
     │           │        │
     │           │        └── UPDATE: Run after each iteration
     │           └── CONDITION: Check before each iteration
     └── INIT: Run once at start

Iteration:  i=0 → body → i=1 → body → i=2 → body → i=3 → body → i=4 → body → i=5 → STOP
```

---

## 3. While vs Do-While

```
WHILE:
  [Check condition] → if true → [Run body] → [Check again]
                    → if false → exit

DO-WHILE:
  [Run body] → [Check condition] → if true → [Run body] again
                            → if false → exit

Do-while guarantees at least ONE run!
```

---

## 4. Nested Loop Execution

```
Outer: row = 0
  Inner: col 0, 1, 2, 3  (4 times)
Outer: row = 1
  Inner: col 0, 1, 2, 3  (4 times)
Outer: row = 2
  Inner: col 0, 1, 2, 3  (4 times)

Total inner runs: 3 × 4 = 12
```

---

## 5. AI Training Epochs

```
Epoch 1: [████░░░░░░] 40%   ──►  Process all training data once
Epoch 2: [████████░░] 80%   ──►  Process again, model improves
Epoch 3: [█████████░] 95%   ──►  Process again, accuracy plateaus
...
Epoch N: Training complete!
```

---

## 6. Linear Search Visual

```
Array: [ "A", "B", "C", "D", "E" ]
Target: "C"

Step 1: Check index 0 "A" ≠ "C" → next
Step 2: Check index 1 "B" ≠ "C" → next
Step 3: Check index 2 "C" = "C" → FOUND! break
```

---

## 7. Break vs Continue

```
BREAK:
  for (let i = 0; i < 10; i++) {
    if (i === 5) break;   // Exit loop entirely when i=5
    console.log(i);       // Prints 0,1,2,3,4
  }

CONTINUE:
  for (let i = 0; i < 5; i++) {
    if (i === 2) continue;  // Skip when i=2, go to i=3
    console.log(i);        // Prints 0,1,3,4 (skips 2)
  }
```
