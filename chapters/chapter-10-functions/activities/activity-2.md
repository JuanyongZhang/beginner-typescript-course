# Activity 2: Math Helper Functions ➗

## 🎯 Goal

Build a set of math helper functions using arrow functions. AI does lots of math - these are building blocks!

## 📋 Requirements

1. Create `square(x: number): number` - returns x² (use arrow function).

2. Create `cube(x: number): number` - returns x³.

3. Create `average(a: number, b: number): number` - returns the average of two numbers.

4. Create `clamp(value: number, min: number, max: number): number` - returns value, but if it's below min return min, if above max return max. (AI often "clamps" values to a range!)

5. Create `sum(...numbers: number[]): number` - use rest parameters to sum any number of arguments. Test with `sum(1, 2, 3, 4, 5)`.

6. Call each function with sample inputs and print results.

## 💡 Hints

- Arrow: `const square = (x: number): number => x * x;`
- Rest: `function sum(...numbers: number[]): number { ... }`
- Clamp: `if (value < min) return min; if (value > max) return max; return value;`

## ✅ Success Criteria

- [ ] All functions use correct types
- [ ] sum() works with rest parameters
- [ ] clamp() handles edge cases
- [ ] Code runs without errors

## 🤖 AI Connection

AI uses clamp to keep scores in 0-1, or ratings in 1-5. Average and sum are used in aggregating predictions. These tiny functions are everywhere in ML code!
