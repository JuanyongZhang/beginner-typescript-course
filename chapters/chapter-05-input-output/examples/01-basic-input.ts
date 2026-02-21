/**
 * Chapter 5 - Example 1: Basic Input with Readline
 *
 * Learn how to get user input in TypeScript!
 * This is how chatbots like Siri or Alexa "listen" to you.
 */

import * as readline from 'readline';

// Create the readline interface - connects our program to user input
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Ask a question and wait for the answer
rl.question('What is your name? ', (answer: string) => {
  console.log(`Nice to meet you, ${answer}!`);
  rl.close();
});

/*
 * EXPECTED OUTPUT (when you type "Alex"):
 * What is your name? Alex
 * Nice to meet you, Alex!
 *
 * AI CONNECTION:
 * Voice assistants and chatbots use input just like this!
 * They listen, process what you said, and respond.
 * We're building the same pattern!
 */
