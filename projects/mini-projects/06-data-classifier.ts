/**
 * Mini-Project 6: Data Classifier
 * Sort items by features into categories.
 */

interface Item {
  name: string;
  price: number;
  category: string;
}

const items: Item[] = [
  { name: "Apple", price: 1, category: "fruit" },
  { name: "Carrot", price: 2, category: "vegetable" },
  { name: "Banana", price: 1, category: "fruit" },
  { name: "Broccoli", price: 3, category: "vegetable" },
];

function classifyByCategory(items: Item[]): Map<string, Item[]> {
  const map = new Map<string, Item[]>();
  for (const item of items) {
    if (!map.has(item.category)) map.set(item.category, []);
    map.get(item.category)!.push(item);
  }
  return map;
}

const byCat = classifyByCategory(items);
for (const [cat, list] of byCat) {
  console.log(`${cat}:`, list.map((i) => i.name).join(", "));
}
