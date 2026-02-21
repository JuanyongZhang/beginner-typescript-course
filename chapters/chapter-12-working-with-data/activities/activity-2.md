# Activity 2: Data Filter & Search 🔍

## 🎯 Goal

Read a CSV file, filter rows by conditions, and search for matches. AI preprocesses data by filtering out bad examples or selecting relevant rows!

## 📋 Requirements

1. Read `data/movies.csv` and parse it into an array of objects (or arrays). Each row: { title, genre, rating, year }.

2. Implement filters:
   - `filterByGenre(movies, genre)`: return movies matching that genre (partial match OK, e.g., "sci" matches "sci-fi")
   - `filterByMinRating(movies, minRating)`: return movies with rating >= minRating

3. Implement search: `searchByTitle(movies, keyword)`: return movies whose title contains the keyword (case-insensitive).

4. Run these and print:
   - All sci-fi movies (or similar genre)
   - All movies with rating >= 8.5
   - Search for "Wednesday" (or another title)

5. Write the filtered results to a file `data/filtered-results.txt` (one movie per line).

## 💡 Hints

- `.toLowerCase().includes(keyword)` for case-insensitive search
- Filter: `movies.filter(m => m.genre.includes(genre))`
- Writing: `fs.writeFileSync(path, content, 'utf-8')`

## ✅ Success Criteria

- [ ] All filter functions work
- [ ] Search returns correct matches
- [ ] Results written to file
- [ ] Code runs without errors

## 🤖 AI Connection

Data preprocessing = filter + search + clean. Before training, ML engineers filter bad data, search for specific subsets, and save cleaned datasets. You're doing the same!
