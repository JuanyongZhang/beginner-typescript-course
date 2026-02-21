# Data Structures Cheat Sheet

## Arrays

```typescript
const arr: number[] = [1, 2, 3];
arr.push(4);           // add at end
arr.pop();             // remove from end
arr.length;            // 3
arr[0];                // 1
arr.includes(2);       // true
arr.indexOf(3);        // 2
arr.map(x => x * 2);   // [2, 4, 6]
arr.filter(x => x > 1); // [2, 3]
arr.reduce((a,b) => a+b, 0);  // 6
```

## Objects

```typescript
const obj = { name: "Alex", age: 12 };
obj.name;              // "Alex"
obj["age"];            // 12
Object.keys(obj);      // ["name", "age"]
```

## Map

```typescript
const m = new Map<string, number>();
m.set("a", 1);
m.get("a");            // 1
m.has("a");            // true
m.delete("a");
for (const [k, v] of m) { }
```

## Set (unique values)

```typescript
const s = new Set([1, 2, 2, 3]);
s.size;                // 3
s.add(4);
s.has(2);              // true
Array.from(s);         // [1, 2, 3, 4]
```
