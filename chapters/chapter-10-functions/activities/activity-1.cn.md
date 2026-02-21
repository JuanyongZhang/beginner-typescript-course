# 活动 1：制作问候语生成器 👋

## 🎯 目标

编写能生成不同问候语的函数，练习函数声明、参数和返回类型。聊天机器人用类似的函数来个性化消息！

## 📋 要求

1. 编写函数 `greet(name: string): string`，返回 `"Hello, [name]!"`。

2. 编写函数 `greetFormal(name: string, title: string): string`，返回 `"Good day, [title] [name]."`（例如 "Good day, Mr. Smith."）。

3. 编写函数 `greetTime(name: string, timeOfDay: string = "day"): string`，返回 `"Good [timeOfDay], [name]!"`。使用默认值 "day"，使 `greetTime("Alex")` 得到 "Good day, Alex!"。

4. 用示例数据调用以上三个函数并打印结果。

## 💡 提示

- 使用模板字符串：`` `Hello, ${name}!` ``
- 默认参数：`timeOfDay: string = "day"`
- 在函数内 return 字符串，不要在函数内 console.log（在调用时再打印）

## ✅ 完成标准

- [ ] 所有三个函数都有正确的类型
- [ ] greetTime 的默认参数工作正常
- [ ] 每次调用的输出正确
- [ ] 代码无错误运行

## 🤖 AI 关联

聊天机器人会个性化问候：「早上好，小明！」或「晚上好，小红！」。它们使用和你类似的函数，再加上检测时间和用户名的逻辑！
