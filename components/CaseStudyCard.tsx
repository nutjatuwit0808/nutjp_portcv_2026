"use client";

import { ArrowUpRight, Bot, Github, Map } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import type { CaseStudy } from "@/types/portfolio";
import type { Locale } from "@/lib/i18n";
import { TechTag } from "@/components/ui/TechTag";
import { TiltCard } from "@/components/fx/TiltCard";
import { useExpandable } from "@/hooks/useExpandable";

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
  locale: Locale;
  githubUrl: string;
  viewOnGitHubLabel: string;
}

/** สีปกการ์ดตาม domain หลัก: AI = ม่วง, GIS = เขียวมิ้นต์, ทั้งสอง = ฟ้า */
function coverFor(domain: string[]) {
  const ai = domain.includes("AI");
  const gis = domain.includes("GIS");
  if (ai && gis) return { bg: "from-[#dfeaff] to-[#d9f3e7]", icon: Map, iconTint: "text-[#24609e]" };
  if (gis) return { bg: "from-[#d9f3e7] to-[#fff3cc]", icon: Map, iconTint: "text-[#1f7a58]" };
  return { bg: "from-[#ece9ff] to-[#ffe3ef]", icon: Bot, iconTint: "text-accent" };
}

export function CaseStudyCard({ caseStudy, locale, githubUrl, viewOnGitHubLabel }: CaseStudyCardProps) {
  const { t } = useLocale();
  const description = locale === "th" ? caseStudy.descriptionTH : caseStudy.descriptionEN;
  const { visibleItems, hasMore, hiddenCount, expanded, toggle } = useExpandable(caseStudy.tech, {
    initialCount: 5,
  });
  const cover = coverFor(caseStudy.domain);
  const Icon = cover.icon;

  return (
    <TiltCard>
      <article className="clay flex h-full flex-col overflow-hidden !p-0">
        <div className={`relative flex h-24 items-end bg-gradient-to-br ${cover.bg} px-5 pb-3`}>
          <span className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-surface/90 shadow-sm transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110">
            <Icon size={22} className={cover.iconTint} />
          </span>
          <div className="flex flex-wrap gap-1.5">
            {caseStudy.domain.map((d) => (
              <span key={d} className="rounded-full bg-surface/85 px-2.5 py-0.5 text-xs font-medium text-ink">
                {d}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="mb-2 font-display text-lg font-semibold leading-snug text-ink">{caseStudy.title}</h3>
          <p className="mb-4 line-clamp-4 flex-1 text-sm leading-relaxed text-muted">{description}</p>
          <div className="mb-4 flex flex-wrap gap-1.5">
            {visibleItems.map((tech) => (
              <TechTag key={tech}>{tech}</TechTag>
            ))}
            {hasMore && (
              <button
                type="button"
                onClick={toggle}
                aria-label={expanded ? t("caseStudies.showLessTech") : t("caseStudies.viewMoreTech")}
                className="cursor-pointer rounded-lg bg-accent-soft px-2 py-0.5 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-white"
              >
                {expanded ? "−" : `+${hiddenCount}`}
              </button>
            )}
          </div>
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 self-start rounded-xl text-sm font-semibold text-accent hover:underline"
          >
            <Github size={16} />
            {viewOnGitHubLabel}
            <ArrowUpRight size={14} />
          </a>
        </div>
      </article>
    </TiltCard>
  );
}
