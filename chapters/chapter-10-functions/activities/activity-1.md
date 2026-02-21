# Activity 1: Build a Greeting Generator 👋

## 🎯 Goal

Create functions that generate different greetings. Practice function declarations, parameters, and return types. A chatbot uses similar functions to personalize messages!

## 📋 Requirements

1. Write a function `greet(name: string): string` that returns `"Hello, [name]!"`.

2. Write a function `greetFormal(name: string, title: string): string` that returns `"Good day, [title] [name]."` (e.g., "Good day, Mr. Smith.").

3. Write a function `greetTime(name: string, timeOfDay: string = "day"): string` that returns `"Good [timeOfDay], [name]!"` Use default "day" so `greetTime("Alex")` gives "Good day, Alex!".

4. Call all three functions with sample data and print the results.

## 💡 Hints

- Use template literals: `` `Hello, ${name}!` ``
- Default parameter: `timeOfDay: string = "day"`
- Return the string, don't console.log inside the function (return, then print when calling)

## ✅ Success Criteria

- [ ] All three functions have correct types
- [ ] Default parameter works in greetTime
- [ ] Output is correct for each call
- [ ] Code runs without errors

## 🤖 AI Connection

Chatbots personalize greetings: "Good morning, Alex!" vs "Good evening, Sam!" They use functions like yours, plus logic to detect time and user name!
