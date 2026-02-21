/**
 * Activity 2 Solution: Score Tracker & Analyzer
 */

import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const scores: number[] = [];

function collectScores(): void {
  rl.question("Enter a score (or 'done' to finish): ", (input: string) => {
    const trimmed: string = input.trim();
    if (trimmed.toLowerCase() === 'done') {
      if (scores.length === 0) {
        console.log('No scores entered.');
        rl.close();
        return;
      }
      showStats();
      return;
    }

    const num: number = Number(trimmed);
    if (isNaN(num)) {
      console.log('Please enter a number or "done".');
      collectScores();
      return;
    }
    scores.push(num);
    collectScores();
  });
}

function showStats(): void {
  const sum: number = scores.reduce((a: number, b: number) => a + b, 0);
  const avg: number = sum / scores.length;
  const max: number = Math.max(...scores);
  const min: number = Math.min(...scores);

  console.log('\n--- Results ---');
  console.log('Scores:', scores);
  console.log('Average:', avg.toFixed(1));
  console.log('Highest:', max);
  console.log('Lowest:', min);

  rl.question('What threshold? (Count scores above this): ', (input: string) => {
    const threshold: number = Number(input.trim());
    if (!isNaN(threshold)) {
      const above: number = scores.filter((s: number) => s >= threshold).length;
      console.log(`Scores >= ${threshold}: ${above}`);
    }
    rl.close();
  });
}

collectScores();
