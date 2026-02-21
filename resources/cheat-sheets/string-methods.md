# String Methods Cheat Sheet

## Common Methods

| Method | Example | Returns |
|--------|---------|---------|
| length | `"hi".length` | 2 |
| toLowerCase() | `"Hi".toLowerCase()` | "hi" |
| toUpperCase() | `"hi".toUpperCase()` | "HI" |
| trim() | `"  hi  ".trim()` | "hi" |
| includes(s) | `"hello".includes("ell")` | true |
| startsWith(s) | `"hello".startsWith("he")` | true |
| endsWith(s) | `"hello".endsWith("lo")` | true |
| indexOf(s) | `"hello".indexOf("l")` | 2 |
| slice(i,j) | `"hello".slice(1,4)` | "ell" |
| split(delim) | `"a,b,c".split(",")` | ["a","b","c"] |
| replace(a,b) | `"hi".replace("i","o")` | "ho" |

## Pattern Matching for AI

```typescript
const text = "I love AI!";
text.includes("love");      // true
text.toLowerCase().includes("love");  // case-insensitive
text.match(/\w+/g);         // ["I", "love", "AI"] - regex words
```
