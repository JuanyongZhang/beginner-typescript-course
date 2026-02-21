/**
 * Mini-Project 3: Pattern Matcher
 * Find trends and patterns in number sequences.
 */

function findPattern(nums: number[]): string {
  if (nums.length < 2) return "unknown";
  const diffs: number[] = [];
  for (let i = 1; i < nums.length; i++) diffs.push(nums[i] - nums[i - 1]);
  const allSame = diffs.every((d) => d === diffs[0]);
  if (allSame) return `arithmetic (diff=${diffs[0]})`;
  return "no clear pattern";
}

const seq1 = [2, 4, 6, 8];
const seq2 = [1, 3, 2, 4];
console.log(seq1, "→", findPattern(seq1));
console.log(seq2, "→", findPattern(seq2));
