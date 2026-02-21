# 活动 2：数学辅助函数 ➗

## 🎯 目标

用箭头函数编写一系列数学辅助函数。AI 需要做大量数学运算，这些就是基础构件！

## 📋 要求

1. 创建 `square(x: number): number`，返回 x²（使用箭头函数）。

2. 创建 `cube(x: number): number`，返回 x³。

3. 创建 `average(a: number, b: number): number`，返回两个数的平均值。

4. 创建 `clamp(value: number, min: number, max: number): number`，返回 value，但如果小于 min 则返回 min，大于 max 则返回 max。（AI 经常把数值限制在某个范围内！）

5. 创建 `sum(...numbers: number[]): number`，使用 rest 参数，对任意数量的参数求和。用 `sum(1, 2, 3, 4, 5)` 测试。

6. 用示例输入调用每个函数并打印结果。

## 💡 提示

- 箭头函数：`const square = (x: number): number => x * x;`
- Rest 参数：`function sum(...numbers: number[]): number { ... }`
- Clamp：`if (value < min) return min; if (value > max) return max; return value;`

## ✅ 完成标准

- [ ] 所有函数都使用正确的类型
- [ ] sum() 在 rest 参数下工作正常
- [ ] clamp() 能处理边界情况
- [ ] 代码无错误运行

## 🤖 AI 关联

AI 用 clamp 把分数限制在 0–1，或把评分限制在 1–5。求平均和求和用于聚合预测结果。这些简单函数在机器学习代码里到处可见！
