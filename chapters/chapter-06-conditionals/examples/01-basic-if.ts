/**
 * Chapter 6 - Example 1: Basic If/Else
 *
 * Programs make decisions! Just like how a game decides
 * if you won or lost based on your score.
 */

const score: number = 85;

if (score >= 70) {
  console.log('You passed! Great job! 🎉');
} else {
  console.log('Keep studying! You can do it! 💪');
}

// Using else if for more options
const grade: string = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : 'Needs work';
console.log(`Your grade: ${grade}`);

/*
 * COMPARISON OPERATORS:
 * >=  greater than or equal
 * <=  less than or equal
 * >   greater than
 * <   less than
 * ===  exactly equal
 * !==  not equal
 */
