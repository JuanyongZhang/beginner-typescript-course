# 活动 2：文本分类器 📝

## 你的任务

制作一个**文本分类器**，将消息归入不同类别。你的分类器应能识别：
- **问候** (hello, hi, hey, bye)
- **问题** (what, how, why, when, where, ?)
- **抱怨** (bad, terrible, awful, hate, slow)
- **表扬** (great, amazing, love, awesome, best)

## 你将练习

- 使用 `includes()` 和 `toLowerCase()` 做模式匹配
- 用 Map 或对象组织规则
- 返回多个可能的标签
- 编写可复用的分类函数

## 步骤

### 第一步：定义类别

创建一个将类别名映射到关键词列表的结构：

```typescript
const rules: Map<string, string[]> = new Map([
  ["greeting", ["hello", "hi", "hey", "bye"]],
  ["question", ["what", "how", "why", "when", "where", "?"]],
  // 添加 complaint 和 compliment 类别...
]);
```

### 第二步：编写分类函数

```typescript
function classify(text: string): string[] {
  const lower = text.toLowerCase();
  const labels: string[] = [];
  // 遍历规则，把匹配的类别加入 labels
  return labels.length > 0 ? labels : ["unknown"];
}
```

### 第三步：用示例消息测试

```typescript
console.log(classify("Hello, how are you?"));     // ["greeting", "question"]
console.log(classify("This service is terrible")); // ["complaint"]
console.log(classify("I love your app!"));         // ["compliment"]
console.log(classify("The sky is blue."));         // ["unknown"]
```

### 第四步：处理边界情况

- 空字符串 → `["unknown"]`
- 无匹配消息 → `["unknown"]`
- 匹配多个类别 → 返回全部匹配

## 挑战拓展

- 添加**优先级**，只返回“最佳”匹配
- 添加**置信度分数**（如“4 个关键词中匹配了 2 个”）
- 新增一个类别如 **request**（please, could you, can you）

## 提示

- 用 `lower.includes(keyword)` 检查每个关键词
- 避免重复标签：`if (!labels.includes(category))`
- 可用 `for (const [category, keywords] of rules)` 遍历

## 成功检查清单

- [ ] 四个类别都能正确识别
- [ ] 多标签消息（问候 + 问题）正确
- [ ] 未知消息返回 `["unknown"]`
- [ ] 大小写不敏感（HELLO = hello）
