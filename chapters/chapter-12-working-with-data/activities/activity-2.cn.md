# 活动 2：数据过滤与搜索 🔍

## 🎯 目标

读取 CSV 文件，按条件过滤行，并做关键词搜索。AI 通过过滤坏样本或选取相关行来预处理数据！

## 📋 要求

1. 读取 `data/movies.csv` 并解析为对象数组（或数组的数组）。每行：{ title, genre, rating, year }。

2. 实现过滤函数：
   - `filterByGenre(movies, genre)`：返回符合该类型的电影（支持部分匹配，如 "sci" 匹配 "sci-fi"）
   - `filterByMinRating(movies, minRating)`：返回评分 >= minRating 的电影

3. 实现搜索：`searchByTitle(movies, keyword)`：返回标题包含关键词的电影（不区分大小写）。

4. 调用这些函数并打印：
   - 所有科幻片（或类似类型）
   - 所有评分 >= 8.5 的电影
   - 搜索 "Wednesday"（或其他片名）

5. 将过滤结果写入文件 `data/filtered-results.txt`（每行一部电影）。

## 💡 提示

- `.toLowerCase().includes(keyword)` 做不区分大小写的搜索
- 过滤：`movies.filter(m => m.genre.includes(genre))`
- 写入：`fs.writeFileSync(path, content, 'utf-8')`

## ✅ 完成标准

- [ ] 所有过滤函数都工作正常
- [ ] 搜索返回正确匹配
- [ ] 结果已写入文件
- [ ] 代码无错误运行

## 🤖 AI 关联

数据预处理 = 过滤 + 搜索 + 清洗。训练前，ML 工程师会过滤脏数据、搜索特定子集并保存清洗后的数据集。你在做同样的事！
