"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, WALLETS } from "@/lib/categories";
import type { Transaction } from "@/lib/types";
import { cn } from "@/lib/utils";

const schema = z.object({
  kind: z.enum(["expense", "income"]),
  amount: z.coerce.number().positive("Enter an amount greater than 0"),
  title: z.string().min(1, "Give it a short title"),
  category: z.string().min(1, "Pick a category"),
  wallet: z.string().min(1),
  date: z.string().min(1),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

export function AddTransactionModal({
  open,
  onClose,
  onAdd,
}: {
  open: boolean;
  onClose: () => void;
  onAdd: (t: Omit<Transaction, "id">) => void;
}) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      kind: "expense",
      date: new Date().toISOString().slice(0, 10),
      wallet: "upi",
      category: "",
    },
  });

  const kind = watch("kind");
  const selectedCategory = watch("category");
  const categories = kind === "expense" ? EXPENSE_CATEGORIES : INCOME_CATEGORIES;

  function submit(values: FormValues) {
    onAdd({
      kind: values.kind,
      amount: values.amount,
      title: values.title,
      category: values.category as Transaction["category"],
      wallet: values.wallet as Transaction["wallet"],
      date: values.date,
      notes: values.notes,
    });
    reset({
      kind: "expense",
      date: new Date().toISOString().slice(0, 10),
      wallet: "upi",
      category: "",
      amount: undefined,
      title: "",
      notes: "",
    });
    onClose();
  }

  function handleClose() {
    onClose();
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.98 }}
            transition={{ type: "spring", damping: 28, stiffness: 320 }}
            className="glass w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-semibold">Add Transaction</h2>
              <button
                onClick={handleClose}
                className="rounded-full p-1.5 hover:bg-white/10 transition"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-5 rounded-xl bg-white/5 p-1">
              {(["expense", "income"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setValue("kind", k);
                    setValue("category", "");
                  }}
                  className={cn(
                    "py-2 rounded-lg text-sm font-medium capitalize transition",
                    kind === k ? "bg-accent text-black" : "text-white/60 hover:text-white"
                  )}
                >
                  {k}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit(submit)} className="space-y-4">
              <div>
                <label className="text-xs text-white/50">Amount (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  inputMode="decimal"
                  {...register("amount")}
                  className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-2xl font-semibold focus:outline-none focus:border-accent"
                  placeholder="0"
                />
                {errors.amount && (
                  <p className="text-danger text-xs mt-1">{errors.amount.message}</p>
                )}
              </div>

              <div>
                <label className="text-xs text-white/50">Title</label>
                <input
                  {...register("title")}
                  className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 focus:outline-none focus:border-accent"
                  placeholder={kind === "expense" ? "e.g. Lunch with team" : "e.g. Freelance payment"}
                />
                {errors.title && (
                  <p className="text-danger text-xs mt-1">{errors.title.message}</p>
                )}
              </div>

              <div>
                <label className="text-xs text-white/50 mb-1.5 block">Category</label>
                <div className="grid grid-cols-4 gap-2">
                  {categories.map((c) => {
                    const Icon = c.icon;
                    const selected = selectedCategory === c.value;
                    return (
                      <button
                        type="button"
                        key={c.value}
                        onClick={() => setValue("category", c.value)}
                        className={cn(
                          "flex flex-col items-center gap-1 rounded-xl py-2.5 border transition text-[11px]",
                          selected
                            ? "border-accent bg-accent/15 text-white"
                            : "border-white/10 bg-white/5 text-white/60 hover:bg-white/10"
                        )}
                      >
                        <Icon size={16} style={{ color: selected ? c.color : undefined }} />
                        {c.label}
                      </button>
                    );
                  })}
                </div>
                {errors.category && (
                  <p className="text-danger text-xs mt-1">{errors.category.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-white/50">Wallet</label>
                  <select
                    {...register("wallet")}
                    className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2.5 focus:outline-none focus:border-accent"
                  >
                    {WALLETS.map((w) => (
                      <option key={w.value} value={w.value} className="bg-[#111113]">
                        {w.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs text-white/50">Date</label>
                  <input
                    type="date"
                    {...register("date")}
                    className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-3 py-2.5 focus:outline-none focus:border-accent"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-white/50">Notes (optional)</label>
                <input
                  {...register("notes")}
                  className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 focus:outline-none focus:border-accent"
                  placeholder="Add a note"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-accent text-black font-semibold py-3.5 mt-2 hover:brightness-110 active:scale-[0.98] transition"
              >
                Save {kind === "expense" ? "Expense" : "Income"}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
