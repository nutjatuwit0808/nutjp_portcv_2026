"use client";

import { useLocale } from "@/context/LocaleContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { SECTION_IDS, SECTION_LABEL_KEYS, scrollToSection, useScrollSpy } from "@/lib/scroll-utils";

/**
 * Desktop navigation styled as a map legend: numbered districts, the current
 * one marked with the road colour.
 */
export function FloatingSidebar() {
  const activeSection = useScrollSpy();
  const { t } = useLocale();

  return (
    <nav
      className="fixed left-5 top-5 z-40 hidden w-52 lg:block"
      aria-label="Section navigation"
    >
      <div className="sheet px-4 pb-3 pt-3">
        <p className="annot mb-2 flex items-center justify-between">
          <span>{t("map.legend")}</span>
          <LanguageSwitcher />
        </p>
        <ol className="space-y-0.5">
          {SECTION_IDS.map((id, i) => {
            const active = activeSection === id;
            return (
              <li key={id}>
                <button
                  onClick={() => scrollToSection(id)}
                  aria-current={active ? "true" : undefined}
                  className={`flex w-full items-center gap-2.5 py-1 text-left text-sm transition-colors ${
                    active ? "font-semibold text-ink" : "text-ink-2 hover:text-ink"
                  }`}
                >
                  <span
                    className={`tnum flex h-5 w-5 shrink-0 items-center justify-center text-[10px] font-bold transition-colors ${
                      active ? "bg-accent text-paper-2" : "border border-rule text-ink-2"
                    }`}
                  >
                    {i === 0 ? "★" : i}
                  </span>
                  {t(SECTION_LABEL_KEYS[id])}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
