/**
 * Activity 3 Solution: Simple Command Processor
 */

import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function processCommand(): void {
  rl.question('Enter a command: ', (command: string) => {
    const cmd: string = command.trim().toLowerCase();

    if (cmd === 'hello') {
      console.log('Hello! How can I help you today?');
      processCommand();
    } else if (cmd === 'reverse') {
      rl.question('Enter a word: ', (word: string) => {
        let reversed: string = '';
        for (let i = word.length - 1; i >= 0; i--) {
          reversed += word[i];
        }
        console.log(`Reversed: ${reversed}`);
        processCommand();
      });
    } else if (cmd === 'length') {
      rl.question('Enter a word: ', (word: string) => {
        console.log(`That word has ${word.length} characters!`);
        processCommand();
      });
    } else if (cmd === 'quit' || cmd === 'exit') {
      console.log('Goodbye! 👋');
      rl.close();
    } else {
      console.log('Unknown command. Try: hello, reverse, length, quit');
      processCommand();
    }
  });
}

processCommand();
