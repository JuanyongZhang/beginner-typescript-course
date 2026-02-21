/**
 * Chapter 5 - Example 4: Print Formatting with Template Literals
 *
 * Make your output look great with template literals!
 * AI assistants format responses nicely for easy reading.
 */

import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('What\'s your favorite color? ', (color: string) => {
  rl.question('What\'s your favorite animal? ', (animal: string) => {
    // Template literals: use ${variable} inside backticks
    const sentence: string = `You love ${color} ${animal}s! That's awesome!`;
    console.log(sentence);

    // Multiline string - great for formatting long messages
    const message: string = `
╔══════════════════════════════════╗
║     Your AI Profile Summary      ║
╠══════════════════════════════════╣
║  Favorite Color:  ${color.padEnd(20)}║
║  Favorite Animal: ${animal.padEnd(20)}║
╚══════════════════════════════════╝
`;
    console.log(message);

    rl.close();
  });
});

/*
 * TEMPLATE LITERAL TIPS:
 * - Use backticks ` not quotes " or '
 * - ${expression} inserts the value
 * - Works with variables, math, and function calls
 *
 * AI CONNECTION:
 * AI assistants format responses for readability.
 * Good formatting makes information easy to understand!
 */
