# 活动 1：用户名生成器

## 目标
使用字符串操作构建 AI 风格的用户名生成器。

## 说明
创建 `username_gen.ts`：

1. 从以下变量开始：
   - `firstName = "Alex"`
   - `lastName = "Smith"`
   - `birthYear = 2011`
   - `favoriteNumber = 7`

2. 生成 4 种不同的用户名风格：
   - 风格 1：姓+名+年份（如 "AlexSmith2011"）
   - 风格 2：名的前 3 字母+姓+数字（如 "AleSmith7"）
   - 风格 3：反转的名+年份（如 "xelA2011"）
   - 风格 4：小写 名_姓（如 "alex_smith"）

## 提示
- 用 `firstName.slice(0, 3)` 获取前 3 个字符
- 用 `firstName.split("").reverse().join("")` 反转
- 用 `.toLowerCase()` 转小写
- 用 `String(birthYear)` 转换数字以便连接

## 预期输出
```
=== 用户名选项 ===
选项 1：AlexSmith2011
选项 2：AleSmith7
选项 3：xelA2011
选项 4：alex_smith
```
