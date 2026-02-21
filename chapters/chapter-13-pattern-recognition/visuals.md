# Chapter 13: Visual Aids

## 1. Pattern Recognition Flow

```
┌─────────────┐     ┌──────────────────┐     ┌─────────────────┐
│   DATA IN   │ ──► │  FIND PATTERNS   │ ──► │ MAKE DECISION   │
│  (numbers,  │     │  (frequency,     │     │ (classify,       │
│   text,     │     │   trends,        │     │  predict,        │
│   sequences)│     │   repetition)    │     │  recommend)      │
└─────────────┘     └──────────────────┘     └─────────────────┘
```

## 2. Features and Labels

```
INPUT (Text): "I love this movie!"
        │
        ▼
FEATURES (what we check):
  • contains "love"  ✓
  • contains "hate"  ✗
  • contains "?"     ✗
        │
        ▼
LABEL: "positive"
```

## 3. Training vs Using

```
TRAINING PHASE:
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│ Example 1:   │     │ Example 2:   │     │ Example 3:   │
│ "love it"    │  +  │ "hate it"    │  +  │ "amazing!"   │  ──► Rules saved
│ → positive   │     │ → negative   │     │ → positive   │
└──────────────┘     └──────────────┘     └──────────────┘

USING PHASE:
┌──────────────┐     ┌──────────────┐
│ New input:   │  +  │ Saved rules  │  ──► "positive"
│ "great film"│     │              │
└──────────────┘     └──────────────┘
```

## 4. Frequency Analysis (Word Count)

```
Input: ["apple", "banana", "apple", "apple", "cherry"]

        apple ████████ 3
       banana ██ 1
       cherry ██ 1
```

## 5. K-Nearest-Neighbors Visual

```
        • (apple)
      •   •
    •       ◉  ← New point (2, 1)
  •           •
• (orange)     • (apple)

  K=3: Look at 3 nearest
  → 3 apples, 0 oranges
  → Predict: APPLE
```

## 6. Trend Detection

```
INCREASING:     DECREASING:     STABLE:
   📈              📉              ➡️
   /                 \              ___
  /                   \            _____
 /                     \          _______
```

## 7. Classification Decision Tree (Conceptual)

```
                  "Does it contain 'love'?"
                    /              \
                  YES               NO
                   │                 │
             "positive"    "Does it contain 'hate'?"
                                /           \
                              YES            NO
                               │              │
                         "negative"     "neutral"
```
