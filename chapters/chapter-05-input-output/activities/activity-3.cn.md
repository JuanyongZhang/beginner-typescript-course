# 活动 3：简单命令处理器 ⚡

## 你的任务

做一个能接收用户命令并执行不同动作的程序——像一个小型终端或 AI 助手！

## 你会练习什么

- 处理用户输入的不同命令
- 用 if/else 处理多种情况
- 写一个不断询问命令的循环
- 搭建命令行界面（CLI）

## 步骤

### 第 1 步：创建命令循环

设置 readline，写一个函数，先问「输入命令：」，再根据回答执行操作。

### 第 2 步：实现 "hello" 命令

用户输入 `hello` 时，回复「你好！有什么可以帮到你？」

### 第 3 步：实现 "reverse" 命令

用户输入 `reverse` 时，再问一个词，然后把它倒着打印出来。
提示：用 for 循环：`for (let i = word.length - 1; i >= 0; i--)`

### 第 4 步：实现 "length" 命令

用户输入 `length` 时，再问一个词，并打印出它的字符个数。

### 第 5 步：实现 "quit" 命令

用户输入 `quit` 或 `exit` 时，说再见并调用 `rl.close()` 退出程序。

### 第 6 步：处理未知命令

如果用户输入其他内容，提示「未知命令。试试：hello, reverse, length, quit」。

### 第 7 步：保持循环运行

每次处理完一个命令（quit 除外）后，再次询问下一个命令！

## 示例会话

```
输入命令：hello
你好！有什么可以帮到你？

输入命令：reverse
输入一个词：TypeScript
倒过来：tpircSepyT

输入命令：length
输入一个词：amazing
这个词有 7 个字符！

输入命令：banana
未知命令。试试：hello, reverse, length, quit

输入命令：quit
再见！👋
```

## 进阶挑战

- 加 "uppercase" 命令：把一个词变成大写
- 加 "info" 命令：显示所有可用命令
- 加 "repeat" 命令：重复一个词 N 次
- 让命令不区分大小写（HELLO = hello）

## 小提示

- 用递归函数（在最后再次调用 processCommand）或循环
- 把命令存进变量，用 .toLowerCase() 做比较
- 倒序：循环从最后一个字符到第一个，拼成新字符串

## 完成检查

- [ ] hello、reverse、length、quit 都能工作
- [ ] 输入 quit 前程序一直运行
- [ ] 未知命令会显示提示
- [ ] reverse 能正确倒序任何词
- [ ] length 能正确统计字符数
