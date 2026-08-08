import { Sparkles, PieChart, ShieldCheck, Zap } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

const features = [
  {
    icon: Sparkles,
    title: "Smart categories",
    desc: "20+ built-in categories with icons and colors, plus room for your own.",
  },
  {
    icon: PieChart,
    title: "Instant insights",
    desc: "See spending by category, wallet, and day the moment you add it.",
  },
  {
    icon: Zap,
    title: "Fast by design",
    desc: "Add an expense in under 5 seconds, from anywhere.",
  },
  {
    icon: ShieldCheck,
    title: "Your data, your device",
    desc: "Your account and transactions live only in this browser — nothing leaves your device.",
  },
];

export function FeatureGrid() {
  return (
    <section className="px-6 py-16 max-w-5xl mx-auto">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((f) => (
          <GlassCard key={f.title} className="text-left">
            <f.icon size={22} className="text-accent mb-3" />
            <h3 className="font-medium mb-1">{f.title}</h3>
            <p className="text-sm text-white/50">{f.desc}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
