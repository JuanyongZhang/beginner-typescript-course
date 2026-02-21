/**
 * Chapter 5 - Example 2: Calculator with User Input
 *
 * Get numbers from the user and do calculations!
 * AI uses math + user input for things like recommendation scores.
 */

import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// First, get the first number
rl.question('Enter first number: ', (firstStr: string) => {
  const first: number = Number(firstStr);

  // Then get the second number
  rl.question('Enter second number: ', (secondStr: string) => {
    const second: number = Number(secondStr);

    const sum: number = first + second;
    const product: number = first * second;

    console.log(`\n--- Results ---`);
    console.log(`${first} + ${second} = ${sum}`);
    console.log(`${first} x ${second} = ${product}`);

    rl.close();
  });
});

/*
 * EXPECTED OUTPUT (when you enter 5 and 3):
 * Enter first number: 5
 * Enter second number: 3
 *
 * --- Results ---
 * 5 + 3 = 8
 * 5 x 3 = 15
 *
 * AI CONNECTION:
 * Recommendation systems take your ratings (input) and
 * calculate similarity scores with math!
 */
