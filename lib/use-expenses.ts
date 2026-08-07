"use client";

import { useCallback, useEffect, useState } from "react";
import type { Transaction } from "./types";
import { seedTransactions } from "./mock-data";

const STORAGE_KEY = "money-tracker:transactions";

export function useExpenses() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setTransactions(JSON.parse(raw));
      } else {
        setTransactions(seedTransactions);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(seedTransactions));
      }
    } catch {
      setTransactions(seedTransactions);
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    }
  }, [transactions, loaded]);

  const addTransaction = useCallback((t: Omit<Transaction, "id">) => {
    setTransactions((prev) => [{ ...t, id: crypto.randomUUID() }, ...prev]);
  }, []);

  const removeTransaction = useCallback((id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { transactions, addTransaction, removeTransaction, loaded };
}
