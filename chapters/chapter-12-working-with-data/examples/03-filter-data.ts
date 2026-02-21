/**
 * Chapter 12 - Example 3: Filter and Process Data
 *
 * Load CSV, parse it, and filter rows. AI preprocesses data like this!
 */

import * as fs from "fs";

const dataPath = __dirname + "/../data/movies.csv";

interface Movie {
  title: string;
  genre: string;
  rating: number;
  year: number;
}

function parseMovies(csvText: string): Movie[] {
  const lines = csvText.split("\n").filter((l) => l.trim());
  const headers = lines[0].split(",");
  const movies: Movie[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(",");
    movies.push({
      title: cols[0]?.trim() ?? "",
      genre: cols[1]?.trim() ?? "",
      rating: parseFloat(cols[2] ?? "0"),
      year: parseInt(cols[3] ?? "0", 10),
    });
  }
  return movies;
}

try {
  const content = fs.readFileSync(dataPath, "utf-8");
  const movies = parseMovies(content);

  const highRated = movies.filter((m) => m.rating >= 8.5);
  const sciFi = movies.filter((m) => m.genre.toLowerCase().includes("sci-fi"));

  console.log("--- Filter Data ---\n");
  console.log(`Total movies: ${movies.length}`);
  console.log(`High rated (>= 8.5): ${highRated.length}`);
  console.log(`Sci-fi movies: ${sciFi.length}`);

  console.log("\nTop picks (rating >= 8.5):");
  for (const m of highRated.slice(0, 5)) {
    console.log(`  ${m.title} (${m.rating})`);
  }
} catch {
  console.log("Could not load movies.csv. Run from chapter directory.");
}
