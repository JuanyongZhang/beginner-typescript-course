# Chapter 4: Strings and Text - Teaching Computers to Read

## 🎯 Learning Objectives

1. Create and manipulate strings using methods
2. Use **template literals** to combine text and variables
3. Slice strings and use `.length`
4. Apply string operations to real AI text processing tasks

**Time Estimate**: 45-60 minutes

---

## 💡 Did You Know?

💬 **ChatGPT processes strings** — every word you type becomes a string, gets processed, and the reply is a string sent back!

🚫 **Spam filters** check strings for suspicious words like "FREE!!!" or "Click here" and block them.

📱 **Autocorrect** works by comparing your typed string to a dictionary of correct strings.

---

## 📝 What is a String?

A string is any text wrapped in quotes:

```typescript
const message: string = "Hello, World!";
const name: string = 'Alex';           // single quotes work too
const greeting: string = `Hi!`;        // backticks for template literals
const empty: string = "";              // empty string is valid
```

Strings store text — letters, numbers, symbols, spaces, emojis.

---

## 🛠️ String Methods (AI Text Tools)

Use dot notation: `string.method()`

```typescript
const text = "  Hello, World!  ";

// Case methods
console.log(text.toUpperCase());   // HELLO, WORLD!
console.log(text.toLowerCase());   // hello, world!

// Cleaning
console.log(text.trim());          // "Hello, World!" (removes spaces)
console.log(text.trimStart());     // "Hello, World!  "
console.log(text.trimEnd());       // "  Hello, World!"

// Search and replace
console.log(text.replace("World", "TypeScript"));  // "  Hello, TypeScript!  "
console.log(text.includes("World"));   // true
console.log("hello".startsWith("he"));  // true
console.log("hello".endsWith("lo"));    // true

// Split
const words = "apple,banana,cherry";
console.log(words.split(","));     // ["apple", "banana", "cherry"]
```

---

## 📏 String Length

```typescript
const name = "Alex";
console.log(name.length);          // 4

const message = "Hello, World!";
console.log(message.length);       // 13 (spaces and ! count!)
```

---

## ✂️ String Slicing

Access characters or sections:

```typescript
const text = "ChatGPT";
//            0123456   (index positions)

console.log(text[0]);       // C
console.log(text[4]);       // G
console.log(text.slice(0, 4));   // "Chat"
console.log(text.slice(4));      // "GPT"
console.log(text.slice(-1));     // "T" (last character)
```

---

## 🎨 Template Literals — The Best Way!

Use backticks `` ` `` and `${variable}`:

```typescript
const name = "Jordan";
const score = 9500;
const level = 5;

console.log(`Hello ${name}! Score: ${score}`);
console.log(`You're on level ${level}. Keep going, ${name}!`);

// Math inside:
const items = 3;
const price = 4.99;
console.log(`Total: $${(items * price).toFixed(2)}`);  // Total: $14.97
```

---

## 🤖 AI Text Processing: Spam Detector

```typescript
const message = "CONGRATULATIONS! You've WON a FREE iPhone! Click HERE now!";
const cleaned = message.toLowerCase().trim();

const spamWords = ["free", "won", "congratulations", "click", "prize"];
let spamCount = 0;
for (const word of spamWords) {
  if (cleaned.includes(word)) spamCount++;
}

const spamScore = spamCount / spamWords.length;
console.log(`Spam score: ${(spamScore * 100).toFixed(0)}%`);
if (spamScore > 0.5) console.log("🚫 SPAM DETECTED!");
else console.log("✅ Looks clean!");
```

---

## 📝 Chapter Summary

| Method | What it does | Example |
|--------|-------------|---------|
| `.toUpperCase()` | ALL CAPS | `"hi".toUpperCase()` → `"HI"` |
| `.toLowerCase()` | lowercase | `"HI".toLowerCase()` → `"hi"` |
| `.trim()` | remove spaces | `" hi ".trim()` → `"hi"` |
| `.replace(a,b)` | swap text | `"hi".replace("h","H")` → `"Hi"` |
| `.split(x)` | split into array | `"a,b".split(",")` → `["a","b"]` |
| `.includes(x)` | contains? | `"hello".includes("ell")` → `true` |
| `.length` | character count | `"hello".length` → `5` |
| `.slice(i,j)` | extract part | `"hello".slice(0,3)` → `"hel"` |
| `` `Hi ${x}` `` | template literal | Embeds variables |

---

*Keep practicing! More chapters coming soon.*
