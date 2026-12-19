"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Briefcase, ChevronRight, Gauge, LayoutGrid, Wand2 } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechTag } from "@/components/ui/TechTag";
import { TiltCard } from "@/components/fx/TiltCard";

const PROJECT_KEYS = [
  {
    key: "locable",
    icon: Gauge,
    tint: "from-[#d9f3e7] to-[#dfeaff]",
    tech: ["k6", ".geojson", "Performance", "Geospatial", "Vector Tiles"],
  },
  {
    key: "promptx",
    icon: Wand2,
    tint: "from-[#ece9ff] to-[#ffe3ef]",
    tech: ["React.js", "TypeScript", "AI", "Oneweb", "No-Code"],
  },
  {
    key: "zero",
    icon: LayoutGrid,
    tint: "from-[#fff3cc] to-[#ffe6d9]",
    tech: ["React.js", "TypeScript", "Oneweb", "Low-Code", "UI Kit"],
  },
] as const;

export function FeaturedProjects() {
  const { t } = useLocale();

  return (
    <Section id="projects" maxWidth="6xl">
      <SectionHeading
        index="04"
        title={t("projects.title")}
        subtitle={t("projects.subtitle")}
        icon={Briefcase}
        tint="sky"
      />
      <div className="grid gap-5 md:grid-cols-3">
        {PROJECT_KEYS.map((project, i) => (
          <motion.div
            key={project.key}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 180, damping: 18 }}
          >
            <Link href={`/projects/${project.key}`} className="block h-full rounded-[1.5rem] focus-visible:outline-2 focus-visible:outline-accent">
              <TiltCard>
                <article className="clay flex h-full cursor-pointer flex-col p-5">
                  <div className={`mb-4 flex h-28 items-center justify-center rounded-2xl bg-gradient-to-br ${project.tint}`}>
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface shadow-md transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-6">
                      <project.icon size={26} className="text-ink" />
                    </span>
                  </div>
                  <h3 className="mb-2 font-display text-lg font-semibold leading-snug text-ink">
                    {t(`projects.items.${project.key}.title`)}
                  </h3>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-muted">
                    {t(`projects.items.${project.key}.description`)}
                  </p>
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <TechTag key={tech}>{tech}</TechTag>
                    ))}
                  </div>
                  <span className="flex items-center gap-1 text-sm font-semibold text-accent">
                    {t("projectDetail.viewDetails")}
                    <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </article>
              </TiltCard>
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
