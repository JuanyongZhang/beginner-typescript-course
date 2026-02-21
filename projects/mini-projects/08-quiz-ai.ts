/**
 * Mini-Project 8: Quiz AI
 * Simple quiz with scoring.
 */

const questions: [string, string][] = [
  ["What is 2 + 2?", "4"],
  ["Capital of France?", "Paris"],
  ["Largest planet?", "Jupiter"],
];

function runQuiz(answers: string[]): number {
  let correct = 0;
  for (let i = 0; i < questions.length; i++) {
    const [q, a] = questions[i];
    const userAnswer = answers[i]?.trim().toLowerCase() ?? "";
    if (userAnswer === a.toLowerCase()) {
      correct++;
      console.log("Correct! ✓");
    } else {
      console.log("Wrong. Answer:", a);
    }
  }
  return correct;
}

console.log("Quiz: 3 questions.");
const demoAnswers = ["4", "Paris", "Jupiter"];
console.log("Demo score:", runQuiz(demoAnswers), "/", questions.length);
