# 活动 3：AI 预测模块 🤖

## 🎯 目标

编写一个迷你「AI」模块，包含两个函数：一个用于预测类别，一个用于计算置信度。练习把多个函数组合起来！

## 📋 要求

1. **classifyEmoji(text: string): string**
   - 若 text 包含 "happy"、"love" 或 "cool" → 返回 "😊"
   - 若 text 包含 "sad"、"angry" 或 "bad" → 返回 "😢"
   - 否则 → 返回 "😐"

2. **confidenceScore(matches: number, totalKeywords: number): number**
   - 根据 matches/totalKeywords 返回 0–100 的分数
   - 公式：`(matches / totalKeywords) * 100`，四舍五入
   - 若 totalKeywords 为 0，返回 0

3. **predictWithConfidence(text: string): void**（或返回一个对象）
   - 调用 classifyEmoji 得到 emoji
   - 统计匹配到的关键词数量（可写死 3 个正面、3 个负面词）
   - 用 matches 和 6（要检查的关键词总数）调用 confidenceScore
   - 打印："Prediction: [emoji] | Confidence: [score]%"

4. 用以下文本测试："I feel so happy today!"、"This is bad and angry"、"The weather is nice"。

## 💡 提示

- 用 `.includes()` 检查关键词
- confidenceScore：`Math.round((matches / totalKeywords) * 100)`
- 在 predictWithConfidence 中遍历关键词并统计匹配数

## ✅ 完成标准

- [ ] classifyEmoji 对各种情况返回正确的 emoji
- [ ] confidenceScore 计算正确（例如 2/6 ≈ 33%）
- [ ] predictWithConfidence 打印格式化的输出
- [ ] 代码无错误运行

## 🤖 AI 关联

真正的 AI 会同时返回预测和置信度：「我有 95% 的把握这是一只猫。」你的模块用简单的方式实现了同样的思路！
