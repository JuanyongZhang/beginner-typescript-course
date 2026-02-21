/**
 * Chapter 13 - Example 1: Find Patterns in Data Sequences
 *
 * Detect patterns in strings and number sequences.
 * AI uses pattern matching for spam detection, autocomplete, and more!
 */

console.log("--- Pattern Finder ---\n");

// === STRING PATTERNS ===
const message: string = "hello hello world hello";
console.log("String:", message);
console.log("Contains 'hello':", message.includes("hello"));
console.log("Count of 'hello':", (message.match(/hello/g) ?? []).length);
console.log("Starts with 'he':", message.startsWith("he"));
console.log("Ends with 'lo':", message.endsWith("lo"));
console.log("");

// === FIND REPEATING PATTERNS ===
function findRepeatingPattern(str: string, patternLen: number): Map<string, number> {
  const counts: Map<string, number> = new Map();

  for (let i = 0; i <= str.length - patternLen; i++) {
    const slice: string = str.slice(i, i + patternLen);
    counts.set(slice, (counts.get(slice) ?? 0) + 1);
  }

  return counts;
}

const dna: string = "AATTGGAATT";
const patterns = findRepeatingPattern(dna, 2);
console.log("2-letter patterns in", dna + ":");
for (const [p, c] of patterns) {
  console.log(`  ${p}: ${c} times`);
}
console.log("");

// === NUMBER SEQUENCE PATTERNS ===
function detectNumberTrend(nums: number[]): string {
  if (nums.length < 2) return "unknown";

  let goingUp: number = 0;
  let goingDown: number = 0;

  for (let i = 1; i < nums.length; i++) {
    if (nums[i] > nums[i - 1]) goingUp++;
    else if (nums[i] < nums[i - 1]) goingDown++;
  }

  if (goingUp > goingDown) return "increasing";
  if (goingDown > goingUp) return "decreasing";
  return "stable";
}

const temps: number[] = [72, 75, 78, 80, 82];
const sales: number[] = [100, 95, 90, 85, 80];
console.log("Temperature trend:", temps, "→", detectNumberTrend(temps));
console.log("Sales trend:", sales, "→", detectNumberTrend(sales));
console.log("");

// === REPEATING SEQUENCE DETECTION ===
function findSequenceRepeat(nums: number[]): string | null {
  for (let len = 1; len <= nums.length / 2; len++) {
    const seq: number[] = nums.slice(0, len);
    let matches: boolean = true;
    for (let i = len; i < nums.length; i += len) {
      const chunk: number[] = nums.slice(i, i + len);
      if (chunk.length !== seq.length || chunk.some((v, j) => v !== seq[j])) {
        matches = false;
        break;
      }
    }
    if (matches) return `[${seq.join(", ")}] repeats`;
  }
  return null;
}

const repeating: number[] = [1, 2, 3, 1, 2, 3, 1, 2, 3];
console.log("Repeating sequence:", repeating);
console.log("Pattern:", findSequenceRepeat(repeating));

/*
 * EXPECTED OUTPUT:
 * --- Pattern Finder ---
 *
 * String: hello hello world hello
 * Contains 'hello': true
 * Count of 'hello': 3
 * Starts with 'he': true
 * Ends with 'lo': true
 *
 * 2-letter patterns in AATTGGAATT:
 *   AA: 2 times
 *   AT: 2 times
 *   TT: 2 times
 *   TG: 1 times
 *   GG: 1 times
 *   GA: 1 times
 *
 * Temperature trend: [72, 75, 78, 80, 82] → increasing
 * Sales trend: [100, 95, 90, 85, 80] → decreasing
 *
 * Repeating sequence: [1, 2, 3, 1, 2, 3, 1, 2, 3]
 * Pattern: [1, 2, 3] repeats
 *
 * AI CONNECTION:
 * DNA analysis, stock trends, and music beat detection all use pattern finding!
 */
