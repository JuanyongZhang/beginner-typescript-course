// Example 2: Chatbot-style text processing
const userMessage = "  Hello, I need help!  ";
const cleaned = userMessage.trim().toLowerCase();

console.log("Original:", `"${userMessage}"`);
console.log("Cleaned:", `"${cleaned}"`);
console.log("Contains 'help':", cleaned.includes("help"));

const response = `You said: "${cleaned}"`;
console.log(response);
