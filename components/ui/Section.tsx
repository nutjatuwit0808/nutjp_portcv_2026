"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/motion";

interface SectionProps {
  id: string;
  /** district number shown above the title */
  index: number;
  /** district name on the map, e.g. "Workshop" */
  district: string;
  title: string;
  /** short line under the title, kept only when it adds something */
  lede?: string;
  children: React.ReactNode;
  /** wider panel for list-heavy sections */
  wide?: boolean;
}

/**
 * One district of the map: a printed panel on the left while the city camera
 * flies to the matching landmark on the right. Tall spacing between panels
 * leaves room to watch the city on the way.
 */
export function Section({ id, index, district, title, lede, children, wide = false }: SectionProps) {
  return (
    <section id={id} className="relative z-10 flex min-h-[115vh] scroll-mt-6 items-start px-4 pb-[35vh] pt-16 sm:px-6 lg:pl-[17rem]">
      <motion.div
        {...fadeInUp}
        className={`sheet w-full ${wide ? "max-w-[40rem]" : "max-w-[34rem]"} px-5 py-6 sm:px-8 sm:py-8`}
      >
        <p className="annot mb-1 flex items-center gap-2">
          <span className="tnum bg-accent px-1.5 py-px text-paper-2">{String(index).padStart(2, "0")}</span>
          <span>{district}</span>
        </p>
        <h2 className="font-display text-[2rem] font-extrabold leading-[1.05] tracking-tight text-ink sm:text-[2.6rem]">
          {title}
        </h2>
        {lede && <p className="mt-3 max-w-prose text-ink-2">{lede}</p>}
        <div className="mt-6">{children}</div>
      </motion.div>
    </section>
  );
}
