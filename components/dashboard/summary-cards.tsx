"use client";

import type { ReactNode } from "react";
import { ArrowDownRight, Trophy, Wallet as WalletIcon } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { useCountUp } from "@/lib/use-count-up";
import { formatCurrency } from "@/lib/utils";
import { getCategoryMeta } from "@/lib/categories";

interface SummaryCardsProps {
  today: number;
  month: number;
  balance: number;
  topCategory: string | null;
}

function StatCard({
  label,
  value,
  icon,
  tone,
}: {
  label: string;
  value: number;
  icon: ReactNode;
  tone?: "danger" | "success";
}) {
  const animated = useCountUp(value);
  const toneClass =
    tone === "danger" ? "text-danger" : tone === "success" ? "text-success" : "";

  return (
    <GlassCard className="flex flex-col gap-2 sm:gap-3 p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs text-white/50">{label}</span>
        {icon}
      </div>
      <span className={`text-lg sm:text-2xl font-semibold truncate ${toneClass}`}>
        {formatCurrency(Math.round(animated))}
      </span>
    </GlassCard>
  );
}

export function SummaryCards({ today, month, balance, topCategory }: SummaryCardsProps) {
  const meta = topCategory ? getCategoryMeta(topCategory) : null;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="Today"
        value={today}
        icon={<ArrowDownRight size={16} className="text-danger" />}
        tone="danger"
      />
      <StatCard
        label="This Month"
        value={month}
        icon={<ArrowDownRight size={16} className="text-danger" />}
        tone="danger"
      />
      <StatCard
        label="Wallet Balance"
        value={balance}
        icon={<WalletIcon size={16} className="text-accent" />}
        tone="success"
      />
      <GlassCard className="flex flex-col gap-2 sm:gap-3 p-4 sm:p-5">
        <div className="flex items-center justify-between">
          <span className="text-xs text-white/50">Top Category</span>
          <Trophy size={16} className="text-warning" />
        </div>
        <span className="text-lg sm:text-2xl font-semibold flex items-center gap-2 truncate">
          {meta ? (
            <>
              <meta.icon size={20} style={{ color: meta.color }} />
              {meta.label}
            </>
          ) : (
            <span className="text-white/40 text-base">No data yet</span>
          )}
        </span>
      </GlassCard>
    </div>
  );
}
