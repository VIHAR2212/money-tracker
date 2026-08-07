"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useExpenses } from "@/lib/use-expenses";
import {
  todayTotal,
  monthTotal,
  walletBalance,
  topCategory,
  categoryBreakdown,
} from "@/lib/stats";
import { GlassCard } from "@/components/ui/glass-card";
import { SummaryCards } from "./summary-cards";
import { RecentTransactions } from "./recent-transactions";
import { SpendingChart } from "./spending-chart";
import { AddTransactionModal } from "./add-transaction-modal";

export function DashboardShell() {
  const { transactions, addTransaction, removeTransaction, loaded } = useExpenses();
  const [modalOpen, setModalOpen] = useState(false);

  const stats = useMemo(
    () => ({
      today: todayTotal(transactions),
      month: monthTotal(transactions, "expense"),
      balance: walletBalance(transactions),
      top: topCategory(transactions),
      breakdown: categoryBreakdown(transactions),
    }),
    [transactions]
  );

  return (
    <div className="min-h-screen px-4 sm:px-8 py-6 sm:py-10 max-w-6xl mx-auto">
      <header className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold">Your dashboard</h1>
          <p className="text-white/50 text-sm mt-1">Here&apos;s where your money went.</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 rounded-full bg-accent text-black font-medium px-5 py-3 shadow-glow"
        >
          <Plus size={18} /> Add
        </motion.button>
      </header>

      {!loaded ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-28 rounded-2xl glass animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          <SummaryCards
            today={stats.today}
            month={stats.month}
            balance={stats.balance}
            topCategory={stats.top}
          />

          <div className="grid lg:grid-cols-5 gap-4 mt-6">
            <GlassCard className="lg:col-span-2">
              <h3 className="font-medium mb-4">This Month&apos;s Spending</h3>
              <SpendingChart breakdown={stats.breakdown} />
            </GlassCard>
            <div className="lg:col-span-3">
              <RecentTransactions transactions={transactions} onDelete={removeTransaction} />
            </div>
          </div>
        </>
      )}

      <AddTransactionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={addTransaction}
      />
    </div>
  );
}
