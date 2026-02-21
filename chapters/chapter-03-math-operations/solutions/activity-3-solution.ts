// Activity 3 Solution: Game AI Math
const attack = 15;
const enemyHealth = 50;
const enemyDefense = 5;

const playerDamage = Math.max(1, attack - enemyDefense);
const hitsToDefeat = Math.ceil(enemyHealth / playerDamage);
const critMultiplier = 2 ** 1.5;

console.log(`Player Attack: ${attack}, Enemy Defense: ${enemyDefense}`);
console.log(`Damage per hit: ${playerDamage}`);
console.log(`Hits to defeat: ${hitsToDefeat}`);
console.log(`Critical hit multiplier: ${critMultiplier.toFixed(2)}`);
