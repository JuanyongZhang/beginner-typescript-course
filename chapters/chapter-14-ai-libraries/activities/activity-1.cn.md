# 活动 1：随机数据生成器 🎲

## 你的任务

制作一个**随机数据生成器**，生成用于测试 AI 程序的假数据集。生成随机数字数组、随机单词和随机“用户”对象。

## 你将练习

- 使用 `Math.random()` 和 `Math.floor()`
- 编写辅助函数
- 构建结构化数据
- 使用数组和对象

## 步骤

### 第一步：随机数字数组

编写函数 `randomNumbers(count: number, min: number, max: number): number[]`，返回 `count` 个介于 `min` 和 `max`（含）之间的随机整数。

```typescript
console.log(randomNumbers(5, 1, 100));  // 例如 [42, 7, 91, 33, 58]
```

### 第二步：随机单词选择

创建一个单词数组（如形容词）。编写 `randomWords(count: number): string[]`，从列表中返回 `count` 个随机单词（允许重复）。

```typescript
const words = ["happy", "sad", "excited", "calm", "curious"];
console.log(randomWords(3));  // 例如 ["excited", "happy", "calm"]
```

### 第三步：随机用户生成器

编写一个返回随机“用户”对象的函数：

```typescript
interface FakeUser {
  id: number;
  name: string;
  age: number;
  score: number;
}
// 生成一个或多个假用户
```

### 第四步：导出为 JSON

使用 `JSON.stringify()` 输出生成的数据。用 `JSON.stringify(data, null, 2)` 进行格式化。

## 挑战拓展

- 添加 `randomTimestamps(count: number)` — 返回过去 7 天内的随机时间戳数组
- 创建 `randomDataset(size: number)`，返回完整数据集（带分数的用户数组）
- 添加种子选项（进阶），使相同种子得到相同“随机”序列

## 提示

- `Math.floor(Math.random() * (max - min + 1)) + min` 可得到 [min, max] 范围内的整数
- 用 `for` 循环构建数组
- 名字可从两个数组中随机选取：`["Alex","Sam","Jordan"]` 和 `["Smith","Lee","Chen"]`

## 成功检查清单

- [ ] 随机数字数组在指定范围内
- [ ] 随机单词来自你的单词表
- [ ] 假用户有合理的 id、name、age、score
- [ ] 能将生成的数据导出为格式化的 JSON
