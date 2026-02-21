/**
 * Chapter 12 - Example 4: Sort and Analyze
 *
 * Sort data and compute simple statistics. Data science basics!
 */

import * as fs from "fs";

const dataPath = __dirname + "/../data/students.csv";

try {
  const content = fs.readFileSync(dataPath, "utf-8");
  const lines = content.split("\n").filter((l) => l.trim());
  const rows = lines.slice(1).map((line) => line.split(","));

  interface Student {
    name: string;
    grade: string;
    score: number;
  }

  const students: Student[] = rows.map((r) => ({
    name: r[0]?.trim() ?? "",
    grade: r[1]?.trim() ?? "",
    score: parseFloat(r[2] ?? "0"),
  }));

  // Sort by score descending
  const byScore = [...students].sort((a, b) => b.score - a.score);

  // Compute average
  const total = students.reduce((sum, s) => sum + s.score, 0);
  const avg = students.length > 0 ? total / students.length : 0;

  console.log("--- Sort and Analyze ---\n");
  console.log(`Students: ${students.length}`);
  console.log(`Average score: ${avg.toFixed(1)}`);
  console.log("\nTop 5 by score:");
  for (const s of byScore.slice(0, 5)) {
    console.log(`  ${s.name}: ${s.score}`);
  }
} catch {
  console.log("Could not load students.csv.");
}
