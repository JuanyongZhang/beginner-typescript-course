# 活动 3：历史记录分析器 📜

## 你的任务

模拟「观看历史」或「搜索历史」：一份用户「看过」的条目列表。做一个分析器：找出最常观看的、有多少个不同条目、以及首次出现的顺序。

## 你会练习什么

- 用数组存储历史（字符串）
- 找不重复的条目
- 统计出现次数
- 用 indexOf 找「首次出现位置」
- 可选：用对象/Map 计数，或嵌套循环

## 步骤

### 第 1 步：示例历史

创建示例历史（或让用户添加）：
`const history: string[] = ['Video A', 'Video B', 'Video A', 'Video C', 'Video A', 'Video B'];`

### 第 2 步：最常观看

统计每个条目出现次数，找出次数最多的。
提示：遍历数组，用对象存计数：`counts[item] = (counts[item] || 0) + 1`

或者更简单：对每个唯一条目，filter 并取 length。

### 第 3 步：唯一条目

得到不重复列表：用 Set 或循环时只加入未出现的。
`const unique: string[] = [...new Set(history)];`

### 第 4 步：首次观看顺序

对每个唯一条目，找第一次出现的索引：`history.indexOf(item)`
按这个索引排序，得到「首次观看顺序」。

### 第 5 步：输出报告

```
历史：[Video A, Video B, Video A, Video C, Video A, Video B]
最常观看：Video A（3 次）
唯一条目：3 个
首次观看顺序：Video A, Video B, Video C
```

### 第 6 步：可选 - 用户输入

让用户输入条目加入历史，输入「分析」时显示报告。

## 示例输出

```
--- 历史分析器 ---
最常观看：Video A（3 次）
唯一条目：3 个
首次观看顺序：Video A, Video B, Video C
```

## 进阶挑战

- 显示「前 3 名」最常观看
- 时间维度：假定每次观看有「时间戳」（简化为索引）
- 推荐「你可能漏看了」——相似位置但未观看的
- 把历史导出成字符串

## 小提示

- `new Set(history)` 得到不重复值；`[...set]` 转成数组
- 计数：`const counts: Record<string, number> = {};` 然后 `counts[x] = (counts[x]||0)+1`
- `indexOf` 返回第一次出现位置
- 按 indexOf 排序唯一列表：`unique.sort((a,b) => history.indexOf(a) - history.indexOf(b))`

## 完成检查

- [ ] 能找到最常观看及其次数
- [ ] 能得到唯一条目列表
- [ ] 能显示首次观看顺序
- [ ] 输出清晰易读
