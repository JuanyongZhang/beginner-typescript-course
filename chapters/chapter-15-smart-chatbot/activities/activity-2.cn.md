# 活动 2：为聊天机器人添加记忆 🧠

## 你的任务

为聊天机器人添加**记忆**，使其能够：
1. 记住用户名字
2. 记住上一次的意图/话题
3. 根据这些上下文个性化回复

## 你将练习

- 在多轮对话中保持状态
- 从自然语言中提取信息（如 "My name is Alex"）
- 根据记忆生成条件性回复
- 正确更新记忆

## 步骤

### 第一步：定义记忆结构

```typescript
interface ChatbotMemory {
  userName: string | null;
  lastIntent: string | null;
  messageCount: number;
}
const memory: ChatbotMemory = { userName: null, lastIntent: null, messageCount: 0 };
```

### 第二步：提取名字

当用户说 "My name is Alex" 或 "I'm Jordan" 或 "Call me Sam" 时，提取并保存名字：

```typescript
function extractName(text: string): string | null {
  const m = text.match(/(?:my name is|i'm|i am|call me)\s+(\w+)/i);
  return m ? m[1] : null;
}
```

### 第三步：每轮更新记忆

处理每条消息后：
- 若提取到名字 → `memory.userName = name`
- `memory.lastIntent = intent`
- `memory.messageCount++`

### 第四步：在回复中使用记忆

- 若存在 `memory.userName` 时的问候："Hi again, Alex!"
- 告别："Goodbye, Alex! Come back soon!"
- 若用户问 "What's my name?" 且已知：回复 "Your name is Alex!"

## 挑战拓展

- 记住**最喜欢的话题**（例如反复问游戏相关）
- 记住**情绪**（开心/难过）并调整语气
- 添加 "forget" 命令清除记忆
- 将记忆保存到文件（进阶），实现跨运行持久化

## 提示

- 在生成回复之前更新记忆
- 构建问候/告别时检查 `memory.userName`
- 注意正则：`\w+` 匹配字母、数字和下划线

## 成功检查清单

- [ ] 能提取并保存名字
- [ ] 第二句及之后的问候能使用名字
- [ ] 告别能使用名字
- [ ] lastIntent 和 messageCount 正确更新
