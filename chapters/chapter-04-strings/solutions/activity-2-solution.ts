// Activity 2 Solution: Keyword Detector
const message = "I love playing video games and watching movies";
const lower = message.toLowerCase();

const found: string[] = [];
if (lower.includes("game") || lower.includes("play") || lower.includes("video"))
  found.push("Gaming");
if (lower.includes("movie") || lower.includes("watch") || lower.includes("film"))
  found.push("Movies");
if (lower.includes("music") || lower.includes("song"))
  found.push("Music");

console.log("Message:", message);
console.log("Found categories:", found.join(", "));
