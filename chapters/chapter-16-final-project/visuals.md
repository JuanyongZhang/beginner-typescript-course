# Chapter 16: Visual Aids

## 1. Project Roadmap

```
Phase 1: Plan (30 min)     Phase 2: Build (2-3 hr)    Phase 3: Polish (1 hr)   Phase 4: Present (30 min)
     │                            │                          │                         │
     ▼                            ▼                          ▼                         ▼
Choose type              Implement features           Add help, errors         README, demo,
List features            Test each one                Format output           share!
Sketch flow              Fix bugs                     Emoji, UX
Data needs
```

## 2. Feature Breakdown

```
Personal Assistant
├── Chat (intent + response)
├── Reminders (array + add/list)
├── Recommendations (Map + random pick)
└── Memory (userName, lastIntent)
```

## 3. User Flow

```
Start
  │
  ▼
Show menu / prompt
  │
  ▼
User types input
  │
  ▼
Parse → Intent
  │
  ▼
Generate response
  │
  ▼
Display
  │
  ├── "bye"? → Exit
  └── else   → Loop back to prompt
```
