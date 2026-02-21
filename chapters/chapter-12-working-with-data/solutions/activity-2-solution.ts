/**
 * Chapter 12 - Activity 2 Solution: Data Filter & Search
 */

import * as fs from "fs";

interface Movie {
  title: string;
  genre: string;
  rating: number;
  year: number;
}

const path = __dirname + "/../data/movies.csv";
const content = fs.readFileSync(path, "utf-8");
const lines = content.split("\n").filter((l) => l.trim());
const rows = lines.slice(1);

const movies: Movie[] = rows.map((line) => {
  const [title, genre, rating, year] = line.split(",");
  return {
    title: title?.trim() ?? "",
    genre: genre?.trim() ?? "",
    rating: parseFloat(rating ?? "0"),
    year: parseInt(year ?? "0", 10),
  };
});

function filterByGenre(list: Movie[], genre: string): Movie[] {
  return list.filter((m) => m.genre.toLowerCase().includes(genre.toLowerCase()));
}

function filterByMinRating(list: Movie[], min: number): Movie[] {
  return list.filter((m) => m.rating >= min);
}

function searchByTitle(list: Movie[], keyword: string): Movie[] {
  return list.filter((m) =>
    m.title.toLowerCase().includes(keyword.toLowerCase())
  );
}

const sciFi = filterByGenre(movies, "sci-fi");
const highRated = filterByMinRating(movies, 8.5);
const wednesday = searchByTitle(movies, "Wednesday");

console.log("Sci-fi:", sciFi.length);
console.log("Rating >= 8.5:", highRated.length);
console.log("Search 'Wednesday':", wednesday.length);

const out = highRated.map((m) => `${m.title} (${m.rating})`).join("\n");
fs.writeFileSync(__dirname + "/../data/filtered-results.txt", out, "utf-8");
console.log("Written to filtered-results.txt");
