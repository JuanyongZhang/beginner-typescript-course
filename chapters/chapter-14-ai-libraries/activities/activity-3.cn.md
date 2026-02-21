# 活动 3：数据处理流水线 📊

## 你的任务

制作一个**数据处理流水线**，实现：
1. 接收 JSON 输入（字符串）
2. 解析 JSON
3. 转换/过滤数据
4. 输出格式化结果（可选导出为 JSON）

## 你将练习

- `JSON.parse()` 和 `JSON.stringify()`
- 遍历对象数组
- 过滤和映射数据
- 构建多步骤流水线

## 步骤

### 第一步：定义输入格式

使用如下示例 JSON（或类似结构）：

```json
{
  "products": [
    {"name": "Widget A", "price": 10, "category": "tools"},
    {"name": "Gadget B", "price": 25, "category": "electronics"},
    {"name": "Tool C", "price": 15, "category": "tools"}
  ]
}
```

### 第二步：解析和校验

```typescript
const jsonString = `{"products": [...]}`;
let data;
try {
  data = JSON.parse(jsonString);
} catch (e) {
  console.log("Invalid JSON!");
  process.exit(1);
}
```

### 第三步：转换数据

- **Filter**：只保留 price > 12 的商品
- **Map**：添加 `formatted` 字段："Name - $XX"
- **Reduce**：计算过滤后商品的总价

### 第四步：输出结果

- 打印摘要（数量、总价、名称列表）
- 可选：用 `JSON.stringify(data, null, 2)` 导出过滤后的数据为 JSON

### 示例输出

```
Loaded 3 products
After filter (price > 12): 2 products
- Gadget B - $25
- Tool C - $15
Total: $40
```

## 挑战拓展

- 添加第二次转换：按价格从低到高排序
- 支持多类别：按 category 过滤
- 从文件读取（如已学过可使用 `fs.readFileSync`）

## 提示

- `data.products.filter(p => p.price > 12)`
- `data.products.map(p => ({ ...p, formatted: `${p.name} - $${p.price}` }))`
- `filtered.reduce((sum, p) => sum + p.price, 0)`

## 成功检查清单

- [ ] 解析 JSON，非法输入时不崩溃
- [ ] 过滤逻辑正确
- [ ] Map 正确添加格式化字符串
- [ ] Reduce 正确计算总价
- [ ] 输出清晰准确
