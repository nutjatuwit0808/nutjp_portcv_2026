"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { MapPin, Route } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

const EXPERIENCE_KEYS = [
  { company: "SkillLane", key: "skilllane", current: true, dot: "bg-accent" },
  { company: "Bedrock Analytics Co., Ltd.", key: "bedrock", current: false, dot: "bg-[#2fb886]" },
  { company: "Avalant Co., Ltd.", key: "avalant_senior", current: false, dot: "bg-[#ff8a5c]" },
  { company: "Avalant Co., Ltd.", key: "avalant_full", current: false, dot: "bg-[#e05a9b]" },
  { company: "Godygo Co., Ltd.", key: "godygo", current: false, dot: "bg-[#3f8fe0]" },
] as const;

export function ExperienceTimeline() {
  const { t, tArray } = useLocale();
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  return (
    <Section id="experience" maxWidth="4xl">
      <SectionHeading index="05" title={t("experience.title")} icon={Route} tint="pink" />
      <div ref={listRef} className="relative">
        {/* Rail + scroll-driven fill */}
        <div className="absolute bottom-2 left-[15px] top-2 w-1 rounded-full bg-line" />
        <motion.div
          style={{ scaleY: fill }}
          className="absolute bottom-2 left-[15px] top-2 w-1 origin-top rounded-full bg-gradient-to-b from-accent via-pink to-peach"
        />

        {EXPERIENCE_KEYS.map((exp, i) => {
          const highlights = tArray(`experience.items.${exp.key}.highlights`);
          return (
            <div key={`${exp.company}-${exp.key}`} className="relative pb-10 pl-12 last:pb-0">
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "-35% 0px -35% 0px" }}
                transition={{ type: "spring", stiffness: 400, damping: 12 }}
                className={`absolute left-[5px] top-5 flex h-6 w-6 items-center justify-center rounded-full border-4 border-surface ${exp.dot} shadow-md`}
              >
                {exp.current && <span className="absolute h-full w-full animate-ping rounded-full bg-accent/40" />}
              </motion.span>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: 0.05 * i, type: "spring", stiffness: 160, damping: 20 }}
                whileHover={{ x: 4 }}
                className={`clay p-5 sm:p-6 ${exp.current ? "ring-2 ring-accent/30" : ""}`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-mono text-xs font-medium text-accent">
                    {t(`experience.items.${exp.key}.period`)}
                  </p>
                  {exp.current && (
                    <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      {t("experience.now")}
                    </span>
                  )}
                </div>
                <h3 className="mt-1 font-display text-xl font-semibold text-ink">
                  {t(`experience.items.${exp.key}.role`)}
                </h3>
                <p className="mt-0.5 font-medium text-[#3b3758]">{exp.company}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                  <MapPin size={12} />
                  {t(`experience.items.${exp.key}.location`)}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#3b3758]">
                  {highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 leading-relaxed">
                      <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${exp.dot}`} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
