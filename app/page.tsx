import Link from "next/link";
import { Hero } from "@/components/landing/hero";
import { FeatureGrid } from "@/components/landing/feature-grid";

export default function LandingPage() {
  return (
    <main>
      <nav className="fixed top-0 inset-x-0 z-40 flex items-center justify-between px-6 sm:px-10 py-4 backdrop-blur-xl bg-background/60 border-b border-white/5">
        <span className="font-semibold tracking-tight">Money Tracker</span>
        <Link
          href="/dashboard"
          className="text-sm rounded-full bg-white/10 hover:bg-white/15 transition px-4 py-2"
        >
          Open Dashboard
        </Link>
      </nav>
      <Hero />
      <FeatureGrid />
      <footer className="px-6 py-10 text-center text-white/30 text-sm border-t border-white/5">
        Built for people who want to know where it all went.
      </footer>
    </main>
  );
}
