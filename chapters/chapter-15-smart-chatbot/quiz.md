# Chapter 15 Quiz: Build a Smart Chatbot

## Question 1 (Easy)
**What is "intent" in a chatbot?**
- A) The programming language used
- B) What the user wants (greeting, question, request, etc.)
- C) The chatbot's name
- D) The color of the text

<details>
<summary>Answer</summary>
**B** — Intent is the user's goal. "Hello" → greeting intent. "What time?" → time intent.
</details>

---

## Question 2 (Easy)
**What are the three main steps in a chatbot loop?**
- A) Save, load, delete
- B) Input, process, output
- C) Start, run, stop
- D) Type, think, speak

<details>
<summary>Answer</summary>
**B** — Read user input, process (detect intent, generate reply), output the response.
</details>

---

## Question 3 (Medium)
**Why is memory important in a chatbot?**
- A) To use more RAM
- B) To remember the user's name and context for personalized replies
- C) To run faster
- D) Memory is not important

<details>
<summary>Answer</summary>
**B** — Memory lets the bot say "Hi again, Alex!" and remember what was discussed.
</details>

---

## Question 4 (Medium)
**How does rule-based intent detection work?**
- A) It uses neural networks
- B) It checks keywords and patterns (e.g., "hello" → greeting)
- C) It guesses randomly
- D) It asks the user to clarify

<details>
<summary>Answer</summary>
**B** — We define rules: if text includes X, intent is Y. Like a flowchart.
</details>

---

## Question 5 (Medium)
**What does "personalization" mean in a chatbot?**
- A) Making the chatbot run on a personal computer
- B) Using the user's name and preferences to tailor responses
- C) Making the chatbot private
- D) Adding more emojis

<details>
<summary>Answer</summary>
**B** — Personalization = "Hi Alex!" instead of "Hi!", or remembering favorite topics.
</details>

---

## Question 6 (Hard)
**Why might we use multiple response options per intent?**
- A) To confuse the user
- B) To pick randomly and make replies feel less repetitive
- C) To use more memory
- D) To slow down the chatbot

<details>
<summary>Answer</summary>
**B** — Variety: "Hi!" vs "Hello!" vs "Hey!" — feels more natural than always the same.
</details>

---

## Question 7 (Easy)
**Which regex pattern could extract a name from "My name is Alex"?**
- A) `/name/`
- B) `/my name is (\w+)/i`
- C) `/alex/`
- D) `/is/`

<details>
<summary>Answer</summary>
**B** — `(\w+)` captures the name. The `i` flag makes it case-insensitive.
</details>

---

## Question 8 (Hard)
**What is "context" in a conversation?**
- A) The file where the code is saved
- B) Earlier messages and facts that affect how we respond
- C) The font size
- D) The programming context (Node.js, etc.)

<details>
<summary>Answer</summary>
**B** — Context = "In Boston" + "What's the weather?" → we mean Boston's weather.
</details>

---

## Question 9 (Medium)
**How do voice assistants like Siri detect intent?**
- A) They don't detect intent
- B) They use rule-based patterns like our chatbot
- C) They use ML models (more advanced) but the idea is the same
- D) They read the user's mind

<details>
<summary>Answer</summary>
**C** — Real assistants use ML for better accuracy, but the flow (speech → intent → action) is the same.
</details>

---

## Question 10 (Easy)
**What does `readline` help us do?**
- A) Draw lines on the screen
- B) Read input from the user one line at a time
- C) Read files
- D) Write to files

<details>
<summary>Answer</summary>
**B** — readline lets the user type in the terminal and our program reads it. Essential for chat!
</details>
