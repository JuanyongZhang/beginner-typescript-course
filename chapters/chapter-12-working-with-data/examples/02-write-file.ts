/**
 * Chapter 12 - Example 2: Write Files
 *
 * Save data to files. AI saves predictions and logs to files!
 */

import * as fs from "fs";

const outputPath = __dirname + "/../data/output-report.txt";

// Build report content
const report: string[] = [];
report.push("=== Data Report ===");
report.push(`Generated: ${new Date().toISOString()}`);
report.push("");
report.push("Summary:");
report.push("  - Movies analyzed: 20");
report.push("  - Top genre: sci-fi");
report.push("  - Average rating: 8.1");
report.push("");
report.push("Top 3 picks:");
report.push("  1. Stranger Things (9.2)");
report.push("  2. Wednesday (8.5)");
report.push("  3. The Witcher (8.3)");

const content = report.join("\n");

fs.writeFileSync(outputPath, content, "utf-8");
console.log("--- Write File ---\n");
console.log("Report saved to:", outputPath);
console.log("\nContent preview:");
console.log(content.slice(0, 200) + "...");

/*
 * EXPECTED OUTPUT:
 * --- Write File ---
 *
 * Report saved to: .../data/output-report.txt
 *
 * Content preview:
 * === Data Report ===
 * Generated: ...
 *
 * AI CONNECTION:
 * AI systems write logs, predictions, and model checkpoints
 * to files. Your report is a simple example!
 */
