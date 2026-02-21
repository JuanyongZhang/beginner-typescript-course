/**
 * Chapter 14 - Activity 2 Solution: Date Calculator
 */

function calculateAge(birthYear: number, birthMonth: number, birthDay: number): number {
  const birth: Date = new Date(birthYear, birthMonth - 1, birthDay);
  const today: Date = new Date();
  let age: number = today.getFullYear() - birth.getFullYear();
  if (
    today.getMonth() < birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate())
  ) {
    age--;
  }
  return age;
}

function daysUntil(year: number, month: number, day: number): number {
  const event: Date = new Date(year, month - 1, day);
  const now: Date = new Date();
  const ms: number = event.getTime() - now.getTime();
  return Math.ceil(ms / (1000 * 60 * 60 * 24));
}

function daysBetween(
  y1: number,
  m1: number,
  d1: number,
  y2: number,
  m2: number,
  d2: number
): number {
  const date1: Date = new Date(y1, m1 - 1, d1);
  const date2: Date = new Date(y2, m2 - 1, d2);
  const ms: number = Math.abs(date2.getTime() - date1.getTime());
  return Math.floor(ms / (1000 * 60 * 60 * 24));
}

// Test
console.log("Age:", calculateAge(2012, 6, 15));
console.log("Days until Christmas:", daysUntil(2025, 12, 25));
console.log("Days between Jan 1 and Jun 21:", daysBetween(2025, 1, 1, 2025, 6, 21));
