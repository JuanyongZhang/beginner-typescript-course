# Functions Cheat Sheet

## Declaring

```typescript
function add(a: number, b: number): number {
  return a + b;
}

const add = (a: number, b: number): number => a + b;
```

## Parameters

```typescript
function greet(name: string, age?: number) {
  // age is optional
}
function many(...args: number[]) {
  // args is array of all extra params
}
```

## Arrow Functions

```typescript
const double = (x: number) => x * 2;
const sum = (a: number, b: number) => { return a + b; };
arr.map(x => x + 1);
arr.filter(x => x > 0);
arr.reduce((acc, x) => acc + x, 0);
```

## Return Types

```typescript
function nothing(): void {
  console.log("no return");
}
function maybe(): string | null {
  return Math.random() > 0.5 ? "yes" : null;
}
```
