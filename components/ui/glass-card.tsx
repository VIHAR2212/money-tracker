"use client";

import { motion } from "framer-motion";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type GlassCardProps = ComponentProps<typeof motion.div> & {
  hover?: boolean;
};

export function GlassCard({
  className,
  hover = true,
  children,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn(
        "glass rounded-2xl p-5 shadow-glass",
        hover && "glass-hover",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
