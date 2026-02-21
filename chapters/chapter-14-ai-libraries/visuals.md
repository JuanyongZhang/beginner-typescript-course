# Chapter 14: Visual Aids

## 1. npm Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  npm install│ ──► │  package in  │ ──► │ import in   │
│  package-x  │     │  node_      │     │  your code  │
│             │     │  modules/   │     │             │
└─────────────┘     └─────────────┘     └─────────────┘
```

## 2. Math.random() Range

```
0.0 ─────────────────────────────────────── 1.0
     │                                    │
     │  Math.random() gives value here     │
     │  (never exactly 1.0)               │
     └────────────────────────────────────┘
```

## 3. Date Object Structure

```
new Date(2025, 5, 21)
         │    │   │
         │    │   └── day of month (1-31)
         │    └────── month (0-11) ⚠️ January=0!
         └─────────── year
```

## 4. JSON Parse / Stringify

```
JSON String                    JavaScript Object
"{\"name\":\"Alex\"}"    ──►   { name: "Alex" }
       JSON.parse()

{ name: "Alex" }          ──►   "{\"name\":\"Alex\"}"
       JSON.stringify()
```

## 5. Library Dependency Tree

```
Your App
├── lodash (utilities)
├── date-fns (dates)
└── axios (HTTP)
    └── (axios's own dependencies)
```
