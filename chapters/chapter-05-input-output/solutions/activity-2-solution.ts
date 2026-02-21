/**
 * Activity 2 Solution: Interactive Quiz Maker
 */

import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let score: number = 0;

rl.question('What is 2 + 2? ', (q1: string) => {
  if (q1.trim() === '4') {
    score++;
    console.log('Correct! ✓');
  } else {
    console.log('Incorrect. The answer is 4.');
  }

  rl.question('What is the capital of France? ', (q2: string) => {
    if (q2.trim().toLowerCase() === 'paris') {
      score++;
      console.log('Correct! ✓');
    } else {
      console.log('Incorrect. The answer is Paris.');
    }

    rl.question('What is 3 x 3? ', (q3: string) => {
      if (q3.trim() === '9') {
        score++;
        console.log('Correct! ✓');
      } else {
        console.log('Incorrect. The answer is 9.');
      }

      const percentage: number = Math.round((score / 3) * 100);
      let message: string;
      if (score === 3) message = "Perfect! You're a genius! 🌟";
      else if (score === 2) message = 'Great job! Almost perfect! 👏';
      else if (score === 1) message = 'Good try! Keep practicing! 💪';
      else message = "Don't give up! You'll get it next time! 🎯";

      console.log(`\nQuiz complete! You got ${score} out of 3 correct!`);
      console.log(`That's ${percentage}% - ${message}`);

      rl.close();
    });
  });
});
