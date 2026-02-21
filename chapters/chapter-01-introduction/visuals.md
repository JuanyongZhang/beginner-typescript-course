# Chapter 1 Visuals: Introduction to TypeScript & AI

## Visual 1 — How AI Works

```mermaid
graph LR
    A[📊 Data<br/>Training Examples] --> B[🧠 AI Model<br/>Learns Patterns]
    B --> C[🎯 Predictions<br/>Smart Decisions]

    style A fill:#e1f5ff
    style B fill:#fff4e1
    style C fill:#e1ffe1
```

**Example: YouTube Recommendations**
1. **Data**: Your watch history, likes, time spent
2. **AI Model**: Learns what videos you enjoy
3. **Predictions**: Suggests videos you'll probably like

---

## Visual 2 — Anatomy of console.log

```
       console  .  log  (  "Hello"  )
          │       │   │    │    │
          │       │   │    │    └─ Closing quote
          │       │   │    └─ Your message (string)
          │       │   └─ Opening quote & parenthesis
          │       └─ Method: displays to console
          └─ Object: the console (terminal output)
```

---

## Visual 3 — TypeScript in the AI Stack

```
┌─────────────────────────────────────────┐
│       AI Web Application (ChatGPT UI)   │
├─────────────────────────────────────────┤
│  TypeScript Code (UI Logic & Types)     │
├─────────────────────────────────────────┤
│  JavaScript (Compiled Output)           │
├─────────────────────────────────────────┤
│  Node.js / Browser (Runtime)            │
└─────────────────────────────────────────┘
```

---

## Visual 4 — Comment Types in TypeScript

```
// Single-line comment - everything after // is ignored

/*
   Multi-line comment
   Can span multiple lines
   Everything between /* and */ is ignored
*/

console.log("This runs!");  // Inline comment
```

---

## Visual 5 — From TypeScript to Output

```
  hello.ts                    Run: ts-node hello.ts
  ┌─────────────────┐         ┌─────────────────┐
  │ console.log(    │   -->   │ Hello, AI!     │
  │   "Hello, AI!"  │         │                 │
  │ );              │         └─────────────────┘
  └─────────────────┘              (Terminal output)
```

---

## Visual 6 — Common Mistakes Quick Reference

```
✅ Correct                    ❌ Wrong
─────────────────────────────────────────────────
console.log("Hi")             console.log(Hi)       // Missing quotes
console.log("Hi")             console.log("Hi')    // Mismatched quotes
console.log("Hi")             console.lg("Hi")     // Typo: lg vs log
console.log("Hi")             console.log "Hi"     // Missing ()
```
