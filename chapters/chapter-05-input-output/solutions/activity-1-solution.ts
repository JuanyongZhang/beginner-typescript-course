/**
 * Activity 1 Solution: Greeting Bot
 */

import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("What's your name? ", (name: string) => {
  rl.question("What's your favorite thing to do? ", (favoriteThing: string) => {
    console.log(`
Welcome, ${name}!
I heard you love ${favoriteThing} - that's awesome!
Hope you have a great day! 🌟
    `);
    rl.close();
  });
});
