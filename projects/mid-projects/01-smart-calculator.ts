/**
 * Mid-Project 1: Smart Calculator
 * History, patterns, and basic math.
 */

import * as readline from "readline";

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const history: string[] = [];

function calc(expr: string): number | null {
  const parts = expr.trim().split(/\s+/);
  if (parts.length !== 3) return null;
  const a = parseFloat(parts[0]);
  const b = parseFloat(parts[2]);
  const op = parts[1];
  if (isNaN(a) || isNaN(b)) return null;
  if (op === "+") return a + b;
  if (op === "-") return a - b;
  if (op === "*") return a * b;
  if (op === "/") return b === 0 ? null : a / b;
  return null;
}

function run(): void {
  rl.question("Expression (e.g. 5 + 3) or 'history' or 'quit': ", (input) => {
    const s = input.trim();
    if (s === "quit") {
      console.log("Bye!");
      rl.close();
      return;
    }
    if (s === "history") {
      console.log(history.length ? history.join("\n") : "No history.");
      run();
      return;
    }
    const result = calc(s);
    if (result !== null) {
      const line = `${s} = ${result}`;
      history.push(line);
      console.log(line);
    } else {
      console.log("Invalid. Try: 5 + 3");
    }
    run();
  });
}

console.log("Smart Calculator - type 'history' or 'quit'\n");
run();
