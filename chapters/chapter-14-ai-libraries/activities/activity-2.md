# Activity 2: Date Calculator 📅

## Your Mission

Build a **Date Calculator** that:
1. Calculates someone's age from their birthday
2. Counts days until a future event
3. Shows the difference between two dates in days

## What You'll Practice

- Creating `Date` objects
- Using `getTime()`, `getFullYear()`, `getMonth()`, `getDate()`
- Date arithmetic (milliseconds → days)
- Handling month indexing (0-11!)

## Steps

### Step 1: Age Calculator

```typescript
function calculateAge(birthYear: number, birthMonth: number, birthDay: number): number {
  const birth = new Date(birthYear, birthMonth - 1, birthDay);  // month: 0-11
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  // Adjust if birthday hasn't happened this year yet
  if (today.getMonth() < birth.getMonth() ||
      (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}
```

### Step 2: Days Until Event

```typescript
function daysUntil(year: number, month: number, day: number): number {
  const event = new Date(year, month - 1, day);
  const now = new Date();
  const ms = event.getTime() - now.getTime();
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}
```

### Step 3: Days Between Two Dates

```typescript
function daysBetween(
  y1: number, m1: number, d1: number,
  y2: number, m2: number, d2: number
): number {
  const date1 = new Date(y1, m1 - 1, d1);
  const date2 = new Date(y2, m2 - 1, d2);
  const ms = Math.abs(date2.getTime() - date1.getTime());
  return Math.floor(ms / (1000 * 60 * 60 * 24));
}
```

### Step 4: Test and Display

```typescript
console.log("Age:", calculateAge(2012, 6, 15));
console.log("Days until Christmas:", daysUntil(2025, 12, 25));
console.log("Days between Jan 1 and Jun 21:", daysBetween(2025, 1, 1, 2025, 6, 21));
```

## Challenge Extensions

- Add "weeks and days" format: "3 weeks and 4 days until..."
- Handle past events (return negative days or "already passed")
- Create a "countdown" that shows years, months, days for big events

## Hints

- Month in `Date` is 0-indexed: January = 0, December = 11
- 1 day = 1000 × 60 × 60 × 24 milliseconds
- Use `Math.ceil` for "days until" (round up partial days) and `Math.floor` for "days between"

## Success Checklist

- [ ] Age is correct (handles birthday not yet occurred)
- [ ] Days until future event is correct
- [ ] Days between two dates works for any order
- [ ] Handles month indexing correctly
