# Chapter 2 Visuals: Variables and Data Types

## Visual 1 — Variables as Labeled Boxes

```
COMPUTER MEMORY
  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐
  │  name         │  │  age          │  │  rating       │
  │   "Alex"      │  │      13       │  │     4.7       │
  │   (string)    │  │   (number)     │  │   (number)    │
  └───────────────┘  └───────────────┘  └───────────────┘
  ┌───────────────┐
  │  isPremium    │
  │     true      │
  │  (boolean)    │
  └───────────────┘
```

## Visual 2 — Data Types Tree

```
TypeScript Data Types
├── number (42, 3.14, -5)
├── string ("hello", 'hi', `template`)
└── boolean (true, false)
```

## Visual 3 — const vs let

```
const name = "Alex";     →  Value NEVER changes
let score = 100;         →  Value CAN change
score = 150;             →  OK with let!
name = "Jordan";         →  ERROR with const!
```

## Visual 4 — Type Conversion

```
"42" (string) ─── Number() ──→  42 (number)   ✅ math works
42  (number) ─── String() ──→ "42" (string)   ✅ join text
"4.9" ── parseFloat() ──→ 4.9 (number)
```

## Visual 5 — Template Literals

```
Old: "Hello " + name + "!"        →  Hello Alex!
New: `Hello ${name}!`             →  Hello Alex!

Math: `Score: ${score + 10}`      →  Score: 110
```
