"use client";

import { useCallback, useEffect, useState } from "react";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "./firebase";
import type { Transaction } from "./types";

function transactionsCollection(uid: string) {
  return collection(db, "users", uid, "transactions");
}

export function useExpenses(uid: string | null) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!uid) {
      setTransactions([]);
      setLoaded(false);
      return;
    }
    setLoaded(false);
    const q = query(transactionsCollection(uid), orderBy("date", "desc"));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setTransactions(
          snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Transaction)
        );
        setLoaded(true);
      },
      () => {
        // Offline or a permissions error — surface an empty, loaded state
        // instead of spinning forever.
        setLoaded(true);
      }
    );
    return unsubscribe;
  }, [uid]);

  const addTransaction = useCallback(
    async (t: Omit<Transaction, "id">) => {
      if (!uid) return;
      await addDoc(transactionsCollection(uid), t);
    },
    [uid]
  );

  const removeTransaction = useCallback(
    async (id: string) => {
      if (!uid) return;
      await deleteDoc(doc(db, "users", uid, "transactions", id));
    },
    [uid]
  );

  return { transactions, addTransaction, removeTransaction, loaded };
}
