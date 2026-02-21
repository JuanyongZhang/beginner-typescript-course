/**
 * Chapter 12 - Activity 1 Solution: CSV Data Reader
 */

import * as fs from "fs";

const path = __dirname + "/../data/movies.csv";
const content = fs.readFileSync(path, "utf-8");
const lines = content.split("\n").filter((l) => l.trim());

const headers = lines[0].split(",");
console.log("Headers:", headers);

const rows = lines.slice(1);
console.log("\nTotal rows:", rows.length);

console.log("\nFirst 3 rows:");
rows.slice(0, 3).forEach((line, i) => {
  const [title, genre, rating] = line.split(",");
  console.log(`  ${i + 1}. ${title} - ${genre} (${rating})`);
});

const ratings = rows
  .map((r) => parseFloat(r.split(",")[2] ?? "0"))
  .filter((n) => !isNaN(n));
const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length;
console.log("\nAverage rating:", avg.toFixed(1));
