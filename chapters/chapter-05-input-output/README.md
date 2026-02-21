# Chapter 5: User Input and Output - Talking to AI 🗣️

## Welcome!

Have you ever asked Siri a question? Or typed to a chatbot? Those AI systems need to **receive** what you say and **respond** back. That's exactly what we're learning in this chapter!

**Input** = What goes INTO the program (what the user types or says)  
**Output** = What comes OUT (what the program displays or says back)

---

## Learning Objectives

By the end of this chapter, you will:

1. **Get user input** using the readline module in TypeScript
2. **Format output** beautifully with template literals
3. **Build interactive programs** that feel like talking to an AI
4. **Understand** how human-AI interaction works behind the scenes

---

## Why Input and Output Matter for AI

Every AI you use follows this pattern:

1. **You provide input** - A question, a command, a picture
2. **The AI processes it** - Uses code and data to figure out what to do
3. **The AI gives output** - A response, an action, a recommendation

ChatGPT, Siri, Alexa, and even video game NPCs all work this way. We're building the same foundation!

---

## Part 1: Reading User Input with Readline

### Setting Up Readline

In TypeScript (and Node.js), we use the **readline** module to get input from the user. Here's how:

```typescript
import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,   // Where input comes from (keyboard)
  output: process.stdout, // Where output goes (screen)
});
```

Think of it like opening a phone line: we're connecting our program to the user's keyboard and screen.

### Asking a Question

```typescript
rl.question('What is your name? ', (answer: string) => {
  console.log(`Hello, ${answer}!`);
  rl.close();
});
```

**How it works:**
1. The program shows "What is your name? " and waits
2. The user types something and presses Enter
3. The callback function runs with their answer
4. We use it! Here we say hello with their name
5. `rl.close()` ends the input - important so the program can exit!

### Important: Callbacks and Waiting

The `(answer: string) => { ... }` part is a **callback**. It's a function that runs LATER, when the user has finished typing. The program doesn't continue to the next line until the user presses Enter - it waits!

---

## Part 2: Formatting Output with Template Literals

### What Are Template Literals?

Template literals let us mix text with variables easily. Use **backticks** `` ` `` (not quotes!):

```typescript
const name: string = 'Alex';
const age: number = 12;

// OLD way (concatenation):
console.log('Hello, ' + name + '! You are ' + age + ' years old.');

// NEW way (template literal) - much nicer!
console.log(`Hello, ${name}! You are ${age} years old.`);
```

### Why They're Great

- **Readable**: You can see the sentence structure
- **Flexible**: Put any expression inside `${ }` - variables, math, function calls
- **Multiline**: Template literals can span multiple lines

```typescript
const message: string = `
Welcome to our program!
You chose: ${choice}
Result: ${score}/100
`;
```

### AI Connection: Readable Output

AI assistants format their responses to be easy to read. Good formatting = better user experience. Template literals help us build nice-looking output!

---

## Part 3: Building Interactive Programs

### Multiple Questions (Nested)

To ask multiple questions in a row, we put one `rl.question` inside another:

```typescript
rl.question('What is your name? ', (name: string) => {
  rl.question('What is your favorite color? ', (color: string) => {
    console.log(`${name} loves ${color}!`);
    rl.close();
  });
});
```

The second question only appears after the user answers the first. Order matters!

### Chatbot Basics

A simple chatbot:
1. Asks for input
2. Checks what the user said (using if statements - we'll learn more in Chapter 6!)
3. Picks a response
4. Outputs the response
5. Repeats (or exits)

We can use a function that calls itself to keep the conversation going:

```typescript
function chat(): void {
  rl.question('You: ', (message: string) => {
    // Process message and respond...
    chat(); // Ask again!
  });
}
chat();
```

---

## Part 4: AI Connection - Human-AI Interaction

### Conversational Interfaces

When you talk to ChatGPT, here's what happens (simplified):

1. **Input**: You type your message
2. **Processing**: The AI analyzes your words, checks its knowledge, decides what to say
3. **Output**: The AI displays its response

Our programs do the same! We use:
- `rl.question()` for input
- `if/else` logic for simple processing (advanced AI uses neural networks)
- `console.log()` for output

### Voice Assistants

Siri and Alexa work the same way, but with an extra step: **speech-to-text** turns your voice into text first. Then it's the same input → process → output flow. The output goes through **text-to-speech** to talk back to you.

### Key Takeaway

**AI isn't magic** - it's programs that take input, process it with rules and data, and produce output. You're building that right now!

---

## Code Examples Summary

| Example | What It Does |
|---------|--------------|
| 01-basic-input.ts | Simple name prompt |
| 02-calculator-input.ts | Get two numbers, do math |
| 03-chatbot-intro.ts | Basic chatbot with keyword responses |
| 04-print-formatting.ts | Template literals and fancy output |
| 05-ai-assistant.ts | Command-based assistant (time, date, help) |

---

## Activities

1. **Greeting Bot** - Personalized welcome using name + favorite thing
2. **Interactive Quiz Maker** - 3 questions, score tracking, encouraging feedback
3. **Simple Command Processor** - hello, reverse, length, quit commands

---

## Common Mistakes to Avoid

1. **Forgetting rl.close()** - Your program might hang and not exit
2. **Using quotes instead of backticks** - `${name}` won't work in "Hello ${name}"
3. **Not handling empty input** - Use `.trim()` to handle accidental spaces
4. **Assuming input type** - readline always gives strings; use `Number()` for math
5. **Nested callbacks confusion** - The innermost question runs last

---

## Self-Assessment Checklist

Before moving to Chapter 6, can you:

- [ ] Create a readline interface and ask a question?
- [ ] Use template literals to format output with variables?
- [ ] Get multiple inputs using nested rl.question callbacks?
- [ ] Convert string input to numbers when needed?
- [ ] Build a simple program that responds differently to different inputs?
- [ ] Close the readline properly so your program exits?

---

## Key Terms

| Term | Definition |
|------|------------|
| **Input** | Data that goes into a program (from user, file, etc.) |
| **Output** | Data that comes out (displayed, saved, etc.) |
| **Readline** | Module for reading input line-by-line from the terminal |
| **Template Literal** | String using backticks that can include ${expressions} |
| **Callback** | Function that runs later, when something finishes |
| **stdin** | Standard input (typically the keyboard) |
| **stdout** | Standard output (typically the screen) |

---

## What's Next?

In **Chapter 6: Conditional Statements**, we'll learn how to make our programs **decide** - like a spam filter deciding if an email is spam, or a game AI choosing the difficulty. We'll use `if`, `else if`, and `else` to create smarter programs!

---

## Quick Reference

```typescript
// Readline setup
import * as readline from 'readline';
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

// Ask question
rl.question('Prompt: ', (answer: string) => { /* use answer */ rl.close(); });

// Template literals
`Hello ${name}!`;

// String to number
const num: number = Number(userInput);

// Clean input
const clean: string = userInput.trim().toLowerCase();
```

---

## Did You Know? 🤖

**The first chatbot**, ELIZA, was created in 1966! It used simple pattern matching - kind of like our keyword-based chatbot. It could hold surprisingly natural conversations by rephrasing what users said. Modern AI is more advanced, but the idea of input → process → output hasn't changed!
