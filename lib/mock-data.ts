import type { Transaction } from "./types";

function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().slice(0, 10);
}

export const seedTransactions: Transaction[] = [
  { id: "seed-1", kind: "income", amount: 45000, title: "Monthly salary", category: "salary", wallet: "bank", date: daysAgo(5) },
  { id: "seed-2", kind: "expense", amount: 320, title: "Lunch with team", category: "food", wallet: "upi", date: daysAgo(0) },
  { id: "seed-3", kind: "expense", amount: 60, title: "Chai break", category: "tea", wallet: "cash", date: daysAgo(0) },
  { id: "seed-4", kind: "expense", amount: 1450, title: "Groceries", category: "groceries", wallet: "upi", date: daysAgo(1) },
  { id: "seed-5", kind: "expense", amount: 899, title: "Netflix + Spotify", category: "subscriptions", wallet: "credit_card", date: daysAgo(2) },
  { id: "seed-6", kind: "expense", amount: 250, title: "Auto to office", category: "travel", wallet: "upi", date: daysAgo(2) },
  { id: "seed-7", kind: "expense", amount: 1800, title: "New headphones", category: "electronics", wallet: "credit_card", date: daysAgo(3) },
  { id: "seed-8", kind: "income", amount: 8000, title: "Freelance project", category: "freelancing", wallet: "bank", date: daysAgo(4) },
  { id: "seed-9", kind: "expense", amount: 500, title: "Petrol", category: "fuel", wallet: "upi", date: daysAgo(4) },
  { id: "seed-10", kind: "expense", amount: 220, title: "Movie tickets", category: "entertainment", wallet: "upi", date: daysAgo(6) },
  { id: "seed-11", kind: "expense", amount: 15000, title: "Rent", category: "rent", wallet: "bank", date: daysAgo(7) },
  { id: "seed-12", kind: "expense", amount: 340, title: "Pharmacy", category: "medical", wallet: "cash", date: daysAgo(8) },
  { id: "seed-13", kind: "expense", amount: 180, title: "Mobile recharge", category: "recharge", wallet: "upi", date: daysAgo(9) },
];
