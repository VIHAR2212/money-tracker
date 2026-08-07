import { isSameDay, isSameMonth, parseISO } from "date-fns";
import type { Transaction, TransactionKind } from "./types";

function sumWhere(
  transactions: Transaction[],
  kind: TransactionKind,
  predicate: (d: Date) => boolean
): number {
  return transactions
    .filter((t) => t.kind === kind && predicate(parseISO(t.date)))
    .reduce((sum, t) => sum + t.amount, 0);
}

export function todayTotal(transactions: Transaction[]): number {
  const now = new Date();
  return sumWhere(transactions, "expense", (d) => isSameDay(d, now));
}

export function monthTotal(
  transactions: Transaction[],
  kind: TransactionKind = "expense"
): number {
  const now = new Date();
  return sumWhere(transactions, kind, (d) => isSameMonth(d, now));
}

export function walletBalance(transactions: Transaction[]): number {
  return transactions.reduce(
    (sum, t) => sum + (t.kind === "income" ? t.amount : -t.amount),
    0
  );
}

export function categoryBreakdown(transactions: Transaction[]): Record<string, number> {
  const now = new Date();
  const byCategory: Record<string, number> = {};
  transactions
    .filter((t) => t.kind === "expense" && isSameMonth(parseISO(t.date), now))
    .forEach((t) => {
      byCategory[t.category] = (byCategory[t.category] ?? 0) + t.amount;
    });
  return byCategory;
}

export function topCategory(transactions: Transaction[]): string | null {
  const breakdown = categoryBreakdown(transactions);
  const sorted = Object.entries(breakdown).sort((a, b) => b[1] - a[1]);
  return sorted[0]?.[0] ?? null;
}
