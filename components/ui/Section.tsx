"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/motion";

type MaxWidth = "xl" | "3xl" | "4xl" | "5xl" | "6xl";

const MAX_WIDTH_CLASS: Record<MaxWidth, string> = {
  xl: "max-w-xl",
  "3xl": "max-w-3xl",
  "4xl": "max-w-4xl",
  "5xl": "max-w-5xl",
  "6xl": "max-w-6xl",
};

interface SectionProps {
  id: string;
  /** max-width ของ content ภายใน */
  maxWidth?: MaxWidth;
  children: React.ReactNode;
  className?: string;
}

/**
 * Section wrapper ที่ใช้ซ้ำ - มี scroll-mt, padding, และ fade-in animation
 */
export function Section({ id, maxWidth = "5xl", children, className = "" }: SectionProps) {
  return (
    <section id={id} className={`relative scroll-mt-20 px-5 py-20 sm:px-6 sm:py-24 ${className}`}>
      <motion.div
        initial={fadeInUp.initial}
        whileInView={fadeInUp.whileInView}
        viewport={fadeInUp.viewport}
        transition={fadeInUp.transition}
        className={`relative mx-auto ${MAX_WIDTH_CLASS[maxWidth]}`}
      >
        {children}
      </motion.div>
    </section>
  );
}
