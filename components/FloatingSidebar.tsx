"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/context/LocaleContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import {
  SECTION_IDS,
  SECTION_LABEL_KEYS,
  scrollToSection,
  useScrollSpy,
} from "@/lib/scroll-utils";

export function FloatingSidebar() {
  const activeSection = useScrollSpy();
  const { t } = useLocale();

  return (
    <nav
      className="fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 lg:flex lg:flex-col lg:items-start lg:gap-4"
      aria-label="Section navigation"
    >
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="clay isolate flex flex-col gap-1 !rounded-2xl px-2 py-3"
      >
        {SECTION_IDS.map((id) => {
          const active = activeSection === id;
          return (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`relative flex items-center gap-2 rounded-xl px-3 py-1.5 text-left text-xs transition-colors ${
                active ? "font-semibold text-accent" : "text-muted hover:text-ink"
              }`}
              aria-current={active ? "true" : undefined}
            >
              {active && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-xl bg-accent-soft"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span
                className={`h-1.5 w-1.5 rounded-full transition-colors ${active ? "bg-accent" : "bg-line"}`}
              />
              {t(SECTION_LABEL_KEYS[id])}
            </button>
          );
        })}
      </motion.div>
      <LanguageSwitcher />
    </nav>
  );
}
