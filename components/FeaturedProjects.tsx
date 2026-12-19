"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { Section } from "@/components/ui/Section";
import { TechList } from "@/components/ui/TechTag";

const PROJECTS = [
  { key: "locable", tech: ["k6", "GeoJSON", "Vector Tiles", "Redis", "Mapbox"] },
  { key: "promptx", tech: ["React", "TypeScript", "AI", "Oneweb", "No-Code"] },
  { key: "zero", tech: ["React", "TypeScript", "Oneweb", "Low-Code", "UI Kit"] },
] as const;

export function FeaturedProjects() {
  const { t } = useLocale();

  return (
    <Section id="projects" index={4} district={t("map.office")} title={t("projects.title")} lede={t("projects.subtitle")}>
      <ol className="space-y-1">
        {PROJECTS.map((p, i) => (
          <li key={p.key} className={i === 0 ? "" : "border-t border-rule"}>
            <Link href={`/projects/${p.key}`} className="group block py-4">
              <p className="font-display text-xl font-bold leading-snug group-hover:text-accent">
                {t(`projects.items.${p.key}.title`)}
              </p>
              <p className="mt-1.5 leading-relaxed text-ink-2">{t(`projects.items.${p.key}.description`)}</p>
              <TechList items={p.tech} className="mt-2" />
              <span className="mt-2 inline-flex items-center gap-1 text-sm font-semibold">
                {t("projectDetail.viewDetails")}
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </Section>
  );
}
