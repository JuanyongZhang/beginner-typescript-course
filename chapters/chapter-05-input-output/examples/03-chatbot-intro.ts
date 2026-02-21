/**
 * Chapter 5 - Example 3: Simple Chatbot Introduction
 *
 * A basic chatbot that responds to what you say!
 * This is how chatbots start - simple input and output.
 */

import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log('🤖 Hi! I\'m a simple chatbot. Type something and I\'ll respond!\n');

function chat() {
  rl.question('You: ', (message: string) => {
    const lowerMessage: string = message.toLowerCase().trim();

    // Simple responses based on keywords
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      console.log('Bot: Hello there! How can I help you today?');
    } else if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye')) {
      console.log('Bot: Goodbye! Talk to you later! 👋');
      rl.close();
      return;
    } else if (lowerMessage.includes('name')) {
      console.log('Bot: I\'m Bot-Bot! What\'s your name?');
    } else if (lowerMessage.includes('?')) {
      console.log('Bot: That\'s a great question! I\'m still learning.');
    } else {
      console.log('Bot: Interesting! Tell me more.');
    }

    console.log('');
    chat(); // Ask for more input (keep chatting!)
  });
}

chat();

/*
 * EXPECTED FLOW:
 * 🤖 Hi! I'm a simple chatbot. Type something and I'll respond!
 *
 * You: Hello
 * Bot: Hello there! How can I help you today?
 *
 * You: What's your name?
 * Bot: I'm Bot-Bot! What's your name?
 *
 * AI CONNECTION:
 * Real chatbots work the same way: read input → process → respond.
 * Ours uses simple if-statements. Advanced AI uses pattern matching
 * and neural networks - but the flow is the same!
 */
