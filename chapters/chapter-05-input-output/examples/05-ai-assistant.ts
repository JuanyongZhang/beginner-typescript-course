/**
 * Chapter 5 - Example 5: Mini AI Assistant
 *
 * A simple AI assistant that processes commands!
 * Like Siri or Alexa - but much simpler.
 */

import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log('🤖 Mini AI Assistant Ready!');
console.log('Commands: time, date, help, quit\n');

function processCommand() {
  rl.question('Your command: ', (command: string) => {
    const cmd: string = command.toLowerCase().trim();

    if (cmd === 'time') {
      const now: Date = new Date();
      const timeStr: string = now.toLocaleTimeString();
      console.log(`⏰ Current time: ${timeStr}`);
    } else if (cmd === 'date') {
      const now: Date = new Date();
      const dateStr: string = now.toLocaleDateString();
      console.log(`📅 Today's date: ${dateStr}`);
    } else if (cmd === 'help') {
      console.log(`
Available commands:
  time  - Show current time
  date  - Show today's date
  help  - Show this help message
  quit  - Exit the assistant
      `);
    } else if (cmd === 'quit' || cmd === 'exit') {
      console.log('👋 Goodbye! Have a great day!');
      rl.close();
      return;
    } else {
      console.log(`Sorry, I don't understand "${command}". Type 'help' for commands.`);
    }

    console.log('');
    processCommand();
  });
}

processCommand();

/*
 * AI CONNECTION:
 * Voice assistants work like this:
 * 1. Listen (get input)
 * 2. Understand (process the command)
 * 3. Act (do something useful)
 * 4. Respond (show output)
 *
 * Our assistant does all four steps!
 */
