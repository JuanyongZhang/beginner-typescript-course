# File I/O & CSV Reference

## Node.js File Reading (sync)

```typescript
import * as fs from "fs";
const content = fs.readFileSync("data.csv", "utf-8");
const lines = content.split("\n");
```

## Parse CSV (simple)

```typescript
function parseCSV(text: string): string[][] {
  return text.split("\n").map(line => line.split(","));
}
const rows = parseCSV(content);
const headers = rows[0];
const data = rows.slice(1);
```

## JSON

```typescript
const obj = JSON.parse(jsonString);
const str = JSON.stringify(obj);
const pretty = JSON.stringify(obj, null, 2);
```

## Path

```typescript
import * as path from "path";
path.join(__dirname, "data", "file.json");
```
