"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { FlaskConical } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { CaseStudiesData, CaseStudy } from "@/types/portfolio";
import caseStudiesData from "@/data/case-studies.json";

const data = caseStudiesData as CaseStudiesData;

type Filter = "all" | "ai" | "gis";

const FILTERS: { key: Filter; match: (c: CaseStudy) => boolean }[] = [
  { key: "all", match: () => true },
  { key: "ai", match: (c) => c.domain.includes("AI") },
  { key: "gis", match: (c) => c.domain.includes("GIS") },
];

export function CaseStudiesShowcase() {
  const { locale, t } = useLocale();
  const [filter, setFilter] = useState<Filter>("all");
  const items = useMemo(() => [...data.items].sort((a, b) => a.order - b.order), []);
  const visible = items.filter(FILTERS.find((f) => f.key === filter)!.match);

  return (
    <Section id="case-studies" maxWidth="6xl">
      <SectionHeading
        index="03"
        title={t("caseStudies.title")}
        subtitle={t("caseStudies.subtitle")}
        icon={FlaskConical}
        tint="mint"
      />

      <LayoutGroup>
        <div role="tablist" aria-label={t("caseStudies.filterLabel")} className="mb-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.key;
            const count = items.filter(f.match).length;
            return (
              <button
                key={f.key}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.key)}
                className={`relative isolate rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active ? "text-white" : "bg-surface text-muted shadow-sm hover:text-ink"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="case-filter"
                    className="absolute inset-0 -z-10 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                {t(`caseStudies.filters.${f.key}`)}
                <span className={`ml-1.5 text-xs ${active ? "text-white/70" : "text-muted/70"}`}>{count}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.04, type: "spring", stiffness: 220, damping: 22 }}
              >
                <CaseStudyCard
                  caseStudy={item}
                  locale={locale}
                  githubUrl={`${data.repoBaseUrl}/${item.folder}`}
                  viewOnGitHubLabel={t("caseStudies.viewOnGitHub")}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </Section>
  );
}
