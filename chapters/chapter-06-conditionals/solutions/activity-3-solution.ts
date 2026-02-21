/**
 * Activity 3 Solution: Simple Spam Filter
 */

import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('Paste a message to check: ', (message: string) => {
  const lower: string = message.toLowerCase();

  const hasSpamWord: boolean =
    lower.includes('free') ||
    lower.includes('winner') ||
    lower.includes('click here') ||
    lower.includes('urgent') ||
    lower.includes('act now') ||
    lower.includes('guaranteed');

  const exclamations: number = (message.match(/!/g) || []).length;
  const tooManyExclamations: boolean = exclamations >= 3;

  let capCount: number = 0;
  for (const char of message) {
    if (char >= 'A' && char <= 'Z') capCount++;
  }
  const tooManyCaps: boolean = message.length > 0 && capCount / message.length > 0.5;

  const isSpam: boolean = hasSpamWord || (tooManyCaps && tooManyExclamations);

  if (isSpam) {
    console.log('🚫 SPAM! This message looks suspicious.');
  } else {
    console.log('✓ Safe - This looks like a normal message.');
  }

  rl.close();
});
