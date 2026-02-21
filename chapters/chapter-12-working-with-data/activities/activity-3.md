# Activity 3: Mini Data Dashboard 📊

## 🎯 Goal

Build a simple text-based "dashboard" that reads multiple CSV files, computes statistics, and prints a formatted report. AI monitoring dashboards show metrics from data files!

## 📋 Requirements

1. Read at least 2 of: `movies.csv`, `students.csv`, `weather.csv`.

2. For each file, compute:
   - **Movies**: count, average rating, top 3 by rating
   - **Students**: count, average score, top 3 by score
   - **Weather**: count, average temp, count of "sunny" days

3. Print a formatted report like:
   ```
   === Data Dashboard ===
   
   📽️ Movies: 20 total, avg 8.2
      Top: Stranger Things (9.2), ...
   
   🎓 Students: 15 total, avg 87.5
      Top: Skyler (98), ...
   
   🌤️ Weather: 14 days, avg 5.8°C, 4 sunny days
   ```

4. Write the full report to `data/dashboard-report.txt`.

5. Bonus: Add a "summary" line at the end with total records across all files.

## 💡 Hints

- Create a function `loadAndParseCSV(path)` that returns rows
- Use `.sort()` and `.slice(0, 3)` for top 3
- Use template literals for formatted output

## ✅ Success Criteria

- [ ] Reads 2+ CSV files
- [ ] Computes correct statistics
- [ ] Formatted output displayed
- [ ] Report written to file
- [ ] Code runs without errors

## 🤖 AI Connection

ML ops dashboards read logs, metrics, and datasets to show model performance. Your dashboard is a tiny version: read data → compute stats → display!
