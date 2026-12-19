"use client";

import { useLocale } from "@/context/LocaleContext";
import { Section } from "@/components/ui/Section";

const FACTS = ["location", "languages", "focusAi", "focusPerf"] as const;

export function About() {
  const { t } = useLocale();

  return (
    <Section id="about" index={1} district={t("map.home")} title={t("about.title")}>
      <div className="space-y-4 leading-relaxed">
        <p className="text-[1.1rem] text-ink">{t("about.paragraph1")}</p>
        <p className="text-ink-2">{t("about.paragraph2")}</p>
        <p className="text-ink-2">{t("about.paragraph3")}</p>
      </div>

      <div className="mt-6 border-l-2 border-accent pl-4">
        <p className="annot">{t("about.nowTitle")}</p>
        <p className="mt-1 font-display text-lg font-bold leading-snug">{t("about.nowText")}</p>
        <p className="mt-1 text-ink-2">{t("about.paragraph4")}</p>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-x-6 border-t border-rule pt-4">
        {FACTS.map((k) => (
          <div key={k} className="border-b border-rule py-2">
            <dt className="annot">{t(`about.facts.${k}.label`)}</dt>
            <dd className="mt-0.5 font-medium">{t(`about.facts.${k}.value`)}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
