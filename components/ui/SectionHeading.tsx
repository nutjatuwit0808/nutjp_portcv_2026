"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

const TINTS = {
  accent: "bg-accent-soft text-accent",
  peach: "bg-peach/35 text-[#b5532a]",
  mint: "bg-mint/40 text-[#1f7a58]",
  pink: "bg-pink/40 text-[#a8336a]",
  butter: "bg-butter/50 text-[#8a6300]",
  sky: "bg-sky/45 text-[#24609e]",
} as const;

export type Tint = keyof typeof TINTS;

interface SectionHeadingProps {
  /** ลำดับ section เช่น "01" */
  index: string;
  title: string;
  subtitle?: string;
  icon: LucideIcon;
  tint?: Tint;
}

/**
 * หัวข้อ section: เลขลำดับ + ไอคอนแบบ clay ที่เด้งเมื่อเลื่อนมาถึง
 */
export function SectionHeading({ index, title, subtitle, icon: Icon, tint = "accent" }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex items-start gap-4">
      <motion.div
        initial={{ scale: 0.4, rotate: -20, opacity: 0 }}
        whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ type: "spring", stiffness: 260, damping: 14 }}
        whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.5 } }}
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-[0_4px_0_0_rgba(0,0,0,0.06)] ${TINTS[tint]}`}
      >
        <Icon size={22} strokeWidth={2.2} />
      </motion.div>
      <div>
        <p className="font-mono text-xs font-medium tracking-widest text-muted">{index}</p>
        <h2 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-2 max-w-2xl text-muted">{subtitle}</p>}
      </div>
    </div>
  );
}
