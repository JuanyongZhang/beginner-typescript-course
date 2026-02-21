# Chapter 9 Visuals: Objects and Maps

## 1. Object Structure Diagram

```
Object = { name: "Alex", age: 12, grade: "7th" }

┌─────────────────────────────────────────┐
│  Key      │  Value                      │
├───────────┼─────────────────────────────┤
│  name     │  "Alex"                     │
│  age      │  12                        │
│  grade    │  "7th"                     │
└───────────┴─────────────────────────────┘

Access: obj.name or obj["name"]
```

## 2. Map Structure Diagram

```
Map: wordCount
  "AI"     → 3
  "data"   → 2
  "loves"  → 2

┌──────────┬────────┐
│   Key    │ Value  │
├──────────┼────────┤
│  "AI"    │   3    │
│  "data"  │   2    │
│  "loves" │   2    │
└──────────┴────────┘

.set(key, value)  → add/update
.get(key)         → retrieve
```

## 3. Interface as Blueprint

```
        Interface (Blueprint)
        ┌─────────────────┐
        │ UserProfile     │
        ├─────────────────┤
        │ name: string    │
        │ age: number     │
        │ email?: string  │
        └────────┬────────┘
                 │
                 ▼
        Object (Instance)
        ┌─────────────────┐
        │ { name: "Alex", │
        │   age: 12,      │
        │   email: "..." }│
        └─────────────────┘
```

## 4. AI Knowledge Base Flow

```
  User asks: "What is AI?"
         │
         ▼
  ┌──────────────┐
  │ Lookup key   │  knowledgeBase.get("AI")
  │ "AI" in Map  │
  └──────┬───────┘
         │
         ▼
  ┌──────────────┐
  │ Return value │  "Artificial Intelligence..."
  └──────┬───────┘
         │
         ▼
  Display answer to user
```

## 5. Object Methods Summary

```
Object.keys(obj)    → ["name", "age", "grade"]
Object.values(obj)  → ["Alex", 12, "7th"]
Object.entries(obj) → [["name","Alex"], ["age",12], ["grade","7th"]]
```

## 6. Word Frequency (Map) - Before/After

**Input:** "cat dog cat bird cat"

**Map after processing:**
```
"cat"  → 3
"dog"  → 1
"bird" → 1
```
