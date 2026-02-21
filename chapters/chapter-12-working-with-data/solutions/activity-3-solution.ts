/**
 * Chapter 12 - Activity 3 Solution: Mini Data Dashboard
 */

import * as fs from "fs";

const base = __dirname + "/../data";

function loadCSV(path: string): string[][] {
  const content = fs.readFileSync(path, "utf-8");
  return content
    .split("\n")
    .filter((l) => l.trim())
    .map((l) => l.split(","));
}

const movieRows = loadCSV(base + "/movies.csv").slice(1);
const studentRows = loadCSV(base + "/students.csv").slice(1);
const weatherRows = loadCSV(base + "/weather.csv").slice(1);

const movieRatings = movieRows.map((r) => parseFloat(r[2] ?? "0")).filter((n) => !isNaN(n));
const studentScores = studentRows.map((r) => parseFloat(r[2] ?? "0")).filter((n) => !isNaN(n));
const temps = weatherRows.map((r) => parseFloat(r[1] ?? "0")).filter((n) => !isNaN(n));
const sunnyDays = weatherRows.filter((r) => (r[2] ?? "").toLowerCase().includes("sunny")).length;

const avg = (arr: number[]) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0);

const topMovies = movieRows
  .map((r) => ({ title: r[0], rating: parseFloat(r[2] ?? "0") }))
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 3);

const topStudents = studentRows
  .map((r) => ({ name: r[0], score: parseFloat(r[2] ?? "0") }))
  .sort((a, b) => b.score - a.score)
  .slice(0, 3);

const report = [
  "=== Data Dashboard ===",
  "",
  `📽️ Movies: ${movieRows.length} total, avg ${avg(movieRatings).toFixed(1)}`,
  `   Top: ${topMovies.map((m) => `${m.title} (${m.rating})`).join(", ")}`,
  "",
  `🎓 Students: ${studentRows.length} total, avg ${avg(studentScores).toFixed(1)}`,
  `   Top: ${topStudents.map((s) => `${s.name} (${s.score})`).join(", ")}`,
  "",
  `🌤️ Weather: ${weatherRows.length} days, avg ${avg(temps).toFixed(1)}°C, ${sunnyDays} sunny days`,
  "",
  `Summary: ${movieRows.length + studentRows.length + weatherRows.length} total records`,
].join("\n");

console.log(report);
fs.writeFileSync(base + "/dashboard-report.txt", report, "utf-8");
console.log("\nSaved to dashboard-report.txt");
