/**
 * Activity 2 Solution: Number Pattern Generator (Multiplication Table)
 */

import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('Enter size (e.g., 5 for 5x5): ', (input: string) => {
  const size: number = Number(input.trim());

  if (isNaN(size) || size < 1 || size > 12) {
    console.log('Please enter a number between 1 and 12.');
    rl.close();
    return;
  }

  // Header row
  let header: string = '    ';
  for (let c: number = 1; c <= size; c++) {
    header += c.toString().padStart(4);
  }
  console.log(header);
  console.log('  ' + '-'.repeat(size * 4 + 2));

  // Table rows
  for (let row: number = 1; row <= size; row++) {
    let line: string = `${row} | `;
    for (let col: number = 1; col <= size; col++) {
      line += (row * col).toString().padStart(4);
    }
    console.log(line);
  }

  rl.close();
});
