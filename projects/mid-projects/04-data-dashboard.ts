/**
 * Mid-Project 4: Data Dashboard
 * Load data, show stats, detect trends.
 */

const salesData: number[] = [100, 120, 115, 140, 155, 160, 148];

function stats(nums: number[]): void {
  const sum = nums.reduce((a, b) => a + b, 0);
  const avg = sum / nums.length;
  const min = Math.min(...nums);
  const max = Math.max(...nums);
  console.log("=== Data Dashboard ===");
  console.log("Count:", nums.length);
  console.log("Sum:", sum);
  console.log("Average:", avg.toFixed(1));
  console.log("Min:", min, "| Max:", max);
}

function trend(nums: number[]): string {
  if (nums.length < 2) return "unknown";
  let up = 0, down = 0;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > nums[i - 1]) up++;
    else if (nums[i] < nums[i - 1]) down++;
  }
  if (up > down) return "increasing 📈";
  if (down > up) return "decreasing 📉";
  return "stable ➡️";
}

stats(salesData);
console.log("Trend:", trend(salesData));
