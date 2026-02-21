# 活动 3：游戏 AI 数学挑战

## 目标
使用所有数学运算符计算游戏数据！

## 说明
创建 `game_ai_math.ts`：

1. **玩家属性**：`health = 100`，`attack = 15`，`defense = 5`
2. **敌人**：`enemyHealth = 50`，`enemyDefense = 5`
3. 计算伤害：`playerDamage = Math.max(1, attack - enemyDefense)`
4. 计算击败敌人的攻击次数：`Math.ceil(enemyHealth / playerDamage)`
5. 使用指数：`critMultiplier = 2 ** 1.5`（暴击！）
6. 显示所有计算结果

## 预期输出
```
玩家攻击：15，敌人防御：5
每次伤害：10
击败需要：5 次攻击
暴击倍率：2.83
```
