# Chapter 6 Visuals: Conditional Statements & AI Decision Making

## 1. If/Else Flow (Mermaid)

```mermaid
flowchart TD
    A[Start] --> B{Condition true?}
    B -->|Yes| C[Run if block]
    B -->|No| D{Else if?}
    D -->|Yes| E[Run else if block]
    D -->|No| F[Run else block]
    C --> G[End]
    E --> G
    F --> G
```

---

## 2. Comparison Operators Reference

```
┌─────────────┬──────────────────────┬─────────────┐
│  Operator   │  Meaning              │  Example    │
├─────────────┼──────────────────────┼─────────────┤
│  ===        │  Equal to             │  5 === 5 ✓  │
│  !==        │  Not equal to         │  3 !== 5 ✓  │
│  >          │  Greater than         │  10 > 5 ✓   │
│  <          │  Less than            │  2 < 7 ✓    │
│  >=         │  Greater or equal     │  5 >= 5 ✓   │
│  <=         │  Less or equal        │  3 <= 5 ✓   │
└─────────────┴──────────────────────┴─────────────┘
```

---

## 3. Logical Operators

```
AND (&&):  Both must be TRUE
   true && true   → true   ✓
   true && false  → false
   false && true  → false
   false && false → false

OR (||):   At least one TRUE
   true || true   → true   ✓
   true || false  → true   ✓
   false || true  → true   ✓
   false || false → false

NOT (!):   Flip the value
   !true   → false
   !false  → true
```

---

## 4. Spam Filter Decision Tree

```
                    ┌─────────────────┐
                    │  New Message    │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │ Contains "free" │
                    │ or "winner"?    │
                    └────┬───────┬────┘
                    Yes  │      │  No
                    ┌────▼──┐   └────────────┐
                    │ SPAM │                │
                    └──────┘    ┌───────────▼──────────┐
                                │  ALL CAPS + !!! ?    │
                                └────┬──────────┬──────┘
                                Yes  │          │ No
                                ┌────▼──┐   ┌───▼─────┐
                                │ SPAM  │   │  SAFE   │
                                └───────┘   └─────────┘
```

---

## 5. Grade Calculator Flow

```
Score: 85
    │
    ├── >= 90? No
    ├── >= 80? Yes! → Grade: B
    │
    └── Feedback: "Great job! Keep it up! 👏"
```

---

## 6. AI Classification Concept

```
Input (email, message, image)
        │
        ▼
┌───────────────────┐
│  Extract features │  (words, patterns, pixels)
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│  Apply rules or   │  (if/else) or (learned model)
│  check conditions │
└─────────┬─────────┘
          │
          ▼
    ┌─────────────┐
    │  Category   │  (Spam/Safe, Happy/Sad, Cat/Dog)
    └─────────────┘
```
