/**
 * Activity 1 Solution: Mood Detector
 */

import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('How are you feeling today? (Tell me in a few words) ', (message: string) => {
  const lower: string = message.toLowerCase();

  if (
    lower.includes('happy') ||
    lower.includes('great') ||
    lower.includes('awesome') ||
    lower.includes('amazing') ||
    lower.includes('good') ||
    lower.includes('love') ||
    lower.includes('excited') ||
    lower.includes('fun')
  ) {
    console.log("That's awesome! Keep the positive vibes! 😊");
  } else if (
    lower.includes('sad') ||
    lower.includes('terrible') ||
    lower.includes('bad') ||
    lower.includes('down') ||
    lower.includes('unhappy') ||
    lower.includes('awful') ||
    lower.includes('miss')
  ) {
    console.log("I'm sorry to hear that. Hope things get better! 💙");
  } else if (
    lower.includes('angry') ||
    lower.includes('mad') ||
    lower.includes('frustrated') ||
    lower.includes('hate') ||
    lower.includes('annoying')
  ) {
    console.log("Take a deep breath. You've got this! 🌟");
  } else {
    console.log('Thanks for sharing. How can I help?');
  }

  rl.close();
});
