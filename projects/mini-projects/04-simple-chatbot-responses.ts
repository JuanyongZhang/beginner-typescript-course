/**
 * Mini-Project 4: Simple Chatbot Responses
 * Map keywords to responses.
 */

const responses: Map<string, string[]> = new Map([
  ["hello", ["Hi!", "Hey there!", "Hello! 👋"]],
  ["bye", ["Goodbye!", "See you!", "Bye 👋"]],
  ["thanks", ["You're welcome!", "No problem!", "Anytime!"]],
  ["help", ["I can say hi, goodbye, and thanks. Try me!"]],
]);

function getResponse(text: string): string {
  const lower = text.toLowerCase().trim();
  for (const [key, opts] of responses) {
    if (lower.includes(key)) return opts[Math.floor(Math.random() * opts.length)];
  }
  return "I'm not sure what to say. Try 'hello' or 'help'!";
}

console.log(getResponse("Hello!"));
console.log(getResponse("thanks a lot"));
