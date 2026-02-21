/**
 * Activity 1 Solution: Countdown Timer
 */

import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('Enter countdown start number: ', (input: string) => {
  const start: number = Number(input.trim());

  if (isNaN(start) || start < 0 || !Number.isInteger(start)) {
    console.log('Please enter a positive integer.');
    rl.close();
    return;
  }

  for (let i: number = start; i >= 0; i--) {
    console.log(`${i}...`);
  }

  console.log('BLAST OFF! 🚀');
  rl.close();
});
