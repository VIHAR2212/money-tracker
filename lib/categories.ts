import {
  Utensils,
  Coffee,
  Cookie,
  ShoppingCart,
  Plane,
  Fuel,
  ParkingCircle,
  ShoppingBag,
  Laptop,
  Stethoscope,
  GraduationCap,
  Film,
  Receipt,
  Repeat,
  Smartphone,
  Home,
  TrendingUp,
  HeartHandshake,
  MoreHorizontal,
  Wallet as WalletIcon,
  Banknote,
  Landmark,
  CreditCard,
  PiggyBank,
  Briefcase,
  Gift,
  RotateCcw,
  Building2,
  type LucideIcon,
} from "lucide-react";
import type { Wallet } from "./types";

export interface CategoryMeta {
  value: string;
  label: string;
  icon: LucideIcon;
  color: string;
}

export const EXPENSE_CATEGORIES: CategoryMeta[] = [
  { value: "food", label: "Food", icon: Utensils, color: "#F59E0B" },
  { value: "tea", label: "Tea", icon: Coffee, color: "#B45309" },
  { value: "coffee", label: "Coffee", icon: Coffee, color: "#78350F" },
  { value: "snacks", label: "Snacks", icon: Cookie, color: "#D97706" },
  { value: "groceries", label: "Groceries", icon: ShoppingCart, color: "#22C55E" },
  { value: "travel", label: "Travel", icon: Plane, color: "#3B82F6" },
  { value: "fuel", label: "Fuel", icon: Fuel, color: "#EF4444" },
  { value: "parking", label: "Parking", icon: ParkingCircle, color: "#64748B" },
  { value: "shopping", label: "Shopping", icon: ShoppingBag, color: "#EC4899" },
  { value: "electronics", label: "Electronics", icon: Laptop, color: "#6366F1" },
  { value: "medical", label: "Medical", icon: Stethoscope, color: "#F43F5E" },
  { value: "education", label: "Education", icon: GraduationCap, color: "#8B5CF6" },
  { value: "entertainment", label: "Fun", icon: Film, color: "#D946EF" },
  { value: "bills", label: "Bills", icon: Receipt, color: "#F97316" },
  { value: "subscriptions", label: "Subs", icon: Repeat, color: "#0EA5E9" },
  { value: "recharge", label: "Recharge", icon: Smartphone, color: "#14B8A6" },
  { value: "rent", label: "Rent", icon: Home, color: "#EAB308" },
  { value: "investment", label: "Invest", icon: TrendingUp, color: "#10B981" },
  { value: "donation", label: "Donation", icon: HeartHandshake, color: "#F472B6" },
  { value: "others", label: "Others", icon: MoreHorizontal, color: "#9CA3AF" },
];

export const INCOME_CATEGORIES: CategoryMeta[] = [
  { value: "salary", label: "Salary", icon: Briefcase, color: "#10B981" },
  { value: "freelancing", label: "Freelance", icon: Laptop, color: "#3B82F6" },
  { value: "gift", label: "Gift", icon: Gift, color: "#EC4899" },
  { value: "refund", label: "Refund", icon: RotateCcw, color: "#F59E0B" },
  { value: "business", label: "Business", icon: Building2, color: "#8B5CF6" },
  { value: "other_income", label: "Other", icon: MoreHorizontal, color: "#9CA3AF" },
];

export const ALL_CATEGORIES: CategoryMeta[] = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES];

export function getCategoryMeta(value: string): CategoryMeta {
  return (
    ALL_CATEGORIES.find((c) => c.value === value) ??
    EXPENSE_CATEGORIES[EXPENSE_CATEGORIES.length - 1]
  );
}

export interface WalletMeta {
  value: Wallet;
  label: string;
  icon: LucideIcon;
}

export const WALLETS: WalletMeta[] = [
  { value: "cash", label: "Cash", icon: Banknote },
  { value: "upi", label: "UPI", icon: WalletIcon },
  { value: "bank", label: "Bank", icon: Landmark },
  { value: "credit_card", label: "Credit Card", icon: CreditCard },
  { value: "savings", label: "Savings", icon: PiggyBank },
];
