# Money Tracker — Phase 2 (Firebase backend)

Real accounts now. Email/password login via Firebase Auth, and transactions synced live to Firestore per user — so your data follows you across devices/browsers instead of living in one browser's storage.

## What changed from Phase 1
- Local hashed-password login → **Firebase Authentication** (email/password)
- localStorage transactions → **Firestore**, synced in real time, scoped per user
- New signups start with zero transactions, same as before
- Everything else (dashboard, categories, charts, design) is unchanged

## One-time Firebase setup
1. Go to [console.firebase.google.com](https://console.firebase.google.com) → **Add project** (or reuse an existing one).
2. **Build → Authentication → Get started → Sign-in method → Email/Password → Enable.**
3. **Build → Firestore Database → Create database** (start in production mode — the rules below lock it down properly, so "test mode" isn't needed).
4. In **Project settings → General → Your apps**, click the web icon (`</>`) to register a web app. Copy the `firebaseConfig` values it gives you.
5. In your Vercel project: **Settings → Environment Variables**, add each of these (values from step 4):
   ```
   NEXT_PUBLIC_FIREBASE_API_KEY
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
   NEXT_PUBLIC_FIREBASE_PROJECT_ID
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
   NEXT_PUBLIC_FIREBASE_APP_ID
   ```
   (`.env.local.example` in this repo lists the same names if you want to test locally first.)
6. **Firestore Database → Rules**, paste in the contents of `firestore.rules` from this repo, and click **Publish**. This is what stops one user from reading another user's transactions — don't skip it.
7. Redeploy on Vercel (or trigger a new deploy after adding the env vars — existing deploys don't pick up new env vars automatically).

## Deploy (GitHub web editor + Vercel)
1. Create each file below at the matching path in your repo via **Add file → Create new file**, paste, commit. Delete `lib/auth.ts` if it still exists from Phase 1 — it's replaced by Firebase and no longer used.
2. Complete the Firebase setup above (steps 5-6 especially — the app won't work without env vars, and won't be *safe* without the security rules).
3. Push — Vercel rebuilds automatically.

## Notes
- Firestore's free tier (Spark plan) comfortably covers personal use — 50K reads / 20K writes per day.
- The security rules file only protects the `users/{uid}/transactions` path used here. If you add more collections later (budgets, goals, etc. in Phase 3), each needs its own rule.
- Fonts load via a Google Fonts `@import` in `globals.css` (no build-time dependency).
- Next.js is pinned to `15.5.22`, the latest stable 15.x release, patching the critical CVE present in earlier 15.x builds.

## What's still deferred (Phase 3+)
Budgets, savings goals, recurring transactions, calendar view, deeper analytics/insights, notifications, OCR receipt scanning, voice entry, PDF/Excel/CSV export, PWA offline mode, PIN/biometric lock.

## Stack
Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion · Recharts · React Hook Form + Zod · Firebase (Auth + Firestore) · Lucide Icons
