# Chapter 15: Visual Aids

## 1. Chatbot Pipeline

```
┌──────────────┐   ┌─────────────────┐   ┌──────────────────┐   ┌─────────────┐
│  User Input  │ → │ Intent Detector │ → │ Response Generator│ → │    Reply    │
│  "Hello!"    │   │   → greeting    │   │ "Hi! How can I   │   │  to user    │
└──────────────┘   └─────────────────┘   │   help?"         │   └─────────────┘
                          │               └──────────────────┘
                          ↓
                   ┌──────────────┐
                   │    Memory    │
                   │ (name, etc.) │
                   └──────────────┘
```

## 2. Intent Flow

```
                    "Hello"
                        │
                        ▼
                 ┌─────────────┐
                 │  greeting?  │──Yes──► greeting
                 └─────────────┘
                        │No
                        ▼
                 ┌─────────────┐
                 │  goodbye?   │──Yes──► goodbye
                 └─────────────┘
                        │No
                        ▼
                 ┌─────────────┐
                 │  question?  │──Yes──► question
                 └─────────────┘
                        │No
                        ▼
                    unknown
```

## 3. Memory Structure

```
ChatbotMemory
├── userName: "Alex"      ← From "My name is Alex"
├── lastIntent: "question"← From last message
└── messageCount: 5       ← How many messages so far
```

## 4. Response Mapping

```
greeting  ──► ["Hi! 👋", "Hello!", "Hey!"]
                 │
                 └── Pick one randomly
goodbye  ──► ["Bye! 👋", "See you!"]
question ──► ["Good question!", "Hmm..."]
unknown  ──► ["Not sure. Try again!"]
```
