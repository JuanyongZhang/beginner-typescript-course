/**
 * Chapter 14 - Example 4: Working with JSON
 *
 * JSON is the language of APIs - including AI APIs!
 * Parse, transform, and stringify data.
 */

console.log("--- JSON Data Demo ---\n");

// Parse JSON string to object
const userJson: string = '{"name":"Alex","age":12,"active":true}';
const user = JSON.parse(userJson);
console.log("Parsed user:", user);
console.log("Name:", user.name);
console.log("Age:", user.age);
console.log("");

// Stringify object to JSON
const newUser = { name: "Sam", score: 95, badges: ["coder", "helper"] };
const jsonString: string = JSON.stringify(newUser);
console.log("Stringified:", jsonString);
console.log("");

// Nested JSON (like API responses)
const apiData: string = `
{
  "users": [
    {"id": 1, "name": "Alex", "scores": [85, 92, 78]},
    {"id": 2, "name": "Sam", "scores": [90, 88, 95]}
  ],
  "total": 2
}
`;
const data = JSON.parse(apiData);
console.log("API-style data:");
for (const u of data.users) {
  const avg: number = u.scores.reduce((a: number, b: number) => a + b, 0) / u.scores.length;
  console.log(`  ${u.name}: avg score ${avg.toFixed(1)}`);
}
console.log("");

// Transform and re-stringify
interface Movie {
  title: string;
  rating: number;
  year: number;
}

const moviesJson: string = '[{"title":"Inception","rating":8.8,"year":2010},{"title":"Toy Story","rating":8.3,"year":1995}]';
const movies: Movie[] = JSON.parse(moviesJson);
const topRated: Movie[] = movies.filter((m) => m.rating >= 8.5);
console.log("Top rated movies:", JSON.stringify(topRated, null, 2));

/*
 * AI CONNECTION:
 * ChatGPT API returns JSON: { "choices": [{ "message": { "content": "..." } }] }
 * All REST APIs use JSON for request/response. Learning JSON = learning to talk to AI!
 */
