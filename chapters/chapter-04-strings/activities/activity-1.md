# Activity 1: Username Generator

## Goal
Build an AI-style username generator using string operations.

## Instructions
Create `username_gen.ts`:

1. Start with:
   - `firstName = "Alex"`
   - `lastName = "Smith"`
   - `birthYear = 2011`
   - `favoriteNumber = 7`

2. Generate 4 different username styles:
   - Style 1: FirstLast + year (e.g., "AlexSmith2011")
   - Style 2: First 3 letters of first + last name + number (e.g., "AleSmith7")
   - Style 3: Reversed first name + year (e.g., "xelA2011")
   - Style 4: Lowercase first_last (e.g., "alex_smith")

## Hints
- Use `firstName.slice(0, 3)` for first 3 characters
- Use `firstName.split("").reverse().join("")` to reverse
- Use `.toLowerCase()` for lowercase
- Use `String(birthYear)` to convert number for joining

## Expected Output
```
=== USERNAME OPTIONS ===
Option 1: AlexSmith2011
Option 2: AleSmith7
Option 3: xelA2011
Option 4: alex_smith
```
