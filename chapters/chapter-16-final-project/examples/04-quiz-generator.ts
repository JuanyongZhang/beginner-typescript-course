/**
 * Chapter 16 - Example 4: Smart Quiz Generator
 *
 * Generate quizzes from a question bank.
 * Pick random questions, shuffle answers.
 */

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

const questionBank: QuizQuestion[] = [
  {
    question: "What is TypeScript?",
    options: ["A scripting language", "JavaScript with types", "A browser", "A database"],
    correctIndex: 1,
  },
  {
    question: "What does AI stand for?",
    options: ["Automated Internet", "Artificial Intelligence", "Advanced Input", "Auto Index"],
    correctIndex: 1,
  },
  {
    question: "Which keyword declares a constant?",
    options: ["var", "let", "const", "fixed"],
    correctIndex: 2,
  },
];

function shuffle<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function generateQuiz(count: number): QuizQuestion[] {
  const shuffled = shuffle(questionBank);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

function runQuiz(questions: QuizQuestion[]): number {
  let correct = 0;
  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    console.log(`\n${i + 1}. ${q.question}`);
    const shuffledOpts = shuffle([...q.options]);
    shuffledOpts.forEach((opt, j) => console.log(`   ${j + 1}) ${opt}`));

    const correctAnswer = q.options[q.correctIndex];
    const newCorrectIndex = shuffledOpts.indexOf(correctAnswer);
    if (newCorrectIndex === 0) correct++;
  }
  return correct;
}

console.log("--- Quiz Generator ---\n");
const quiz = generateQuiz(2);
const score = runQuiz(quiz);
console.log(`\nYou got ${score}/${quiz.length} correct!`);
