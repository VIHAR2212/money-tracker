"use client";

import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { getCategoryMeta } from "@/lib/categories";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Transaction } from "@/lib/types";

export function RecentTransactions({
  transactions,
  onDelete,
}: {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}) {
  const recent = transactions.slice(0, 8);

  return (
    <GlassCard hover={false} className="p-0 overflow-hidden">
      <div className="px-5 py-4 border-b border-white/10">
        <h3 className="font-medium">Recent Transactions</h3>
      </div>
      <div className="divide-y divide-white/[0.06]">
        {recent.length === 0 && (
          <p className="px-5 py-8 text-center text-white/40 text-sm">
            No transactions yet — add your first one.
          </p>
        )}
        {recent.map((t, i) => {
          const meta = getCategoryMeta(t.category);
          const Icon = meta.icon;
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="flex items-center gap-3 px-5 py-3 group hover:bg-white/[0.04] transition"
            >
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                style={{ background: `${meta.color}22` }}
              >
                <Icon size={16} style={{ color: meta.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{t.title}</p>
                <p className="text-xs text-white/40">
                  {formatDate(t.date)} · {meta.label}
                </p>
              </div>
              <span
                className={`text-sm font-semibold shrink-0 ${
                  t.kind === "income" ? "text-success" : ""
                }`}
              >
                {t.kind === "income" ? "+" : "-"}
                {formatCurrency(t.amount)}
              </span>
              <button
                onClick={() => onDelete(t.id)}
                className="opacity-40 active:opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition p-2 -m-2 rounded-full hover:bg-white/10 shrink-0 touch-manipulation"
                aria-label="Delete transaction"
              >
                <Trash2 size={14} className="text-white/40" />
              </button>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}
