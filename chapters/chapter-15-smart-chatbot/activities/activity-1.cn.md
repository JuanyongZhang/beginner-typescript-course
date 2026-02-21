# 活动 1：构建意图检测器 🎯

## 你的任务

制作一个**鲁棒的意图检测器**，能从用户消息中识别至少 5 种不同意图。检测器应为每条输入返回清晰的意图字符串。

## 你将练习

- 使用 `includes()`、`match()`、正则进行模式匹配
- 组织关键词规则
- 处理边界情况（空输入、未知意图）
- 类型安全的意图类型

## 步骤

### 第一步：定义意图

选择至少 5 种意图。示例：
- `greeting` — hello, hi, hey
- `goodbye` — bye, see you, exit
- `question` — 包含 "?"
- `request_help` — help, assist, how do I
- `request_joke` — joke, funny
- `compliment` — great, awesome, love
- `complaint` — bad, hate, terrible

### 第二步：创建函数

```typescript
type Intent = "greeting" | "goodbye" | "question" | "request_help" | "unknown";

function detectIntent(text: string): Intent {
  const lower = text.toLowerCase().trim();
  if (lower.length === 0) return "unknown";
  // 在此添加规则...
  return "unknown";
}
```

### 第三步：设置优先级

部分消息匹配多个规则（如 "Hello, can you help?"）。决定哪种意图优先。常见做法：先检查 goodbye，再 greeting，再具体请求，再 question，最后 unknown。

### 第四步：用 10+ 条消息测试

```typescript
const tests = ["Hello!", "Bye", "What is TypeScript?", "Tell me a joke", ...];
for (const t of tests) {
  console.log(`"${t}" → ${detectIntent(t)}`);
}
```

## 挑战拓展

- 添加 `request_weather` — weather, temperature, forecast
- 添加 `request_recommendation` — recommend, suggest, what should I
- 处理变体："hi there", "hey!!", "HELLO"
- 返回置信度（如强匹配 0.8，弱匹配 0.3）

## 提示

- 用 `lower.includes("word")` 做简单关键词检查
- 用 `lower.match(/pattern/)` 做正则匹配
- 顺序重要：先检查最具体的意图

## 成功检查清单

- [ ] 至少识别 5 种意图
- [ ] 空/空格返回 "unknown"
- [ ] 大小写不敏感（HELLO = hello）
- [ ] 常见短语无误判
