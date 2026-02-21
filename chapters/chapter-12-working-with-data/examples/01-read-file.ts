/**
 * Chapter 12 - Example 1: Read Files
 *
 * Read text and CSV files using the fs module.
 * AI loads training data from files like this!
 */

import * as fs from "fs";

// Read a text file (make sure it exists!)
const dataPath = __dirname + "/../data/movies.csv";

try {
  const content: string = fs.readFileSync(dataPath, "utf-8");
  const lines: string[] = content.split("\n").filter((line) => line.trim() !== "");

  console.log("--- Reading CSV File ---\n");
  console.log("First 5 lines:");

  for (let i = 0; i < Math.min(5, lines.length); i++) {
    console.log(`  ${i + 1}. ${lines[i]}`);
  }

  console.log(`\nTotal lines: ${lines.length}`);
  console.log("Headers:", lines[0]);
} catch (err) {
  console.log("Error reading file. Make sure data/movies.csv exists!");
  console.log("Creating sample data for demo...\n");

  // Fallback: show structure without file
  const sample = `title,genre,rating,year
Stranger Things,sci-fi,9.2,2016
Wednesday,comedy,8.5,2022`;
  console.log("Sample CSV structure:");
  console.log(sample);
}

/*
 * EXPECTED OUTPUT (if movies.csv exists):
 * --- Reading CSV File ---
 *
 * First 5 lines:
 *   1. title,genre,rating,year
 *   2. Stranger Things,sci-fi,9.2,2016
 *   ...
 *
 * AI CONNECTION:
 * AI training pipelines read thousands of CSV/JSON files.
 * Each row might be one training example!
 */
