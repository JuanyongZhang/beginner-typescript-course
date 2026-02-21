# 活动 3：预测挑战 🔮

## 你的任务

制作一个**数字模式预测器**，根据一串数字预测下一个值。至少支持两种模式类型：
1. **等差** — 每次差相同（2, 4, 6, 8 → 10）
2. **重复** — 模式循环（1, 2, 3, 1, 2, 3 → 1）

## 你将练习

- 分析数字序列
- 检测模式（差值、重复）
- 根据过去数据做预测
- 处理边界情况

## 步骤

### 第一步：等差模式

若序列中相邻项差值恒定：
```typescript
// [2, 4, 6, 8] → 差为 2，下一个是 10
function predictArithmetic(nums: number[]): number | null {
  if (nums.length < 2) return null;
  const diff = nums[1] - nums[0];
  for (let i = 2; i < nums.length; i++) {
    if (nums[i] - nums[i - 1] !== diff) return null; // 不是等差
  }
  return nums[nums.length - 1] + diff;
}
```

### 第二步：重复模式

若序列重复某一段：
```typescript
// [1, 2, 3, 1, 2, 3, 1, 2, 3] → 下一个是 1
function predictRepeating(nums: number[]): number | null {
  for (let len = 1; len <= nums.length / 2; len++) {
    const pattern = nums.slice(0, len);
    let valid = true;
    for (let i = len; i < nums.length; i += len) {
      const chunk = nums.slice(i, i + len);
      if (chunk.length !== pattern.length || !chunk.every((v, j) => v === pattern[j])) {
        valid = false;
        break;
      }
    }
    if (valid) return pattern[(nums.length) % len];
  }
  return null;
}
```

### 第三步：合并两种方式

```typescript
function predictNext(nums: number[]): number | null {
  const arith = predictArithmetic(nums);
  if (arith !== null) return arith;
  return predictRepeating(nums);
}
```

### 第四步：测试

```typescript
console.log(predictNext([2, 4, 6, 8]));           // 10
console.log(predictNext([1, 2, 3, 1, 2, 3, 1, 2])); // 3
console.log(predictNext([5, 10, 15, 20]));         // 25
```

## 挑战拓展

- 添加**等比**模式（2, 4, 8, 16 → 32）
- 返回字符串如 `"Arithmetic (+2)"` 或 `"Repeating [1,2,3]"`，说明识别到的模式
- 支持**多步**模式（类似斐波那契：前两项相加）

## 提示

- 重复模式：模式长度必须能整除数组长度
- 等差：验证每对相邻项差值都相同
- 用 `nums.length % patternLen` 得到模式中下一个元素的下标

## 成功检查清单

- [ ] 等差序列能正确预测
- [ ] 重复序列能正确预测
- [ ] 无明显模式时返回 `null`
- [ ] 能处理短序列（等差至少 2 项，重复需足够长度）
