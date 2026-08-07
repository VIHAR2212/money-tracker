"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-36 pb-24 text-center">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl animate-float" />
        <div className="absolute right-1/4 top-40 h-72 w-72 rounded-full bg-secondary/20 blur-3xl animate-float [animation-delay:2s]" />
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-5xl sm:text-7xl font-semibold tracking-tight"
      >
        Track Every <span className="text-accent">Rupee.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mt-5 text-lg text-white/50 max-w-xl mx-auto"
      >
        Know exactly where your money goes every single day.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-8 flex items-center justify-center gap-4"
      >
        <Link
          href="/dashboard"
          className="flex items-center gap-2 rounded-full bg-accent text-black font-medium px-6 py-3.5 shadow-glow hover:brightness-110 transition"
        >
          Start Tracking <ArrowRight size={16} />
        </Link>
        <Link
          href="/dashboard"
          className="glass glass-hover rounded-full px-6 py-3.5 font-medium"
        >
          Live Demo
        </Link>
      </motion.div>
    </section>
  );
}
