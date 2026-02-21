# 活动 2：关键词检测器

## 目标
构建 AI 系统用于分类的简单关键词检测器。

## 说明
创建 `keyword_detector.ts`：

1. 创建 `message` 变量（例如：「我喜欢打电子游戏和看电影」用英文测试）

2. 定义关键词类别：
   - 游戏：["game", "gaming", "play", "video"]
   - 电影：["movie", "film", "watch", "cinema"]
   - 音乐：["music", "song", "listen", "band"]

3. 检查消息匹配了哪些类别
4. 显示找到的类别

5. 使用 `.toLowerCase()` 使 "GAME" 和 "game" 都能匹配

## 预期输出
```
消息：I love playing video games and watching movies
找到的类别：游戏、电影
```
