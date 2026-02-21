# 活动 3：文本分析器

## 目标
创建一个报告字符串统计的简单文本分析器（像 NLP 工具！）

## 说明
创建 `text_analyzer.ts`：

1. 分析一个字符串（例如："AI will change the world in amazing ways"）

2. 报告：
   - 总字符数（`.length`）
   - 单词数（按空格分割）
   - 大写版本
   - 小写版本
   - 前 10 个字符（`.slice(0, 10)`）
   - 后 5 个字符（`.slice(-5)`）

3. 所有输出使用模板字面量

## 预期输出
```
文本：AI will change the world in amazing ways
字符数：38
单词数：8
大写：AI WILL CHANGE THE WORLD...
前 10 字符：AI will ch
后 5 字符：ways
```
