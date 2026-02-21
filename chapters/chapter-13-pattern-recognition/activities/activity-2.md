# Activity 2: Text Classifier 📝

## Your Mission

Build a **Text Classifier** that sorts messages into categories. Your classifier should recognize:
- **Greetings** (hello, hi, hey, bye)
- **Questions** (what, how, why, when, where, ?)
- **Complaints** (bad, terrible, awful, hate, slow)
- **Compliments** (great, amazing, love, awesome, best)

## What You'll Practice

- Using `includes()` and `toLowerCase()` for pattern matching
- Organizing rules with Maps or objects
- Returning multiple possible labels
- Building a reusable classifier function

## Steps

### Step 1: Define Your Categories

Create a structure that maps category names to keyword lists:

```typescript
const rules: Map<string, string[]> = new Map([
  ["greeting", ["hello", "hi", "hey", "bye"]],
  ["question", ["what", "how", "why", "when", "where", "?"]],
  // Add complaint and compliment categories...
]);
```

### Step 2: Write the Classify Function

```typescript
function classify(text: string): string[] {
  const lower = text.toLowerCase();
  const labels: string[] = [];
  // Loop through rules, add matching categories to labels
  return labels.length > 0 ? labels : ["unknown"];
}
```

### Step 3: Test With Sample Messages

```typescript
console.log(classify("Hello, how are you?"));     // ["greeting", "question"]
console.log(classify("This service is terrible")); // ["complaint"]
console.log(classify("I love your app!"));         // ["compliment"]
console.log(classify("The sky is blue."));         // ["unknown"]
```

### Step 4: Handle Edge Cases

- Empty string → `["unknown"]`
- Message with no matches → `["unknown"]`
- Message matching multiple → return all matches

## Challenge Extensions

- Add a **priority** so only the "best" match is returned
- Add a **confidence score** (e.g., "2/4 keywords matched")
- Create a new category like **request** (please, could you, can you)

## Hints

- Use `lower.includes(keyword)` to check each keyword
- Avoid duplicate labels: use `if (!labels.includes(category))`
- You can loop `for (const [category, keywords] of rules)`

## Success Checklist

- [ ] All four categories are recognized
- [ ] Multi-label messages work (greeting + question)
- [ ] Unknown messages return `["unknown"]`
- [ ] Case-insensitive (HELLO = hello)
