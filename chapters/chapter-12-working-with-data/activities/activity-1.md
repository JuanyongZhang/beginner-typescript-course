# Activity 1: CSV Data Reader 📂

## 🎯 Goal

Build a program that reads a CSV file, parses it, and displays a summary. Use the `fs` module and string splitting. AI reads training data from CSV files!

## 📋 Requirements

1. Use `import * as fs from 'fs'` and read `data/movies.csv` (or `data/students.csv`).

2. Split the content by newline to get lines. Filter out empty lines.

3. The first line is headers. Split it by comma and print: "Headers: [list]".

4. Parse each data row: split by comma. For movies: columns are title, genre, rating, year. For students: name, grade, score.

5. Print:
   - Total number of rows (excluding header)
   - First 3 data rows formatted nicely (e.g., "1. Title - Genre (Rating)")

6. Compute and print the average rating (movies) or average score (students) for the whole file.

## 💡 Hints

- `fs.readFileSync(path, 'utf-8')` returns the file as a string
- `text.split('\n')` for lines
- `line.split(',')` for columns
- parseFloat for rating/score
- Skip the first line (header) when computing average

## ✅ Success Criteria

- [ ] File is read successfully
- [ ] Headers and first rows are displayed
- [ ] Average is computed correctly
- [ ] Code runs without errors

## 🤖 AI Connection

AI training data often comes as CSV: one row per example, columns = features. Your reader does the first step of any ML pipeline: load the data!
