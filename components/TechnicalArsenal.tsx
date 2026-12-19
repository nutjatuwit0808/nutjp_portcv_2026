"use client";

import { motion } from "framer-motion";
import { Blocks, Bot, Cloud, Code2, Database, LayoutTemplate, Plug, Server, Wand2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechTag } from "@/components/ui/TechTag";
import { TiltCard } from "@/components/fx/TiltCard";

type SkillGroup = { titleKey: string; icon: LucideIcon; tint: string; skills: string[] };

const SKILL_GROUPS: SkillGroup[] = [
  {
    titleKey: "skills.agentic",
    icon: Bot,
    tint: "bg-accent-soft text-accent",
    skills: [
      "Agent Skills",
      "MCP Servers",
      "Claude Code",
      "LLM Evals",
      "RAG",
      "Multi-Agent Systems",
      "LoRA Fine-tuning",
      "Vector Databases",
    ],
  },
  {
    titleKey: "skills.programming",
    icon: Code2,
    tint: "bg-butter/50 text-[#8a6300]",
    skills: ["TypeScript", "JavaScript", "Python", "Java"],
  },
  {
    titleKey: "skills.frontend",
    icon: LayoutTemplate,
    tint: "bg-pink/40 text-[#a8336a]",
    skills: [
      "React.js",
      "Next.js",
      "Redux",
      "Zustand",
      "Tailwind CSS",
      "Material-UI (MUI)",
      "Ant Design",
      "Highcharts",
      "Chart.js",
      "HTML5/CSS3",
    ],
  },
  {
    titleKey: "skills.backend",
    icon: Server,
    tint: "bg-sky/45 text-[#24609e]",
    skills: ["Node.js (Express.js)", "NestJS", "FastAPI", "Spring Boot (Java)"],
  },
  {
    titleKey: "skills.databases",
    icon: Database,
    tint: "bg-mint/45 text-[#1f7a58]",
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis (Caching)", "Supabase", "Vector Databases"],
  },
  {
    titleKey: "skills.cloudDevOps",
    icon: Cloud,
    tint: "bg-peach/40 text-[#b5532a]",
    skills: [
      "AWS (Lambda, Amplify, RDS, S3)",
      "Docker",
      "GitHub Actions",
      "GitLab CI",
      "Vercel",
      "Cloudflare",
      "DigitalOcean",
      "Grafana",
      "Snyk",
    ],
  },
  {
    titleKey: "skills.specialized",
    icon: Wand2,
    tint: "bg-accent-soft text-accent",
    skills: [
      "Mapbox (Geospatial Mapping)",
      "Vector Tiles",
      "k6 (Performance/Load Testing)",
      "n8n (Workflow Automation)",
    ],
  },
  {
    titleKey: "skills.integration",
    icon: Plug,
    tint: "bg-butter/50 text-[#8a6300]",
    skills: ["Stripe", "Omise", "Resend", "SendGrid"],
  },
];

export function TechnicalArsenal() {
  const { t } = useLocale();

  return (
    <Section id="skills" maxWidth="6xl">
      <SectionHeading
        index="02"
        title={t("skills.title")}
        subtitle={t("skills.subtitle")}
        icon={Blocks}
        tint="butter"
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((group, i) => (
          <motion.div
            key={group.titleKey}
            initial={{ opacity: 0, y: 24, rotate: i % 2 ? 2 : -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: (i % 4) * 0.08, type: "spring", stiffness: 180, damping: 18 }}
            className={i === 0 ? "sm:col-span-2" : ""}
          >
            <TiltCard>
              <div className="clay flex h-full flex-col p-5">
                <div className="mb-4 flex items-center gap-3">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${group.tint}`}>
                    <group.icon size={18} />
                  </span>
                  <h3 className="font-display text-lg font-semibold leading-tight text-ink">{t(group.titleKey)}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <TechTag key={skill} variant="pill">
                      {skill}
                    </TechTag>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
