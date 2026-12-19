"use client";

import { useLocale } from "@/context/LocaleContext";
import { Section } from "@/components/ui/Section";

const SKILL_GROUPS: { titleKey: string; skills: string[]; lead?: boolean }[] = [
  {
    titleKey: "skills.agentic",
    lead: true,
    skills: ["Agent Skills", "MCP Servers", "Claude Code", "LLM Evals", "RAG", "Multi-Agent Systems", "LoRA Fine-tuning", "Vector Databases"],
  },
  { titleKey: "skills.specialized", skills: ["Mapbox", "Vector Tiles", "GeoJSON pipelines", "k6 load testing", "n8n"] },
  { titleKey: "skills.programming", skills: ["TypeScript", "JavaScript", "Python", "Java"] },
  {
    titleKey: "skills.frontend",
    skills: ["React", "Next.js", "Redux", "Zustand", "Tailwind CSS", "MUI", "Ant Design", "Highcharts", "Chart.js"],
  },
  { titleKey: "skills.backend", skills: ["Node.js (Express)", "NestJS", "FastAPI", "Spring Boot"] },
  { titleKey: "skills.databases", skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase"] },
  {
    titleKey: "skills.cloudDevOps",
    skills: ["AWS (Lambda, Amplify, RDS, S3)", "Docker", "GitHub Actions", "GitLab CI", "Vercel", "Cloudflare", "DigitalOcean", "Grafana", "Snyk"],
  },
  { titleKey: "skills.integration", skills: ["Stripe", "Omise", "Resend", "SendGrid"] },
];

export function TechnicalArsenal() {
  const { t } = useLocale();

  return (
    <Section id="skills" index={2} district={t("map.workshop")} title={t("skills.title")} wide>
      <dl>
        {SKILL_GROUPS.map((g) => (
          <div
            key={g.titleKey}
            className={`grid gap-1 border-t border-rule py-3 sm:grid-cols-[11rem_1fr] sm:gap-4 ${g.lead ? "border-t-2 border-t-ink" : ""}`}
          >
            <dt className={`font-display font-bold leading-snug ${g.lead ? "text-accent" : ""}`}>{t(g.titleKey)}</dt>
            <dd className={`min-w-0 ${g.lead ? "text-[1.02rem] font-medium" : "text-ink-2"}`}>
              {g.skills.map((s, i) => (
                <span key={s}>
                  {i > 0 && " "}
                  <span className="whitespace-nowrap">
                    {i > 0 && <span className="mr-1.5 text-rule">·</span>}
                    {s}
                  </span>
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
