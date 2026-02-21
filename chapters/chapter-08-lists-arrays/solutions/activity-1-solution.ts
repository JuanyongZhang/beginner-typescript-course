/**
 * Activity 1 Solution: Playlist Manager
 */

import * as readline from 'readline';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let playlist: string[] = ['Song A', 'Song B'];

function showMenu(): void {
  console.log('\n1. Add song  2. Remove  3. List  4. Play next  5. Quit');
}

function runMenu(): void {
  showMenu();
  rl.question('Choice: ', (input: string) => {
    const choice: string = input.trim();

    if (choice === '1') {
      rl.question('Song name: ', (name: string) => {
        playlist.push(name.trim());
        console.log('Added!');
        runMenu();
      });
    } else if (choice === '2') {
      rl.question('Song to remove: ', (name: string) => {
        const idx: number = playlist.indexOf(name.trim());
        if (idx >= 0) {
          playlist.splice(idx, 1);
          console.log('Removed!');
        } else {
          console.log('Song not in playlist.');
        }
        runMenu();
      });
    } else if (choice === '3') {
      if (playlist.length === 0) {
        console.log('Playlist is empty.');
      } else {
        playlist.forEach((s: string, i: number) => console.log(`${i + 1}. ${s}`));
      }
      runMenu();
    } else if (choice === '4') {
      if (playlist.length === 0) {
        console.log('Playlist is empty!');
      } else {
        const next: string = playlist.shift()!;
        console.log('Now playing:', next);
      }
      runMenu();
    } else if (choice === '5') {
      console.log('Goodbye!');
      rl.close();
    } else {
      console.log('Invalid choice.');
      runMenu();
    }
  });
}

runMenu();
