"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, FileDown, FolderKanban, Github, Mail, MousePointerClick, Sparkles } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { scrollToSection } from "@/lib/scroll-utils";
import { BotFace } from "@/components/fx/BotFace";
import { CountUp } from "@/components/fx/CountUp";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="animate-bounce">
        <BotFace size={96} />
      </div>
    </div>
  ),
});

const STATS = [
  { value: 7, suffix: "+", key: "years" },
  { value: 85, suffix: "%", key: "faster" },
  { value: 7, suffix: "", key: "caseStudies" },
  { value: 2, suffix: "", key: "mentored" },
] as const;

export function Hero() {
  const [imgError, setImgError] = useState(false);
  const { t } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const k = reduce ? 0 : 1;
  const textY = useTransform(scrollYProgress, [0, 1], [0, 140 * k]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2]);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, -80 * k]);
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1 - 0.15 * k]);

  return (
    <section ref={ref} id="hero" className="relative flex min-h-screen flex-col justify-center px-5 pb-16 pt-24 sm:px-6">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-6 lg:grid-cols-[1.05fr_1fr]">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2fb886]" />
              </span>
              {t("hero.badge")}
            </span>

            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ rotate: -8, scale: 1.06 }}
                className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-4 border-surface bg-accent-soft shadow-md sm:h-20 sm:w-20"
              >
                {imgError ? (
                  <span className="font-display text-2xl font-bold text-accent">JP</span>
                ) : (
                  <Image
                    src="/nutjatuwit_cleaned.webp"
                    alt="Jatuwit Pitukdansakul"
                    width={80}
                    height={80}
                    className="h-full w-full object-cover"
                    priority
                    unoptimized
                    onError={() => setImgError(true)}
                  />
                )}
              </motion.div>
              <p className="text-left text-lg text-muted">
                {t("hero.greeting")}
                <br />
                <span className="font-display text-xl font-semibold text-ink sm:text-2xl">{t("hero.name")}</span>
              </p>
            </div>

            <h1 className="font-display text-4xl font-bold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
              {t("hero.tagline")}
              <br />
              <span className="bg-gradient-to-r from-accent via-[#c255c9] to-[#ff8a5c] bg-clip-text text-transparent">
                {t("hero.taglineAccent")}
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">{t("hero.subtitle")}</p>

            <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ y: 1, scale: 0.98 }}
                onClick={() => scrollToSection("case-studies")}
                className="flex items-center gap-2 rounded-2xl bg-accent px-6 py-3 font-semibold text-white shadow-[0_5px_0_0_#4b3ed4] transition-shadow hover:shadow-[0_7px_0_0_#4b3ed4] active:shadow-[0_2px_0_0_#4b3ed4]"
              >
                <FolderKanban size={20} />
                {t("hero.cta.viewProjects")}
              </motion.button>
              <motion.a
                href="/resume_jatuwit_2026.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                whileTap={{ y: 1, scale: 0.98 }}
                className="flex items-center gap-2 rounded-2xl border border-line bg-surface px-6 py-3 font-semibold text-ink shadow-[0_5px_0_0_#e3dcf7]"
              >
                <FileDown size={20} />
                {t("hero.cta.downloadResume")}
              </motion.a>
              <div className="flex items-center gap-1">
                <a
                  href="https://github.com/nutjatuwit0808"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl p-3 text-muted transition-colors hover:bg-surface hover:text-ink"
                  aria-label="GitHub"
                >
                  <Github size={22} />
                </a>
                <a
                  href="mailto:nutjatuwit.dev@gmail.com"
                  className="rounded-xl p-3 text-muted transition-colors hover:bg-surface hover:text-ink"
                  aria-label="Email"
                >
                  <Mail size={22} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: sceneY, scale: sceneScale }}
          className="relative order-1 h-[320px] sm:h-[420px] lg:order-2 lg:h-[560px]"
        >
          <HeroScene />
          <p className="pointer-events-none absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-surface/80 px-3 py-1 text-xs text-muted shadow-sm backdrop-blur">
            <MousePointerClick size={14} />
            {t("hero.pokeHint")}
          </p>
        </motion.div>
      </div>

      {/* Quick stats */}
      <div className="mx-auto mt-10 grid w-full max-w-6xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <motion.div
            key={s.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.08, type: "spring", stiffness: 200, damping: 18 }}
            whileHover={{ y: -4, rotate: i % 2 ? 1.5 : -1.5 }}
            className="clay flex flex-col gap-1 !rounded-2xl px-4 py-4"
          >
            <span className="font-display text-3xl font-bold text-ink">
              <CountUp to={s.value} suffix={s.suffix} />
            </span>
            <span className="text-sm leading-snug text-muted">{t(`hero.stats.${s.key}`)}</span>
          </motion.div>
        ))}
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToSection("about")}
        animate={reduce ? undefined : { y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="mx-auto mt-10 flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted hover:text-ink"
      >
        <Sparkles size={14} />
        {t("hero.scrollHint")}
        <ArrowDown size={14} />
      </motion.button>
    </section>
  );
}
