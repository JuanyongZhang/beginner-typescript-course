# 活动 2：日期计算器 📅

## 你的任务

制作一个**日期计算器**，实现：
1. 根据生日计算年龄
2. 计算到未来某事件的天数
3. 计算两个日期之间的天数差

## 你将练习

- 创建 `Date` 对象
- 使用 `getTime()`、`getFullYear()`、`getMonth()`、`getDate()`
- 日期运算（毫秒 → 天）
- 处理月份下标（0-11！）

## 步骤

### 第一步：年龄计算器

```typescript
function calculateAge(birthYear: number, birthMonth: number, birthDay: number): number {
  const birth = new Date(birthYear, birthMonth - 1, birthDay);  // 月份：0-11
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  // 若今年生日还没到，则减 1
  if (today.getMonth() < birth.getMonth() ||
      (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}
```

### 第二步：距离某事件的天数

```typescript
function daysUntil(year: number, month: number, day: number): number {
  const event = new Date(year, month - 1, day);
  const now = new Date();
  const ms = event.getTime() - now.getTime();
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}
```

### 第三步：两个日期之间的天数

```typescript
function daysBetween(
  y1: number, m1: number, d1: number,
  y2: number, m2: number, d2: number
): number {
  const date1 = new Date(y1, m1 - 1, d1);
  const date2 = new Date(y2, m2 - 1, d2);
  const ms = Math.abs(date2.getTime() - date1.getTime());
  return Math.floor(ms / (1000 * 60 * 60 * 24));
}
```

### 第四步：测试并输出

```typescript
console.log("Age:", calculateAge(2012, 6, 15));
console.log("Days until Christmas:", daysUntil(2025, 12, 25));
console.log("Days between Jan 1 and Jun 21:", daysBetween(2025, 1, 1, 2025, 6, 21));
```

## 挑战拓展

- 添加“几周几天”格式：“还有 3 周零 4 天……”
- 处理已过去的事件（返回负数或“已过去”）
- 为重要事件显示“年、月、日”倒计时

## 提示

- `Date` 中月份从 0 开始：1 月 = 0，12 月 = 11
- 1 天 = 1000 × 60 × 60 × 24 毫秒
- “距离某天”用 `Math.ceil`（不足一天算一天），“两日之间”用 `Math.floor`

## 成功检查清单

- [ ] 年龄正确（考虑今年生日是否已过）
- [ ] 到未来事件的天数正确
- [ ] 两日期之间天数与顺序无关
- [ ] 月份下标使用正确
