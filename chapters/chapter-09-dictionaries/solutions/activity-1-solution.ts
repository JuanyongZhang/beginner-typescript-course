/**
 * Chapter 9 - Activity 1 Solution: Contact Book
 */

interface Contact {
  name: string;
  phone: string;
  email?: string;
}

const contact1: Contact = { name: "Alex", phone: "555-1234", email: "alex@email.com" };
const contact2: Contact = { name: "Sam", phone: "555-5678" }; // No email
const contact3: Contact = { name: "Jordan", phone: "555-9999", email: "jordan@school.edu" };

const contacts: Contact[] = [contact1, contact2, contact3];

console.log("--- Contact Book ---\n");
for (const c of contacts) {
  console.log(`Name: ${c.name}`);
  console.log(`Phone: ${c.phone}`);
  console.log(`Email: ${c.email ?? "No email"}\n`);
}

const contactByName = new Map<string, Contact>();
contactByName.set("Alex", contact1);
contactByName.set("Sam", contact2);
contactByName.set("Jordan", contact3);

const found = contactByName.get("Sam");
if (found) {
  console.log("Lookup 'Sam':");
  console.log(`  Phone: ${found.phone}`);
  console.log(`  Email: ${found.email ?? "No email"}`);
}
