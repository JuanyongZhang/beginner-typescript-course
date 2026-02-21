/**
 * Chapter 8 - Example 5: Array Analysis
 *
 * Statistics on data! Sum, average, max, min.
 * AI analyzes datasets to find patterns - same idea!
 */

const scores: number[] = [85, 92, 78, 95, 88, 72];

// Sum
const sum: number = scores.reduce((acc: number, val: number) => acc + val, 0);
console.log('Sum:', sum);

// Average
const avg: number = sum / scores.length;
console.log('Average:', avg.toFixed(1));

// Max and min
const max: number = Math.max(...scores);  // spread: expands array to arguments
const min: number = Math.min(...scores);
console.log('Max:', max, '| Min:', min);

// Reduce - flexible!
const product: number = scores.reduce((acc: number, val: number) => acc * val, 1);
console.log('Product (silly example):', product);

// Count how many above 80
const above80: number = scores.filter((s: number) => s >= 80).length;
console.log('Scores >= 80:', above80);

// Reverse (mutates!)
const reversed: number[] = [...scores].reverse();  // [...scores] = copy first!
console.log('Reversed:', reversed);

/*
 * REDUCE: "Combine" all elements into one value
 * reduce((accumulator, current) => newAcc, startValue)
 *
 * SPREAD: [...arr] copies array; Math.max(...arr) passes elements as args
 *
 * AI: Analyze training data (mean, std dev), filter outliers, etc.
 */
