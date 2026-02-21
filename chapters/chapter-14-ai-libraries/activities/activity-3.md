# Activity 3: Data Processing Pipeline 📊

## Your Mission

Build a **Data Processing Pipeline** that:
1. Takes JSON input (as a string)
2. Parses it
3. Transforms/filters the data
4. Outputs formatted results (and optionally JSON)

## What You'll Practice

- `JSON.parse()` and `JSON.stringify()`
- Looping over arrays of objects
- Filtering and mapping data
- Building a multi-step pipeline

## Steps

### Step 1: Define Input Format

Use this sample JSON (or similar):

```json
{
  "products": [
    {"name": "Widget A", "price": 10, "category": "tools"},
    {"name": "Gadget B", "price": 25, "category": "electronics"},
    {"name": "Tool C", "price": 15, "category": "tools"}
  ]
}
```

### Step 2: Parse and Validate

```typescript
const jsonString = `{"products": [...]}`;
let data;
try {
  data = JSON.parse(jsonString);
} catch (e) {
  console.log("Invalid JSON!");
  process.exit(1);
}
```

### Step 3: Transform Data

- **Filter**: Only products with price > 12
- **Map**: Add a `formatted` field: "Name - $XX"
- **Reduce**: Calculate total price of filtered items

### Step 4: Output Results

- Print a summary (count, total, list of names)
- Optionally export filtered data as JSON with `JSON.stringify(data, null, 2)`

### Example Output

```
Loaded 3 products
After filter (price > 12): 2 products
- Gadget B - $25
- Tool C - $15
Total: $40
```

## Challenge Extensions

- Add a second transform: sort by price (low to high)
- Support multiple categories: filter by category
- Read from a file (use `fs.readFileSync` if you've learned it)

## Hints

- `data.products.filter(p => p.price > 12)`
- `data.products.map(p => ({ ...p, formatted: `${p.name} - $${p.price}` }))`
- `filtered.reduce((sum, p) => sum + p.price, 0)`

## Success Checklist

- [ ] Parses JSON without crashing on invalid input
- [ ] Filter works correctly
- [ ] Map adds the formatted string
- [ ] Reduce computes correct total
- [ ] Output is readable and accurate
