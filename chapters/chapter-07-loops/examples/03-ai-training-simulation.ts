/**
 * Chapter 7 - Example 3: AI Training Simulation
 *
 * AI learns by repeating! Each "epoch" = one pass through
 * the training data. We simulate that process.
 */

const epochs: number = 5;  // How many training rounds
let accuracy: number = 0.3;  // Start low - AI "doesn't know" yet
const learningRate: number = 0.15;  // How much to improve each round

console.log('🤖 AI Training Simulation');
console.log('Starting accuracy:', (accuracy * 100).toFixed(0) + '%\n');

for (let epoch: number = 1; epoch <= epochs; epoch++) {
  // Simulate learning - accuracy improves each epoch
  accuracy = Math.min(0.95, accuracy + learningRate * (1 - accuracy));

  const bar: string = '█'.repeat(Math.round(accuracy * 20)) + '░'.repeat(20 - Math.round(accuracy * 20));
  console.log(`Epoch ${epoch}: [${bar}] ${(accuracy * 100).toFixed(0)}%`);
}

console.log('\n✅ Training complete!');
console.log('Final accuracy:', (accuracy * 100).toFixed(0) + '%');

/*
 * AI CONNECTION:
 * Real AI training:
 * - Each epoch = loop through all training data once
 * - Model adjusts its "weights" based on errors
 * - Many epochs (100s or 1000s) until accuracy is good
 * - We're simulating the improvement over time!
 */
