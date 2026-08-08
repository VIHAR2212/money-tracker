"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { getCategoryMeta } from "@/lib/categories";
import { formatCurrency } from "@/lib/utils";

export function SpendingChart({ breakdown }: { breakdown: Record<string, number> }) {
  const data = Object.entries(breakdown)
    .map(([category, amount]) => {
      const meta = getCategoryMeta(category);
      return { category, amount, label: meta.label, icon: meta.icon, color: meta.color };
    })
    .sort((a, b) => b.amount - a.amount);

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-56 text-white/40 text-sm">
        Add an expense to see your breakdown
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4">
      <div className="h-52 w-52 shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="amount"
              nameKey="label"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={3}
            >
              {data.map((entry) => (
                <Cell key={entry.category} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => formatCurrency(value)}
              contentStyle={{
                background: "#18181B",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12,
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-2 w-full flex-1 min-w-0">
        {data.slice(0, 5).map((d) => (
          <div key={d.category} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2 text-white/70 truncate">
              <span className="h-2 w-2 rounded-full shrink-0" style={{ background: d.color }} />
              {d.label}
            </span>
            <span className="font-medium shrink-0">{formatCurrency(d.amount)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
