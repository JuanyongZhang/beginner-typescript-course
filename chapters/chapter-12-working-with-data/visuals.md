# Chapter 12 Visuals: Working with Data

## 1. File Read Flow

```
   CSV File                    Program
┌─────────────┐           ┌──────────────┐
│ title,genre │           │ readFileSync │
│ Movie1,sci  │    →      │ split('\n')  │
│ Movie2,com  │           │ split(',')   │
└─────────────┘           └──────────────┘
                                  │
                                  ▼
                           Array of rows
```

## 2. CSV Structure

```
Row 0 (Header):  title, genre, rating, year
Row 1:           Stranger Things, sci-fi, 9.2, 2016
Row 2:           Wednesday, comedy, 8.5, 2022
...

Parse: line.split(',') → ["Stranger Things", "sci-fi", "9.2", "2016"]
```

## 3. Filter Pipeline

```
   All data
       │
       ▼
   [Filter by genre]
       │
       ▼
   [Filter by rating]
       │
       ▼
   Filtered result
```

## 4. Dashboard Flow

```
┌──────────┐  ┌──────────┐  ┌──────────┐
│movies.csv│  │students   │  │weather   │
└────┬─────┘  └────┬─────┘  └────┬─────┘
     │             │             │
     └─────────────┼─────────────┘
                   │
                   ▼
            Compute stats
            (avg, top 3, count)
                   │
                   ▼
            Format report
                   │
                   ▼
            Print + Write file
```

## 5. Path Example

```
__dirname = /path/to/chapter-12/examples
__dirname + "/../data/movies.csv"
= /path/to/chapter-12/data/movies.csv
```

## 6. AI Data Pipeline

```
Raw CSV → Parse → Filter → Clean → Train Model
   │        │        │        │         │
   └────────┴────────┴────────┴─────────┘
            Your code does these steps!
```
