# Chapter 11 Visuals: Matrices and Nested Arrays

## 1. 2D Array Indexing

```
     Col 0   Col 1   Col 2
     ┌───┐   ┌───┐   ┌───┐
Row 0│ 1 │   │ 2 │   │ 3 │
     └───┘   └───┘   └───┘
     ┌───┐   ┌───┐   ┌───┐
Row 1│ 4 │   │ 5 │   │ 6 │
     └───┘   └───┘   └───┘
     ┌───┐   ┌───┐   ┌───┐
Row 2│ 7 │   │ 8 │   │ 9 │
     └───┘   └───┘   └───┘

matrix[1][2] = 6
```

## 2. Image as Matrix

```
Grayscale Image (4x4)
  0   64  128 255
 64  128  192 255
128  192  255 192
255  255  192 128

Each number = brightness (0=black, 255=white)
```

## 3. Transpose Visualization

```
Original:          Transposed:
[1 2 3]            [1 4 7]
[4 5 6]      →     [2 5 8]
[7 8 9]            [3 6 9]

Rows become columns!
```

## 4. Tuple for Coordinates

```
pos: [number, number] = [2, 3]

     pos[0]=2 (row)
     pos[1]=3 (col)

     col →
row  [ ] [ ] [ ] [x]
 ↓   [ ] [ ] [ ] [ ]
      [ ] [ ] [ ] [ ]
```

## 5. Enum for Cell States

```
enum Cell { Empty, X, O }
//         = 0    =1  =2

Board: Cell[][]
[O][X][ ]
[ ][O][X]
[X][ ][ ]
```

## 6. Nested Loop Order

```
for (row = 0; row < 3; row++)       ← outer: go row by row
  for (col = 0; col < 3; col++)     ← inner: go col by col
    process(matrix[row][col])

Visit order: (0,0) (0,1) (0,2) (1,0) (1,1) (1,2) (2,0) (2,1) (2,2)
```
