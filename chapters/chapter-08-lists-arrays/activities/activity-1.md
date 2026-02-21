# Activity 1: Playlist Manager 🎵

## Your Mission

Build a playlist manager that lets users add songs, remove songs, list the queue, and play the next song. Use an array to store the playlist!

## What You'll Practice

- Array methods: push, pop, shift, splice, indexOf, includes
- Looping through arrays
- Interactive menu with readline
- Building a "queue" data structure

## Steps

### Step 1: Create the Playlist

Start with an empty array or a few songs: `let playlist: string[] = ['Song A', 'Song B'];`

### Step 2: Create a Menu

Show options:
```
1. Add song
2. Remove song (by name)
3. List all songs
4. Play next (remove first, show it)
5. Quit
```

### Step 3: Implement Add

Ask for song name, then `playlist.push(song)`.

### Step 4: Implement Remove

Ask for song name. Use `indexOf` to find it, then `splice(index, 1)` to remove.
If not found, say "Song not in playlist."

### Step 5: Implement List

Loop through and print each song with a number: `1. Song A`, `2. Song B`, etc.

### Step 6: Implement Play Next

`shift()` removes and returns the first song. Print "Now playing: [song]". If playlist is empty, say "Playlist is empty!"

### Step 7: Loop the Menu

After each action (except Quit), show the menu again. Use a recursive function or a while loop.

## Example Session

```
1. Add song    2. Remove   3. List   4. Play next   5. Quit
Choice: 1
Song name: Hello
Added!

Choice: 3
1. Song A
2. Song B
3. Hello

Choice: 4
Now playing: Song A

Choice: 5
Goodbye!
```

## Challenge Extensions

- Add "Play last" (pop)
- Add "Move song up/down" in the list
- Prevent duplicates when adding
- Save/load playlist to a variable (or file - advanced)

## Hints

- `splice(index, 1)` removes 1 element at that index
- `indexOf` returns -1 if not found
- Use a function that calls itself to loop the menu
- Keep the readline interface open until quit

## Success Checklist

- [ ] Add, remove, list, play next all work
- [ ] Menu loops until quit
- [ ] Handles empty playlist
- [ ] Handles "song not found" when removing
