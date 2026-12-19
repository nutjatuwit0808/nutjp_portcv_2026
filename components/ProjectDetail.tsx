"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Star } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { CardStatic } from "@/components/ui/Card";
import { TechTag } from "@/components/ui/TechTag";
import type { ProjectDetail as ProjectDetailType } from "@/types/portfolio";
import { ParallaxBackdrop } from "@/components/fx/ParallaxBackdrop";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

interface ProjectDetailProps {
  project: ProjectDetailType;
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5 leading-relaxed text-[#3b3758]">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const { locale, t } = useLocale();
  const title = t(`projects.items.${project.slug}.title`);
  const isTh = locale === "th";

  const overview = [...(isTh ? project.overviewTH : project.overviewEN), ...(isTh ? project.objectivesTH : project.objectivesEN)];
  const roleResponsibilities = isTh ? project.roleResponsibilitiesTH : project.roleResponsibilitiesEN;
  const challenges = isTh ? project.challengesTH : project.challengesEN;
  const solutions = isTh ? project.solutionsTH : project.solutionsEN;

  return (
    <div className="relative min-h-screen pt-20 pb-20">
      <ParallaxBackdrop />
      <div className="fixed right-4 top-4 z-50">
        <LanguageSwitcher />
      </div>
      <div className="mx-auto max-w-3xl px-6">
        <Link
          href="/#projects"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium text-muted shadow-sm transition-colors hover:text-accent"
        >
          <ArrowLeft size={18} />
          {t("projectDetail.backToProjects")}
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-10"
        >
          <h1 className="font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">{title}</h1>

          <CardStatic as="section">
            <h2 className="mb-4 font-display text-lg font-semibold text-accent">
              {t("projectDetail.overview")}
            </h2>
            <BulletList items={overview} />
          </CardStatic>

          <CardStatic as="section">
            <h2 className="mb-4 font-display text-lg font-semibold text-accent">
              {t("projectDetail.role")}
            </h2>
            <BulletList items={roleResponsibilities} />
          </CardStatic>

          <CardStatic as="section">
            <h2 className="mb-4 font-display text-lg font-semibold text-accent">
              {t("projectDetail.techStack")}
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <TechTag key={tech} variant="pill">
                  {tech}
                </TechTag>
              ))}
            </div>
          </CardStatic>

          <section className="clay p-6 ring-2 ring-accent/25">
            <div className="mb-4 flex items-center gap-2">
              <Star size={20} className="fill-butter text-[#e0a800]" />
              <h2 className="font-display text-lg font-semibold text-accent">
                {t("projectDetail.challenges")}
              </h2>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="mb-2 text-sm font-semibold text-muted">
                  {isTh ? "ความท้าทาย" : "Challenges"}
                </h3>
                <BulletList items={challenges} />
              </div>
              <div>
                <h3 className="mb-2 text-sm font-semibold text-muted">
                  {isTh ? "โซลูชัน" : "Solutions"}
                </h3>
                <BulletList items={solutions} />
              </div>
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
