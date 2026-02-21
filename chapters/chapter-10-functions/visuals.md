# Chapter 10 Visuals: Functions

## 1. Function as a Machine

```
     INPUT              FUNCTION              OUTPUT
  ┌─────────┐        ┌─────────────┐       ┌─────────┐
  │ name:   │   →    │   greet()   │   →   │ "Hello, │
  │ "Alex"  │        │  Process    │       │  Alex!" │
  └─────────┘        └─────────────┘       └─────────┘
```

## 2. Function Declaration vs Arrow

```
DECLARATION:
function add(a: number, b: number): number {
  return a + b;
}

ARROW:
const add = (a: number, b: number): number => a + b;
```

## 3. Default Parameter Flow

```
greetTime("Alex")
         │
         ▼
  timeOfDay not provided
         │
         ▼
  Use default: "day"
         │
         ▼
  Return "Good day, Alex!"
```

## 4. Rest Parameters

```
sum(1, 2, 3, 4, 5)
     │
     ▼
  ...numbers = [1, 2, 3, 4, 5]
     │
     ▼
  Loop and add → 15
```

## 5. AI Component Structure

```
┌──────────────────────────────────────┐
│  AI System                           │
│  ┌────────────┐ ┌────────────┐       │
│  │ predict()  │ │ classify() │       │
│  └────────────┘ └────────────┘       │
│  ┌────────────┐ ┌────────────┐       │
│  │  score()   │ │  format()  │       │
│  └────────────┘ └────────────┘       │
└──────────────────────────────────────┘
   Each function = one component
```

## 6. Classification Flowchart

```
     Input Text
          │
          ▼
   Check keywords
          │
    ┌─────┴─────┐
    │           │
 positive?   negative?
    │           │
    ▼           ▼
  "😊"        "😢"
    │           │
    └─────┬─────┘
          │
      neither
          │
          ▼
        "😐"
```
