export type TransactionKind = "expense" | "income";

export type ExpenseCategory =
  | "food"
  | "tea"
  | "coffee"
  | "snacks"
  | "groceries"
  | "travel"
  | "fuel"
  | "parking"
  | "shopping"
  | "electronics"
  | "medical"
  | "education"
  | "entertainment"
  | "bills"
  | "subscriptions"
  | "recharge"
  | "rent"
  | "investment"
  | "donation"
  | "others";

export type IncomeCategory =
  | "salary"
  | "freelancing"
  | "gift"
  | "refund"
  | "business"
  | "other_income";

export type Wallet = "cash" | "upi" | "bank" | "credit_card" | "savings";

export interface Transaction {
  id: string;
  kind: TransactionKind;
  amount: number;
  title: string;
  category: ExpenseCategory | IncomeCategory;
  wallet: Wallet;
  date: string; // ISO date, yyyy-mm-dd
  notes?: string;
}
