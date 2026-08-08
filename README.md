# Money Tracker — Phase 1 (MVP)

A premium, glassmorphic personal finance tracker. This phase ships a fully working, **local-first** app: add income/expenses, see today/month totals, wallet balance, top category, and a live spending breakdown — all persisted in the browser. No backend, no signup, works the moment it's deployed.

## What's built
- Landing page — glass nav, animated hero ("Track Every Rupee."), feature highlights
- **Local login/signup** — email + password, hashed (SHA-256) before storage; each account's transactions are kept separate. New accounts start with zero transactions.
- Dashboard — animated summary cards (Today, This Month, Wallet Balance, Top Category), quick-add modal (income or expense), recent transactions list, category pie chart with legend, log out
- 20 expense categories + 6 income categories, each with its own icon and color
- 5 wallets (Cash, UPI, Bank, Credit Card, Savings)
- Dark glassmorphic design system in Tailwind (bg `#09090B`, glass cards, emerald `#10B981` accent) + Framer Motion micro-interactions
- Fully responsive, mobile-first (safe-area padding, no iOS input zoom, always-tappable delete)

## What's deferred (next phases)
The full spec is a multi-month product — this ships the core loop first so you have something real to use and react to. Suggested order:
- **Phase 2** — real backend: Supabase/Postgres + Prisma, email + Google auth, multi-device sync, wallets that actually deduct
- **Phase 3** — budgets, savings goals, recurring transactions, calendar view, deeper analytics (weekly/monthly trends, insights), notifications
- **Phase 4** — OCR receipt scanning, voice entry, PDF/Excel/CSV export, PWA offline mode, PIN/biometric lock

Say the word and we'll pick up with any of these next.

## Deploy (GitHub web editor + Vercel)
1. In your repo, use **Add file → Create new file** for each file below, typing the exact path shown (e.g. `components/dashboard/dashboard-shell.tsx`), then paste its contents and commit.
2. Connect the repo to Vercel (or push to an already-connected repo) — it auto-detects Next.js and runs `npm install` + `npm run build`. **No environment variables needed** for this phase.
3. That's it — every push redeploys automatically.

## Notes
- **Login is local-only, not real auth.** Accounts and passwords live in this browser's storage — there's no server, so this only distinguishes users on the *same device*. Log in on another phone or clear browser data and that account is gone. It also means anyone with access to this browser's devtools could technically read the stored data. This is fine for solo personal use; if you ever want real accounts (recoverable, synced across devices, actually private), that's Phase 2 (Supabase/Postgres + real auth).
- Fonts load via a Google Fonts `@import` in `globals.css` (no build-time dependency) — easy to swap to `next/font` later for slightly better performance.
- Next.js is pinned to `15.5.22`, the latest stable 15.x release — it patches the critical CVE present in earlier 15.x builds. A few *transitive* advisories remain in build-only tooling bundled inside Next itself (a bundled PostCSS copy, and `sharp` for image optimization, which this phase doesn't use) — clearing those fully means upgrading to Next 16, which is a bigger jump than this phase called for.

## Stack
Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Recharts · React Hook Form + Zod · Lucide Icons
