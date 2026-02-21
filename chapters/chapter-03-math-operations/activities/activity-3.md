# Activity 3: Game AI Math Challenge

## Goal
Calculate game stats using all the math operators!

## Instructions
Create `game_ai_math.ts`:

1. **Player stats**: `health = 100`, `attack = 15`, `defense = 5`
2. **Enemy**: `enemyHealth = 50`, `enemyDefense = 5`
3. Calculate damage: `playerDamage = Math.max(1, attack - enemyDefense)`
4. Calculate hits to defeat enemy: `Math.ceil(enemyHealth / playerDamage)`
5. Use exponent: `critMultiplier = 2 ** 1.5` (critical hit!)
6. Display all calculations

## Expected Output
```
Player Attack: 15, Enemy Defense: 5
Damage per hit: 10
Hits to defeat: 5
Critical hit multiplier: 2.83
```
