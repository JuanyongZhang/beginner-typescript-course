/**
 * Chapter 14 - Example 5: Library Showcase - Combined Utilities
 *
 * Combine Math, Date, and JSON into a useful data generator.
 * Simulates what you'd do with real data libraries!
 */

console.log("--- Library Showcase: Data Generator ---\n");

interface DataPoint {
  id: number;
  value: number;
  timestamp: number;
  label: string;
}

function generateRandomData(count: number): DataPoint[] {
  const labels: string[] = ["A", "B", "C"];
  const data: DataPoint[] = [];
  const baseTime: number = Date.now() - 24 * 60 * 60 * 1000; // 24 hours ago

  for (let i = 0; i < count; i++) {
    data.push({
      id: i + 1,
      value: Math.floor(Math.random() * 100) + 1,
      timestamp: baseTime + Math.random() * 24 * 60 * 60 * 1000,
      label: labels[Math.floor(Math.random() * labels.length)],
    });
  }
  return data;
}

// Generate and display
const dataset: DataPoint[] = generateRandomData(5);
console.log("Generated data:");
for (const d of dataset) {
  const timeStr: string = new Date(d.timestamp).toLocaleTimeString();
  console.log(`  #${d.id}: value=${d.value}, label=${d.label}, time=${timeStr}`);
}
console.log("");

// Stats using Math
const values: number[] = dataset.map((d) => d.value);
const avg: number = values.reduce((a, b) => a + b, 0) / values.length;
const min: number = Math.min(...values);
const max: number = Math.max(...values);
console.log("Stats: avg =", avg.toFixed(1), ", min =", min, ", max =", max);
console.log("");

// Export as JSON
const jsonExport: string = JSON.stringify(dataset, null, 2);
console.log("JSON export (first 200 chars):");
console.log(jsonExport.slice(0, 200) + "...");

/*
 * AI CONNECTION:
 * Real data pipelines: generate → transform → export. Same pattern!
 * ML datasets often come as JSON. This mimics that workflow.
 */
