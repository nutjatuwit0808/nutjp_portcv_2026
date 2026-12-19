"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { scrollToSection } from "@/lib/scroll-utils";
import { EASE_OUT } from "@/lib/motion";

export function Hero() {
  const [imgError, setImgError] = useState(false);
  const { t } = useLocale();

  return (
    <section id="hero" className="relative z-10 flex min-h-[100svh] flex-col justify-end px-4 pb-10 pt-[42svh] sm:px-6 lg:justify-center lg:pl-[17rem] lg:pt-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE_OUT }}
        className="sheet w-full max-w-[36rem] px-5 py-6 sm:px-8 sm:py-8"
      >
        <div className="flex items-center gap-3">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden border border-ink bg-paper">
            {imgError ? (
              <span className="flex h-full w-full items-center justify-center font-display font-bold">JP</span>
            ) : (
              <Image
                src="/nutjatuwit_cleaned.webp"
                alt="Jatuwit Pitukdansakul"
                width={56}
                height={56}
                className="h-full w-full object-cover"
                priority
                unoptimized
                onError={() => setImgError(true)}
              />
            )}
          </div>
          <div>
            <p className="font-display text-lg font-bold leading-tight">{t("hero.name")}</p>
            <p className="annot tnum">{t("hero.place")}</p>
          </div>
        </div>

        <h1 className="mt-6 font-display text-[2.4rem] font-extrabold leading-[1.02] tracking-tight sm:text-[3.4rem]">
          {t("hero.tagline")}
        </h1>
        <p className="mt-4 max-w-prose text-[1.05rem] leading-relaxed text-ink-2">{t("hero.subtitle")}</p>

        <ul className="mt-5 space-y-1.5 border-t border-rule pt-4 text-[0.95rem]">
          {(["years", "faster", "mentored"] as const).map((k) => (
            <li key={k} className="flex gap-2.5">
              <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-accent" />
              <span>{t(`hero.facts.${k}`)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <button
            onClick={() => scrollToSection("case-studies")}
            className="bg-ink px-5 py-2.5 font-semibold text-paper-2 transition-colors hover:bg-accent"
          >
            {t("hero.cta.viewProjects")}
          </button>
          <a
            href="/resume_jatuwit_2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold underline decoration-rule decoration-2 underline-offset-4 hover:decoration-accent"
          >
            {t("hero.cta.downloadResume")}
            <ArrowUpRight size={15} />
          </a>
          <a
            href="https://github.com/nutjatuwit0808"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-2 underline decoration-rule underline-offset-4 hover:text-ink"
          >
            GitHub
          </a>
        </div>
      </motion.div>

      <button
        onClick={() => scrollToSection("about")}
        className="mt-6 inline-flex items-center gap-2 self-start bg-paper-2/90 px-3 py-1.5 text-sm text-ink-2 hover:text-ink"
      >
        <ArrowDown size={14} />
        {t("hero.scrollHint")}
      </button>
    </section>
  );
}
