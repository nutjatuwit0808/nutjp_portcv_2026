"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { Section } from "@/components/ui/Section";
import { TechList } from "@/components/ui/TechTag";
import { EASE_OUT } from "@/lib/motion";
import type { CaseStudiesData, CaseStudy } from "@/types/portfolio";
import caseStudiesData from "@/data/case-studies.json";

const data = caseStudiesData as CaseStudiesData;

type Filter = "all" | "ai" | "gis";

const FILTERS: { key: Filter; match: (c: CaseStudy) => boolean }[] = [
  { key: "all", match: () => true },
  { key: "ai", match: (c) => c.domain.includes("AI") },
  { key: "gis", match: (c) => c.domain.includes("GIS") },
];

/** Map-style marker: water blue for GIS, road red for AI, split for both. */
function Marker({ domain }: { domain: string[] }) {
  const ai = domain.includes("AI");
  const gis = domain.includes("GIS");
  return (
    <span aria-hidden className="mt-1.5 flex h-3 w-3 shrink-0 overflow-hidden border border-ink">
      {(ai || !gis) && <span className="h-full flex-1 bg-accent" />}
      {gis && <span className="h-full flex-1 bg-water" />}
    </span>
  );
}

export function CaseStudiesShowcase() {
  const { locale, t } = useLocale();
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<string | null>(null);
  const items = useMemo(() => [...data.items].sort((a, b) => a.order - b.order), []);
  const visible = items.filter(FILTERS.find((f) => f.key === filter)!.match);

  return (
    <Section id="case-studies" index={3} district={t("map.lab")} title={t("caseStudies.title")} lede={t("caseStudies.subtitle")} wide>
      <div role="tablist" aria-label={t("caseStudies.filterLabel")} className="mb-4 inline-flex border border-ink">
        {FILTERS.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.key)}
              className={`px-3 py-1.5 text-sm font-semibold transition-colors ${
                active ? "bg-ink text-paper-2" : "text-ink hover:bg-paper"
              }`}
            >
              {t(`caseStudies.filters.${f.key}`)}
              <span className="tnum ml-1.5 font-normal opacity-60">{items.filter(f.match).length}</span>
            </button>
          );
        })}
      </div>

      <ol>
        <AnimatePresence initial={false}>
          {visible.map((c) => {
            const expanded = open === c.id;
            const desc = locale === "th" ? c.descriptionTH : c.descriptionEN;
            return (
              <motion.li
                key={c.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
                className="border-t border-rule last:border-b"
              >
                <button
                  onClick={() => setOpen(expanded ? null : c.id)}
                  aria-expanded={expanded}
                  className="group flex w-full gap-3 py-3 text-left"
                >
                  <span className="tnum mt-0.5 w-6 shrink-0 text-sm text-ink-2">{String(c.order).padStart(2, "0")}</span>
                  <Marker domain={c.domain} />
                  <span className="flex-1">
                    <span className="block font-display font-bold leading-snug group-hover:text-accent">{c.title}</span>
                    <span className="mt-0.5 block text-sm text-ink-2">{c.domain.join(" · ")}</span>
                  </span>
                  <span className={`mt-0.5 text-lg leading-none text-ink-2 transition-transform ${expanded ? "rotate-45" : ""}`}>+</span>
                </button>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                      className="pb-4 pl-[3.75rem] pr-2"
                    >
                      <p className="leading-relaxed">{desc}</p>
                      <TechList items={c.tech} className="mt-3" />
                      <a
                        href={`${data.repoBaseUrl}/${c.folder}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-sm font-semibold underline decoration-rule decoration-2 underline-offset-4 hover:decoration-accent"
                      >
                        {t("caseStudies.viewOnGitHub")}
                        <ArrowUpRight size={14} />
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ol>
      <p className="mt-3 flex items-center gap-4 text-xs text-ink-2">
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 border border-ink bg-accent" />AI</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 border border-ink bg-water" />GIS</span>
      </p>
    </Section>
  );
}
