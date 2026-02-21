/**
 * Activity 3 Solution: AI Training Simulator
 */

import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('How many training epochs? (e.g., 10) ', (input: string) => {
  const epochs: number = Number(input.trim());

  if (isNaN(epochs) || epochs < 1 || epochs > 100) {
    console.log('Please enter a number between 1 and 100.');
    rl.close();
    return;
  }

  let accuracy: number = 0.2;
  const learningRate: number = 0.15;

  console.log('\n🤖 AI Training Simulator\n');

  for (let epoch: number = 1; epoch <= epochs; epoch++) {
    accuracy = Math.min(0.95, accuracy + learningRate * (1 - accuracy));

    const filled: number = Math.round(accuracy * 20);
    const bar: string = '█'.repeat(filled) + '░'.repeat(20 - filled);
    console.log(`Epoch ${epoch.toString().padStart(2)}: [${bar}] ${(accuracy * 100).toFixed(0)}%`);
  }

  console.log('\n✅ Training complete!');
  console.log(`Final accuracy: ${(accuracy * 100).toFixed(0)}%`);
  rl.close();
});
