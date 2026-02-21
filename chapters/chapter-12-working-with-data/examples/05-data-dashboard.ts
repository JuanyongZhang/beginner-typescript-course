/**
 * Chapter 12 - Example 5: Simple Text Dashboard
 *
 * Combine read, filter, sort into a mini "dashboard".
 * AI monitoring dashboards work similarly!
 */

import * as fs from "fs";

const basePath = __dirname + "/../data";

function loadCSV(path: string): string[][] {
  try {
    const content = fs.readFileSync(path, "utf-8");
    const lines = content.split("\n").filter((l) => l.trim());
    return lines.map((l) => l.split(","));
  } catch {
    return [];
  }
}

const movies = loadCSV(basePath + "/movies.csv");
const weather = loadCSV(basePath + "/weather.csv");

console.log("=== Mini Data Dashboard ===\n");

// Movies section
if (movies.length > 1) {
  const headers = movies[0];
  const dataRows = movies.slice(1);
  const ratings = dataRows
    .map((r) => parseFloat(r[2] ?? "0"))
    .filter((n) => !isNaN(n));
  const avgRating =
    ratings.length > 0
      ? ratings.reduce((a, b) => a + b, 0) / ratings.length
      : 0;
  console.log("📽️  Movies");
  console.log(`   Count: ${dataRows.length}`);
  console.log(`   Avg Rating: ${avgRating.toFixed(1)}`);
  console.log("");
}

// Weather section
if (weather.length > 1) {
  const wRows = weather.slice(1);
  const temps = wRows
    .map((r) => parseFloat(r[1] ?? "0"))
    .filter((n) => !isNaN(n));
  const avgTemp =
    temps.length > 0 ? temps.reduce((a, b) => a + b, 0) / temps.length : 0;
  console.log("🌤️  Weather");
  console.log(`   Days: ${wRows.length}`);
  console.log(`   Avg Temp: ${avgTemp.toFixed(1)}°C`);
}

console.log("\n--- End Dashboard ---");
