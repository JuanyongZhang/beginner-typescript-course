// Example 3: Game AI Math
let health = 100;
const damage = 25;
const armor = 0.2;  // 20% damage reduction

const actualDamage = damage * (1 - armor);
health = health - actualDamage;

console.log(`Damage taken: ${actualDamage}`);
console.log(`Health remaining: ${health}`);
