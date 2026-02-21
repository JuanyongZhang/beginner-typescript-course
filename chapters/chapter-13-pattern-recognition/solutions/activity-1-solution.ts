/**
 * Chapter 13 - Activity 1 Solution: Trend Detector
 */

function detectTrend(numbers: number[]): string {
  if (numbers.length < 2) return "stable";

  let upCount: number = 0;
  let downCount: number = 0;

  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > numbers[i - 1]) {
      upCount++;
    } else if (numbers[i] < numbers[i - 1]) {
      downCount++;
    }
  }

  if (upCount > downCount) return "increasing";
  if (downCount > upCount) return "decreasing";
  return "stable";
}

// Test
console.log(detectTrend([1, 2, 3, 4, 5]));      // "increasing"
console.log(detectTrend([100, 90, 80, 70]));   // "decreasing"
console.log(detectTrend([5, 5, 5, 5]));        // "stable"
console.log(detectTrend([1, 3, 2, 4, 3]));     // "stable"
