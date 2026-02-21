# 活动 2：矩阵计算器 📐

## 🎯 目标

编写与二维矩阵相关的函数：创建、相加，以及求所有元素之和。使用 **enum** 表示操作类型！

## 📋 要求

1. 创建函数 `createMatrix(rows: number, cols: number, fill: number): number[][]`，返回用给定数字填满的矩阵。例如 `createMatrix(2, 3, 0)` → `[[0,0,0],[0,0,0]]`。

2. 创建 `sumMatrix(m: number[][]): number`，返回所有元素的和。

3. 创建 `addMatrices(a: number[][], b: number[][]): number[][]`，对两个同尺寸矩阵逐元素相加。

4. 使用 enum：
   ```typescript
   enum Op { Create, Sum, Add }
   ```
   再写一个函数 `applyOp(op: Op, ...args): any`：
   - 若为 Create：用 args 调用 createMatrix
   - 若为 Sum：用 args 调用 sumMatrix
   - 若为 Add：用 args 调用 addMatrices

5. 用示例矩阵测试以上所有操作。

## 💡 提示

- createMatrix：`for (let r=0; r<rows; r++) { result[r] = []; for (let c=0; c<cols; c++) result[r][c] = fill; }`
- sumMatrix：嵌套循环，把每个格子加到总和
- addMatrices：假定尺寸相同，计算 a[r][c] + b[r][c]

## ✅ 完成标准

- [ ] createMatrix 对任意行列数都有效
- [ ] sumMatrix 返回正确的总和
- [ ] addMatrices 在 2x2 等规模上工作正常
- [ ] 使用 enum 选择操作
- [ ] 代码无错误运行

## 🤖 AI 关联

神经网络不断对矩阵做加减和求和。矩阵运算是深度学习的核心。你的计算器做的就是同样的运算，只是矩阵更小！
