"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useLocale } from "@/context/LocaleContext";
import { Section } from "@/components/ui/Section";

const STOPS = [
  { company: "SkillLane", key: "skilllane", current: true },
  { company: "Bedrock Analytics Co., Ltd.", key: "bedrock", current: false },
  { company: "Avalant Co., Ltd.", key: "avalant_senior", current: false },
  { company: "Avalant Co., Ltd.", key: "avalant_full", current: false },
  { company: "Godygo Co., Ltd.", key: "godygo", current: false },
] as const;

/** Career drawn as a transit line: each job is a station, the line fills as you scroll. */
export function ExperienceTimeline() {
  const { t, tArray } = useLocale();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <Section id="experience" index={5} district={t("map.station")} title={t("experience.title")} wide>
      <ol ref={ref} className="relative">
        <span aria-hidden className="absolute bottom-3 left-[9px] top-3 w-[5px] bg-rule" />
        <motion.span aria-hidden style={{ scaleY: fill }} className="absolute bottom-3 left-[9px] top-3 w-[5px] origin-top bg-accent" />
        {STOPS.map((s) => {
          const highlights = tArray(`experience.items.${s.key}.highlights`);
          return (
            <li key={s.key} className="relative pb-7 pl-10 last:pb-0">
              <span
                aria-hidden
                className={`absolute left-0 top-1 h-[23px] w-[23px] rounded-full border-[3px] border-ink ${s.current ? "bg-accent" : "bg-paper-2"}`}
              />
              <p className="tnum text-sm text-ink-2">
                {t(`experience.items.${s.key}.period`)}
                {s.current && <span className="ml-2 font-semibold text-accent">{t("experience.now")}</span>}
              </p>
              <h3 className="font-display text-xl font-bold leading-snug">{s.company}</h3>
              <p className="font-medium">
                {t(`experience.items.${s.key}.role`)}
                <span className="text-ink-2"> · {t(`experience.items.${s.key}.location`)}</span>
              </p>
              <ul className="mt-2 space-y-1.5 text-[0.95rem] leading-relaxed text-ink-2">
                {highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
