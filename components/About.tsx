"use client";

import { motion } from "framer-motion";
import { Cpu, Gauge, Languages, MapPin, Rocket, Smile, Sparkles } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/fx/TiltCard";

const FACTS = [
  { icon: MapPin, key: "location", tint: "bg-peach/40 text-[#b5532a]" },
  { icon: Languages, key: "languages", tint: "bg-sky/45 text-[#24609e]" },
  { icon: Cpu, key: "focusAi", tint: "bg-accent-soft text-accent" },
  { icon: Gauge, key: "focusPerf", tint: "bg-mint/45 text-[#1f7a58]" },
] as const;

export function About() {
  const { t } = useLocale();

  return (
    <Section id="about" maxWidth="5xl">
      <SectionHeading index="01" title={t("about.title")} icon={Smile} tint="peach" />

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="clay space-y-4 p-6 leading-relaxed text-[#3b3758] sm:p-8">
          <p className="text-lg text-ink">{t("about.paragraph1")}</p>
          <p>{t("about.paragraph2")}</p>
          <p>{t("about.paragraph3")}</p>
          <p>{t("about.paragraph4")}</p>
        </div>

        <div className="flex flex-col gap-6">
          <TiltCard>
            <div className="clay relative h-full overflow-hidden p-6">
              <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent-soft" />
              <p className="relative mb-2 flex items-center gap-2 text-sm font-semibold text-accent">
                <Rocket size={16} />
                {t("about.nowTitle")}
              </p>
              <p className="relative font-display text-xl font-semibold leading-snug text-ink">{t("about.nowText")}</p>
              <p className="relative mt-2 text-sm text-muted">{t("about.nowDetail")}</p>
            </div>
          </TiltCard>

          <ul className="grid grid-cols-2 gap-3">
            {FACTS.map((f, i) => (
              <motion.li
                key={f.key}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, type: "spring", stiffness: 260, damping: 16 }}
                whileHover={{ y: -3 }}
                className="clay flex flex-col gap-2 !rounded-2xl p-4"
              >
                <span className={`flex h-8 w-8 items-center justify-center rounded-xl ${f.tint}`}>
                  <f.icon size={16} />
                </span>
                <span className="text-xs text-muted">{t(`about.facts.${f.key}.label`)}</span>
                <span className="text-sm font-semibold leading-snug text-ink">{t(`about.facts.${f.key}.value`)}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
      <Sparkles aria-hidden className="absolute -right-2 -top-2 hidden text-butter sm:block" size={28} />
    </Section>
  );
}
