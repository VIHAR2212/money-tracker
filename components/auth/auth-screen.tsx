"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { LogIn, UserPlus } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { useAuth } from "@/lib/use-auth";

export function AuthScreen() {
  const { signUp, logIn } = useAuth();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const result = mode === "login" ? await logIn(email, password) : await signUp(email, password);
    setSubmitting(false);
    if (!result.ok) {
      setError(result.error);
    }
    // On success, onAuthStateChanged (in useAuth) picks up the new session
    // automatically — no need to do anything else here.
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <GlassCard hover={false} className="p-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xl font-semibold">Money Tracker</span>
          </div>
          <p className="text-sm text-white/50 mb-6">
            {mode === "login" ? "Log in to your account." : "Create an account to get started."}
          </p>

          <div className="grid grid-cols-2 gap-2 mb-5 rounded-xl bg-white/5 p-1">
            {(["login", "signup"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => {
                  setMode(m);
                  setError(null);
                }}
                className={`py-2 rounded-lg text-sm font-medium transition ${
                  mode === m ? "bg-accent text-black" : "text-white/60 hover:text-white"
                }`}
              >
                {m === "login" ? "Log in" : "Sign up"}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-white/50">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 focus:outline-none focus:border-accent"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="text-xs text-white/50">Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 focus:outline-none focus:border-accent"
                placeholder="At least 6 characters"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
              />
            </div>

            {error && <p className="text-danger text-sm">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-accent text-black font-semibold py-3 mt-2 hover:brightness-110 active:scale-[0.98] transition disabled:opacity-60"
            >
              {mode === "login" ? <LogIn size={16} /> : <UserPlus size={16} />}
              {submitting ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}
            </button>
          </form>

          <p className="text-xs text-white/30 mt-5 text-center">
            Your account and data are synced securely via Firebase.
          </p>
        </GlassCard>
      </motion.div>
    </div>
  );
}
