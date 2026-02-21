# Activity 1: Build a Contact Book 📇

## 🎯 Goal

Create a simple contact book using TypeScript objects and interfaces. Each contact has a name, phone number, and optional email. This is how apps like your phone's contacts store data!

## 📋 Requirements

1. Define an interface `Contact` with:
   - `name`: string
   - `phone`: string
   - `email?`: string (optional)

2. Create at least 3 contacts and store them in an array.

3. Print each contact's info. If they have an email, show it. If not, say "No email".

4. Use a Map to look up a contact by name: `contactByName.set("Alex", alexContact)`.

5. Look up one contact by name and display their info.

## 💡 Hints

- Use template literals: `` `Name: ${contact.name}` ``
- Check optional email: `contact.email ?? "No email"`
- For the Map: `Map<string, Contact>`

## ✅ Success Criteria

- [ ] Interface defined correctly
- [ ] At least 3 contacts created
- [ ] All contacts printed
- [ ] Map lookup works
- [ ] Code runs without errors

## 🤖 AI Connection

Chatbots and apps store user/contact info in objects. When you ask "What's Alex's number?", the app does a Map lookup: `contacts.get("Alex")`!
