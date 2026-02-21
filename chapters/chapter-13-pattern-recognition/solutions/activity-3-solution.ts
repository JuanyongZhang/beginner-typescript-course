/**
 * Chapter 13 - Activity 3 Solution: Prediction Challenge
 */

function predictArithmetic(nums: number[]): number | null {
  if (nums.length < 2) return null;
  const diff: number = nums[1] - nums[0];

  for (let i = 2; i < nums.length; i++) {
    if (nums[i] - nums[i - 1] !== diff) return null;
  }

  return nums[nums.length - 1] + diff;
}

function predictRepeating(nums: number[]): number | null {
  for (let len = 1; len <= Math.floor(nums.length / 2); len++) {
    const pattern: number[] = nums.slice(0, len);
    let valid: boolean = true;

    for (let i = len; i < nums.length; i += len) {
      const chunk: number[] = nums.slice(i, i + len);
      if (chunk.length !== pattern.length || chunk.some((v, j) => v !== pattern[j])) {
        valid = false;
        break;
      }
    }

    if (valid) {
      return pattern[nums.length % len];
    }
  }
  return null;
}

function predictNext(nums: number[]): number | null {
  const arith: number | null = predictArithmetic(nums);
  if (arith !== null) return arith;

  return predictRepeating(nums);
}

// Test
console.log(predictNext([2, 4, 6, 8]));             // 10
console.log(predictNext([1, 2, 3, 1, 2, 3, 1, 2])); // 3
console.log(predictNext([5, 10, 15, 20]));          // 25
console.log(predictNext([1, 1, 1, 1]));             // 1 (arithmetic, diff=0)
console.log(predictNext([7, 3, 7, 3]));             // 7 (repeating)
