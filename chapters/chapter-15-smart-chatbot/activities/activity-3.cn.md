# 活动 3：个性模块 🎭

## 你的任务

为聊天机器人添加**个性模块**，使其能在不同语气之间切换：
- **正式** — "您好。请问有什么可以帮您？"
- **友好** — "Hey! 有什么需要帮忙的吗？"
- **搞笑** — "Yo! 🤪 准备好一起玩了吗？"

## 你将练习

- 按个性组织回复集合
- 参数化回复生成
- 使聊天机器人可配置
- 保持代码可维护

## 步骤

### 第一步：定义个性

```typescript
type Personality = "formal" | "friendly" | "silly";

const responsesByPersonality: Record<Personality, Record<string, string[]>> = {
  formal: {
    greeting: ["Good day. How may I assist you?", "Greetings. What do you need?"],
    goodbye: ["Farewell. Have a pleasant day.", "Goodbye. Take care."],
    // ...
  },
  friendly: {
    greeting: ["Hey! What's up? 👋", "Hi! How can I help?"],
    goodbye: ["Bye! Talk soon! 👋", "See you later!"],
    // ...
  },
  silly: {
    greeting: ["Yo! 🤪 Ready for fun?!", "Helloooo! *waves*"],
    goodbye: ["Peace out! ✌️", "Later, alligator! 🐊"],
    // ...
  },
};
```

### 第二步：添加个性参数

```typescript
let currentPersonality: Personality = "friendly";

function getResponse(intent: string, personality: Personality): string {
  const options = responsesByPersonality[personality][intent]
    ?? responsesByPersonality[personality]["unknown"];
  return options[Math.floor(Math.random() * options.length)];
}
```

### 第三步：允许切换

当用户说 "Be formal" 或 "Act silly" 时，更新 `currentPersonality`：

```typescript
if (lower.includes("be formal") || lower.includes("formal mode")) {
  currentPersonality = "formal";
  return "I'll be more formal from now on.";
}
```

### 第四步：测试全部三种

运行聊天机器人并切换个性。确认语气有明显变化！

## 挑战拓展

- 添加 **supportive** 个性（共情、鼓励）
- 添加 **robot** 个性（简短、机械式回复）
- 开始时让用户选择：1=正式，2=友好，3=搞笑
- 在记忆中保存首选个性

## 提示

- 不同个性使用相同意图，只改变措辞
- 缺失意图时使用默认回复
- 一个“切换”意图可处理 "be formal", "act silly" 等

## 成功检查清单

- [ ] 至少 3 种个性，用词明显不同
- [ ] 可通过用户命令切换个性
- [ ] 每种个性都有各意图的回复
- [ ] 语气差异明显
