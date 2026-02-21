/**
 * Chapter 14 - Activity 3 Solution: Data Processing Pipeline
 */

interface Product {
  name: string;
  price: number;
  category: string;
}

interface ProductData {
  products: Product[];
}

const jsonString: string = `{
  "products": [
    {"name": "Widget A", "price": 10, "category": "tools"},
    {"name": "Gadget B", "price": 25, "category": "electronics"},
    {"name": "Tool C", "price": 15, "category": "tools"}
  ]
}`;

let data: ProductData;
try {
  data = JSON.parse(jsonString) as ProductData;
} catch {
  console.log("Invalid JSON!");
  process.exit(1);
}

const products: Product[] = data.products;
console.log(`Loaded ${products.length} products`);

const filtered: Product[] = products.filter((p) => p.price > 12);
console.log(`After filter (price > 12): ${filtered.length} products`);

const withFormatted = filtered.map((p) => ({
  ...p,
  formatted: `${p.name} - $${p.price}`,
}));

for (const p of withFormatted) {
  console.log(`- ${p.formatted}`);
}

const total: number = filtered.reduce((sum, p) => sum + p.price, 0);
console.log(`Total: $${total}`);
