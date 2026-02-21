// Activity 3 Solution: Data Type Challenge
const scoreText: string = "1500";
const bonusPoints: number = 250;
const level: number = 3;

const scoreNumber: number = Number(scoreText);
const totalScore: number = scoreNumber + bonusPoints;

console.log(`Total score: ${totalScore}`);
console.log(`You are on level ${level} with a total of ${totalScore} points`);
console.log("");

console.log('String + number: "10" + 5 =', "10" + 5, "(concatenation!)");
console.log("Number + number: Number('10') + 5 =", Number("10") + 5, "(addition!)");
