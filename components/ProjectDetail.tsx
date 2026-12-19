"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { TechList } from "@/components/ui/TechTag";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { EASE_OUT } from "@/lib/motion";
import type { ProjectDetail as ProjectDetailType } from "@/types/portfolio";

interface ProjectDetailProps {
  project: ProjectDetailType;
}

function Block({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="border-t border-rule pt-5">
      <h2 className="annot mb-3">{title}</h2>
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-3 leading-relaxed">
            <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  const { locale, t } = useLocale();
  const title = t(`projects.items.${project.slug}.title`);
  const isTh = locale === "th";

  const overview = [...(isTh ? project.overviewTH : project.overviewEN), ...(isTh ? project.objectivesTH : project.objectivesEN)];
  const role = isTh ? project.roleResponsibilitiesTH : project.roleResponsibilitiesEN;
  const challenges = isTh ? project.challengesTH : project.challengesEN;
  const solutions = isTh ? project.solutionsTH : project.solutionsEN;

  return (
    <div className="paper-grid min-h-screen px-4 py-16 sm:px-6">
      <div className="fixed right-4 top-4 z-50">
        <LanguageSwitcher />
      </div>
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
        className="sheet mx-auto max-w-[44rem] space-y-8 px-5 py-8 sm:px-10"
      >
        <Link href="/#projects" className="inline-flex items-center gap-2 text-sm font-semibold text-ink-2 hover:text-ink">
          <ArrowLeft size={16} />
          {t("projectDetail.backToProjects")}
        </Link>
        <h1 className="font-display text-[2.2rem] font-extrabold leading-[1.05] tracking-tight sm:text-[2.8rem]">{title}</h1>
        <Block title={t("projectDetail.overview")} items={overview} />
        <Block title={t("projectDetail.role")} items={role} />
        <section className="border-t border-rule pt-5">
          <h2 className="annot mb-3">{t("projectDetail.techStack")}</h2>
          <TechList items={project.techStack} className="!text-base" />
        </section>
        <section className="border-t-2 border-ink pt-5">
          <h2 className="font-display text-xl font-bold">{t("projectDetail.challenges")}</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="annot mb-2">{isTh ? "ความท้าทาย" : "Challenges"}</h3>
              <ul className="space-y-2.5 leading-relaxed">{challenges.map((c, i) => <li key={i}>{c}</li>)}</ul>
            </div>
            <div>
              <h3 className="annot mb-2 text-accent">{isTh ? "โซลูชัน" : "Solutions"}</h3>
              <ul className="space-y-2.5 leading-relaxed">{solutions.map((c, i) => <li key={i}>{c}</li>)}</ul>
            </div>
          </div>
        </section>
      </motion.article>
    </div>
  );
}
