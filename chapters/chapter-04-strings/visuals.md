# Chapter 4 Visuals: Strings and Text

## Visual 1 — String Index Positions

```
  "ChatGPT"
    0123456

  text[0]   → "C"
  text[4]   → "G"
  text.slice(0, 4)  → "Chat"
  text.slice(4)     → "GPT"
```

## Visual 2 — Template Literal

```
  `Hello ${name}!`
   │      │      │
   │      │      └─ Closing backtick
   │      └─ Variable embedded
   └─ Opening backtick

  Result: "Hello Alex!"
```

## Visual 3 — String Methods Chain

```
  "  HELLO world  "
       │
       ├─ .trim()     → "HELLO world"
       ├─ .toLowerCase() → "hello world"
       └─ .split(" ")   → ["hello", "world"]
```

## Visual 4 — split() and join()

```
  "apple,banana,cherry"
        .split(",")
        ↓
  ["apple", "banana", "cherry"]

  ["a", "b", "c"]
        .join("-")
        ↓
  "a-b-c"
```

## Visual 5 — AI Text Processing Flow

```
  User Input
      ↓
  .trim().toLowerCase()
      ↓
  .includes(keyword)?
      ↓
  Yes → Categorize
  No  → Skip
```
