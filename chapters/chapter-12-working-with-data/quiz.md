# Chapter 12 Quiz: Working with Data

## Question 1
What encoding should you use when reading a text file in Node.js?

**A)** 'binary'  
**B)** 'utf-8'  
**C)** 'ascii'  
**D)** No encoding needed  

<details><summary>Answer</summary>B - utf-8 is the standard for text files and supports Unicode.</details>

---

## Question 2
`fs.readFileSync` returns what by default without encoding?

**A)** A string  
**B)** A Buffer (binary)  
**C)** An array of lines  
**D)** A number  

<details><summary>Answer</summary>B - Without 'utf-8', it returns a Buffer. With 'utf-8', it returns a string.</details>

---

## Question 3
To parse a CSV line into columns, you typically:

**A)** Use JSON.parse  
**B)** Split by comma: line.split(',')  
**C)** Use a special CSV library only  
**D)** Read character by character  

<details><summary>Answer</summary>B - Simple CSV can be split by comma. (Real CSV needs to handle quoted commas.)</details>

---

## Question 4
When reading a CSV, the first row usually contains:

**A)** Data  
**B)** Headers (column names)  
**C)** Nothing  
**D)** Metadata  

<details><summary>Answer</summary>B - The first row is typically the header row with column names.</details>

---

## Question 5
`fs.writeFileSync` will:

**A)** Append to existing file  
**B)** Create the file if it doesn't exist, overwrite if it does  
**C)** Only work if file exists  
**D)** Always fail  

<details><summary>Answer</summary>B - writeFileSync creates or overwrites the file.</details>

---

## Question 6
Why does AI need to read data from files?

**A)** To train on datasets  
**B)** To save model checkpoints  
**C)** To load configuration  
**D)** All of the above  

<details><summary>Answer</summary>D - AI pipelines read training data, save models, and load config from files.</details>

---

## Question 7
Filtering data means:

**A)** Sorting it  
**B)** Keeping only rows that match a condition  
**C)** Deleting the file  
**D)** Writing to a new file  

<details><summary>Answer</summary>B - Filter keeps rows where condition is true.</details>

---

## Question 8
What does `__dirname` give you in Node.js?

**A)** The current working directory  
**B)** The directory containing the current script  
**C)** The user's home directory  
**D)** The project root  

<details><summary>Answer</summary>B - __dirname is the folder path of the current .js/.ts file.</details>

---

## Question 9
To compute an average from an array of numbers:

**A)** sum / length  
**B)** length / sum  
**C)** max - min  
**D)** sort and take first  

<details><summary>Answer</summary>A - average = sum of values / count of values.</details>

---

## Question 10
Data "preprocessing" in AI often includes:

**A)** Reading, filtering, cleaning data  
**B)** Only training the model  
**C)** Only testing  
**D)** Deleting old files  

<details><summary>Answer</summary>A - Preprocessing = load, filter, clean before training.</details>
