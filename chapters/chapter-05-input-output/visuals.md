# Chapter 5 Visuals: Input and Output Flow

## 1. Input-Output Flow Diagram

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   USER      │      │   PROGRAM   │      │   OUTPUT   │
│   TYPES     │ ──►  │  PROCESSES  │ ──► │  DISPLAYS  │
│   INPUT     │      │   & LOGIC   │      │   RESULT   │
└─────────────┘      └─────────────┘      └─────────────┘
      │                     │                    │
   "Hello"              if/else logic         "Hi there!"
   "Alex"               string ops            "Nice to meet you, Alex!"
```

---

## 2. Readline Flow (Mermaid)

```mermaid
flowchart TD
    A[Start Program] --> B[Create readline interface]
    B --> C[Call rl.question]
    C --> D[User types and presses Enter]
    D --> E[Callback function runs]
    E --> F[Process the answer]
    F --> G{Need more input?}
    G -->|Yes| C
    G -->|No| H[Call rl.close]
    H --> I[Program ends]
```

---

## 3. Chatbot Conversation Flow

```
USER                    BOT
  │                      │
  │  "Hello"             │
  │ ─────────────────►  │
  │                      │  Check: contains "hello"?
  │                      │  Yes → Pick greeting response
  │  "Hello there!"      │
  │  ◄─────────────────  │
  │                      │
  │  "What's your name?" │
  │ ─────────────────►  │
  │                      │  Check: contains "name"?
  │                      │  Yes → Pick name response
  │  "I'm Bot-Bot!"      │
  │  ◄─────────────────  │
  │                      │
```

---

## 4. Template Literal Visual

```
Template Literal: `Hello ${name}!`
                       │
                       └── Expression: variable "name" with value "Alex"
                       
Result: "Hello Alex!"
```

---

## 5. Nested Question Flow

```
rl.question("Q1? ", (answer1) => {
    // We have answer1 now
    rl.question("Q2? ", (answer2) => {
        // We have BOTH answer1 and answer2
        console.log(answer1, answer2);
        rl.close();
    });
});

Timeline:
  t0: Show "Q1?"
  t1: User types, presses Enter
  t2: Show "Q2?"
  t3: User types, presses Enter
  t4: Print both, close
```

---

## 6. AI Assistant Command Flow

```
┌──────────────────────────────────────────────────────────┐
│                    AI ASSISTANT FLOW                      │
├──────────────────────────────────────────────────────────┤
│                                                           │
│   LISTEN          UNDERSTAND         ACT          RESPOND │
│   (input)         (process)        (do task)     (output) │
│                                                           │
│   "time"    →    Parse cmd    →   Get date   →  "3:45 PM" │
│   "help"    →    Parse cmd    →   List cmds  →  "time, date..." │
│   "quit"    →    Parse cmd    →   Exit       →  "Goodbye!" │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

---

## 7. Data Type Conversion

```
User types: "42"
     │
     ├── As string: "42" (what readline gives us)
     │
     └── As number: Number("42") → 42
                    Now we can do math: 42 + 8 = 50
```
