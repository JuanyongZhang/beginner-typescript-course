/**
 * Final Project - Starter: Quiz Generator
 * Questions, shuffle, score
 */

interface Q { q: string; a: string; }
const bank: Q[] = [
  { q: "2+2?", a: "4" },
  { q: "Capital of France?", a: "Paris" },
];

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const quiz = shuffle(bank).slice(0, 2);
console.log("Quiz:", quiz.map((x) => x.q));
