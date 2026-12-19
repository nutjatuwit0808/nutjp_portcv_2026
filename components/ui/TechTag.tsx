/** variant ของ TechTag */
export type TechTagVariant = "default" | "domain" | "pill";

interface TechTagProps {
  children: string;
  variant?: TechTagVariant;
}

const VARIANT_CLASS: Record<TechTagVariant, string> = {
  default: "rounded-lg bg-[#f3f0fb] px-2 py-0.5 text-xs text-[#4a4668]",
  domain: "rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent",
  pill: "keycap",
};

/**
 * Tag แสดง tech/skill - ใช้ซ้ำใน CaseStudyCard, FeaturedProjects, TechnicalArsenal
 */
export function TechTag({ children, variant = "default" }: TechTagProps) {
  return <span className={VARIANT_CLASS[variant]}>{children}</span>;
}
