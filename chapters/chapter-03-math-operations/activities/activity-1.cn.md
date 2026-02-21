# 活动 1：电影匹配分数

## 目标
计算两个用户电影评分的相似度（就像 Netflix 那样！）

## 说明
创建 `movie_match.ts`：

1. 为用户 A 和 B 创建评分变量（1-10 分）：
   - `actionRatingA` 和 `actionRatingB`
   - `comedyRatingA` 和 `comedyRatingB`
   - `horrorRatingA` 和 `horrorRatingB`

2. 计算每个类型的差异：
   `const actionDiff = Math.abs(actionRatingA - actionRatingB)`

3. 计算平均差异

4. 转换为相似度：`1 - (avgDiff / 10)`

5. 使用 `.toFixed(1)` 以百分比显示结果

## 示例数值
用户 A：动作=8，喜剧=6，恐怖=3
用户 B：动作=7，喜剧=8，恐怖=4

## 预期输出
```
用户 A 评分：动作=8，喜剧=6，恐怖=3
用户 B 评分：动作=7，喜剧=8，恐怖=4
相似度：86.7%
你们口味相似！🎬
```

## 额外挑战
添加第 4 个类型并重新计算！
