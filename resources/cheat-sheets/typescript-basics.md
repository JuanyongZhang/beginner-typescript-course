# TypeScript Basics Cheat Sheet

## Variables

```typescript
let x: number = 5;       // Can change
const y: string = "hi";  // Cannot change
const z: boolean = true;
```

## Types

| Type | Example |
|------|---------|
| number | 42, 3.14 |
| string | "hello", 'hi', `template` |
| boolean | true, false |
| array | number[], string[] |
| object | { name: "Alex", age: 12 } |

## Template Literals

```typescript
const name = "Alex";
console.log(`Hello ${name}!`);
```

## Console

```typescript
console.log("output");
console.log("value:", x);
```

## Conditionals

```typescript
if (x > 5) { }
else if (x === 5) { }
else { }
```

## Loops

```typescript
for (let i = 0; i < 10; i++) { }
for (const item of arr) { }
while (condition) { }
```

## Functions

```typescript
function add(a: number, b: number): number {
  return a + b;
}
const add = (a: number, b: number): number => a + b;
```

## File Extension

Use `.ts` for TypeScript files. Run with `npx ts-node file.ts`.
