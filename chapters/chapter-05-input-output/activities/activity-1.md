# Activity 1: Build a Greeting Bot 🤖

## Your Mission

Create a friendly greeting bot that asks the user for their name and favorite thing, then gives them a personalized welcome message!

## What You'll Practice

- Using readline to get user input
- Template literals for formatting output
- Building an interactive program

## Steps

### Step 1: Ask for the User's Name

Use `rl.question()` to ask "What's your name?" and store the answer in a variable.

### Step 2: Ask for Their Favorite Thing

After you get the name, ask "What's your favorite thing to do?" (hobby, sport, game, etc.)

### Step 3: Create a Personalized Greeting

Use template literals to create a fun greeting like:

```
Welcome, [Name]! 
I heard you love [favorite thing] - that's awesome! 
Hope you have a great day! 🌟
```

### Step 4: Run and Test

Run your program and test with different names and favorites. Does it feel personal?

## Challenge Extensions

- Add a third question (like favorite color) and include it in the greeting
- Use `toUpperCase()` or `toLowerCase()` to format the output
- Add emojis based on their favorite thing (e.g., 🎮 for games, ⚽ for sports)

## Hints

- Remember to close the readline with `rl.close()` when done
- Use nested `rl.question()` calls to ask multiple questions in order
- Template literals use backticks: `` `Hello ${name}` ``

## Success Checklist

- [ ] Program asks for name
- [ ] Program asks for favorite thing
- [ ] Output is personalized with both answers
- [ ] Uses template literals for formatting
- [ ] Program exits cleanly after greeting
