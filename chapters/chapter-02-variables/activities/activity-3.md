# Activity 3: Data Type Challenge

## Objective
Practice type conversion and mixing types correctly!

## Instructions

1. Create a file called `data_type_challenge.ts`

2. Start with these variables:
   - `scoreText = "1500"` (string)
   - `bonusPoints = 250` (number)
   - `level = 3` (number)

3. Convert `scoreText` to a number and add it to `bonusPoints`
   - Store the result in a variable
   - Display: "Total score: [result]"

4. Create a message that combines text and numbers using template literals
   - "You are on level X with a total of Y points"

5. Try this: What happens if you do `"10" + 5`? What about `Number("10") + 5`?
   - Log both and explain the difference!

## Example Output

```
Total score: 1750
You are on level 3 with a total of 1750 points

String + number: 105 (concatenation!)
Number + number: 15 (addition!)
```

## Requirements

- [ ] Use Number() or parseInt() for conversion
- [ ] Use template literals
- [ ] Demonstrate the "10" + 5 vs Number("10") + 5 difference

## Bonus Challenges

- [ ] Use parseFloat for a decimal like "19.99"
- [ ] Convert a number back to string with String()

## Time Estimate
15 minutes

## Solution
Check `solutions/activity-3-solution.ts`!
