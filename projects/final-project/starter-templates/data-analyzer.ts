/**
 * Final Project - Starter: Data Analyzer
 * Stats, trends, JSON
 */

const data: number[] = [10, 20, 30, 40, 50];
const sum = data.reduce((a, b) => a + b, 0);
const avg = sum / data.length;
const min = Math.min(...data);
const max = Math.max(...data);

console.log("Data:", data);
console.log("Sum:", sum, "| Avg:", avg, "| Min:", min, "| Max:", max);

let up = 0;
for (let i = 1; i < data.length; i++) {
  if (data[i] > data[i - 1]) up++;
}
console.log("Trend:", up > data.length / 2 ? "increasing" : "mixed");
