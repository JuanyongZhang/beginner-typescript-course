# Chapter 12: Working with Data - Files and Datasets

## 🤖 Did You Know?

ChatGPT was trained on **trillions** of words from files and the web! AI learns from data stored in files. You'll learn to read CSV files, filter data, and build a mini dashboard - the same skills data scientists use!

---

## 🎯 Learning Objectives

By the end of this chapter, you will:

1. **Read** text and CSV files using Node.js `fs` module
2. **Write** data to files
3. **Parse** CSV format (split by commas)
4. **Filter and analyze** datasets
5. **Sort** data and compute simple statistics
6. Connect file I/O to **AI training datasets** and **data preprocessing**

---

## 📖 Why Work with Files?

### AI Needs Data

- **Training data**: CSV files with examples (e.g., movie reviews → sentiment)
- **Configuration**: JSON files with model settings
- **Logs**: Text files for debugging

### File I/O in TypeScript/Node.js

```typescript
import * as fs from 'fs';

// Read file (returns string)
const content = fs.readFileSync('data.txt', 'utf-8');

// Write file
fs.writeFileSync('output.txt', 'Hello!');
```

---

## 🔑 Key Concepts

### 1. Reading Files

```typescript
import * as fs from 'fs';
const text = fs.readFileSync('data/movies.csv', 'utf-8');
const lines = text.split('\n');
```

### 2. CSV Parsing

```typescript
// First line = headers, rest = data rows
const headers = lines[0].split(',');
const rows = lines.slice(1).map(line => line.split(','));
```

### 3. Filtering Data

```typescript
const highRated = rows.filter(row => parseFloat(row[2]) >= 8);
```

### 4. Writing Files

```typescript
fs.writeFileSync('results.txt', outputContent);
```

### 5. Path Considerations

- Use relative paths: `'./data/movies.csv'`
- File must exist for read; write creates if missing
- `utf-8` encoding for text files

---

## 🤖 AI Connection

| Task | File Type | AI Use |
|------|-----------|--------|
| Training data | CSV | Features and labels |
| Model config | JSON | Hyperparameters |
| Preprocessing | Read → filter → write | Clean data for training |
| Dashboards | Read → analyze → report | Monitor model performance |

---

## 📚 Examples Overview

- **01-read-file.ts**: Read text and CSV files
- **02-write-file.ts**: Write data to files
- **03-filter-data.ts**: Filter and process data
- **04-sort-analyze.ts**: Sort and analyze datasets
- **05-data-dashboard.ts**: Simple text-based dashboard

---

## ⚠️ Common Mistakes

1. **Forgetting encoding**: Use `'utf-8'` for readFileSync
2. **Wrong path**: Check file path (relative to where you run the script)
3. **Empty lines**: Filter out empty lines when parsing CSV
4. **Header row**: Skip or handle headers separately

---

## ✅ Self-Assessment Checklist

Before moving on, can you:

- [ ] Read a file and split into lines?
- [ ] Parse a CSV (split by comma)?
- [ ] Filter rows by a condition?
- [ ] Write results to a file?
- [ ] Explain how AI uses data from files?

---

## 🚀 What's Next?

You've completed the core TypeScript + AI fundamentals! Next steps: build a **capstone project** (chatbot, recommender, or data analyzer) using everything you've learned!
