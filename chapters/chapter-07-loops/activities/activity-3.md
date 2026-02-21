# Activity 3: AI Training Simulator 🧠

## Your Mission

Build a simple AI training simulator that shows "accuracy" improving over multiple epochs. Let the user choose how many epochs to run, and display a visual progress bar each round!

## What You'll Practice

- for loops for fixed iterations
- Updating variables inside a loop
- Simple "simulation" logic
- Formatted output (progress bars, percentages)

## Steps

### Step 1: Get Number of Epochs

Ask: "How many training epochs? (e.g., 10)" and convert to number. Epoch = one full pass through the "training data."

### Step 2: Initialize Variables

- `accuracy`: start at 0.2 or 0.3 (20-30% - "AI doesn't know much yet")
- `learningRate`: e.g., 0.1 or 0.15 (how fast it "learns" each round)

### Step 3: Loop Through Epochs

`for (let epoch = 1; epoch <= epochs; epoch++)`

### Step 4: Update Accuracy Each Epoch

Simulate improvement: `accuracy = accuracy + learningRate * (1 - accuracy)` or similar.
Use `Math.min(0.95, ...)` so it doesn't go over 95% (realistic!).

### Step 5: Display Progress

Each epoch, show:
- Epoch number
- A simple progress bar: `█` for filled, `░` for empty. Length based on accuracy.
- Percentage: `(accuracy * 100).toFixed(0) + '%'`

Example: `Epoch 3: [██████████░░░░░░░░░░] 50%`

### Step 6: Final Message

After the loop: "Training complete! Final accuracy: X%"

## Example Output

```
How many training epochs? 5
Epoch 1: [████░░░░░░░░░░░░░░░░] 20%
Epoch 2: [████████░░░░░░░░░░░░] 40%
Epoch 3: [████████████░░░░░░░░] 60%
Epoch 4: [████████████████░░░░] 80%
Epoch 5: [██████████████████░░] 90%
Training complete! Final accuracy: 90%
```

## Challenge Extensions

- Add random "noise" - sometimes accuracy drops slightly (realistic!)
- Let user set starting accuracy and learning rate
- Add a "validation" accuracy that improves differently
- Simulate "overfitting" - accuracy plateaus or drops after many epochs

## Hints

- Progress bar: `'█'.repeat(Math.round(accuracy * 20)) + '░'.repeat(20 - ...)`
- Formula: `accuracy = Math.min(0.95, accuracy + 0.15 * (1 - accuracy))`
- Each epoch, accuracy moves toward 1.0 (100%) but we cap it

## Success Checklist

- [ ] Gets epochs from user
- [ ] Loops correct number of times
- [ ] Accuracy increases each epoch
- [ ] Progress bar reflects accuracy
- [ ] Final summary displayed
- [ ] Doesn't exceed ~95% (capped)
