"use client";

import { useCallback, useEffect, useState } from "react";
import type { Transaction } from "./types";
import { transactionsKeyFor } from "./auth";

export function useExpenses(userEmail: string | null) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!userEmail) {
      setTransactions([]);
      setLoaded(false);
      return;
    }
    try {
      const raw = localStorage.getItem(transactionsKeyFor(userEmail));
      setTransactions(raw ? JSON.parse(raw) : []);
    } catch {
      setTransactions([]);
    } finally {
      setLoaded(true);
    }
  }, [userEmail]);

  useEffect(() => {
    if (loaded && userEmail) {
      localStorage.setItem(transactionsKeyFor(userEmail), JSON.stringify(transactions));
    }
  }, [transactions, loaded, userEmail]);

  const addTransaction = useCallback((t: Omit<Transaction, "id">) => {
    setTransactions((prev) => [{ ...t, id: crypto.randomUUID() }, ...prev]);
  }, []);

  const removeTransaction = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { transactions, addTransaction, removeTransaction, loaded };
}
