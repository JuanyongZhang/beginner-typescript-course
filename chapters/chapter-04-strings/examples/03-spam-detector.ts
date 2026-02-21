// Example 3: Simple spam detector
const message = "You WON a FREE prize! Click HERE!";
const lower = message.toLowerCase();

const spamWords = ["free", "won", "click", "prize"];
let count = 0;
for (const word of spamWords) {
  if (lower.includes(word)) count++;
}

console.log(`Spam word count: ${count}/${spamWords.length}`);
if (count >= 2) console.log("🚫 Likely spam!");
else console.log("✅ Looks OK");
