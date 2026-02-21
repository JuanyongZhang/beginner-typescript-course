# 活动 3：棋盘设计器 🎮

## 🎯 目标

设计一个简单的游戏棋盘（如 3×3 或 4×4），编写显示棋盘和统计棋子的函数。用 **元组** 表示坐标，用 **类型** 表示格子状态！

## 📋 要求

1. 定义格子类型：`type Cell = " " | "X" | "O"`（或用 enum：`enum Cell { Empty, X, O }`）。

2. 创建一个 3×3 棋盘（Cell 的二维数组），摆放一些 X 和 O，留一些空格。

3. 编写 `printBoard(board: Cell[][]): void`，按如下格式打印棋盘和行列标签：
   ```
     0 1 2
   0 X O
   1   X O
   2     X
   ```

4. 编写 `getCell(board: Cell[][], pos: [number, number]): Cell`，接收元组 [row, col]，返回该位置的格子。越界时返回 " " 或 Empty。

5. 编写 `countPiece(board: Cell[][], piece: Cell): number`，统计棋盘上指定棋子的数量。

6. 用你的示例棋盘进行测试。

## 💡 提示

- 元组：`const pos: [number, number] = [1, 2];`，其中 `pos[0]` 为行，`pos[1]` 为列
- 越界检查：`if (row < 0 || row >= board.length || col < 0 || col >= board[0].length) return " ";`
- countPiece：遍历所有格子，匹配时计数加 1

## ✅ 完成标准

- [ ] 定义了棋盘类型
- [ ] printBoard 能显示标签和网格
- [ ] getCell 能用元组工作并处理越界
- [ ] countPiece 返回正确数量
- [ ] 代码无错误运行

## 🤖 AI 关联

游戏 AI（国际象棋机器人、井字棋求解器）都用类似棋盘。它们用 getCell 来「查看」棋盘，用 countPiece 评估谁占优势！
