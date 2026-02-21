/**
 * Activity 2 Solution: Smart Grade Calculator
 */

import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('Enter your score (0-100): ', (input: string) => {
  const score: number = Number(input.trim());

  if (isNaN(score) || score < 0 || score > 100) {
    console.log('Invalid score. Please enter 0-100.');
    rl.close();
    return;
  }

  let grade: string;
  let feedback: string;

  if (score === 100) {
    grade = 'A+';
    feedback = 'PERFECT SCORE! Incredible! 🏆';
  } else if (score >= 90) {
    grade = 'A';
    feedback = "Outstanding! You're a star! 🌟";
  } else if (score >= 80) {
    grade = 'B';
    feedback = score === 89 ? "So close! You almost got an A! 👍" : "Great job! Keep it up! 👏";
  } else if (score >= 70) {
    grade = 'C';
    feedback = score === 79 ? "So close! You almost got a B! 👍" : "Good work! Room to grow! 📈";
  } else if (score >= 60) {
    grade = 'D';
    feedback =
      score <= 65
        ? "Whew! You made it! Now let's do better next time. 💪"
        : "You passed! Let's aim higher next time! 💪";
  } else {
    grade = 'F';
    feedback = "Don't give up! Practice makes perfect! 🎯";
  }

  console.log(`Grade: ${grade}`);
  console.log(feedback);
  rl.close();
});
