"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from "@/context/LocaleContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { SECTION_IDS, SECTION_LABEL_KEYS, scrollToSection, useScrollSpy } from "@/lib/scroll-utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const { t } = useLocale();
  const active = useScrollSpy();

  const go = (id: string) => {
    scrollToSection(id);
    setOpen(false);
  };

  return (
    <>
      <div className="fixed right-3 top-3 z-50 flex items-center gap-2 lg:hidden">
        <LanguageSwitcher />
        <button onClick={() => setOpen(true)} className="sheet p-2 text-ink" aria-label="Open menu">
          <Menu size={20} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-ink/25 lg:hidden"
              aria-hidden="true"
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", ease: [0.22, 1, 0.36, 1], duration: 0.35 }}
              className="fixed right-0 top-0 z-50 flex h-full w-72 flex-col border-l border-ink bg-paper-2 p-5 lg:hidden"
              aria-label="Mobile navigation"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="annot">{t("map.legend")}</span>
                <button onClick={() => setOpen(false)} className="p-2 text-ink" aria-label="Close menu">
                  <X size={20} />
                </button>
              </div>
              <ol>
                {SECTION_IDS.map((id, i) => (
                  <li key={id}>
                    <button
                      onClick={() => go(id)}
                      className={`flex w-full items-center gap-3 border-b border-rule py-3 text-left ${
                        active === id ? "font-semibold text-ink" : "text-ink-2"
                      }`}
                    >
                      <span
                        className={`tnum flex h-6 w-6 items-center justify-center text-xs font-bold ${
                          active === id ? "bg-accent text-paper-2" : "border border-rule"
                        }`}
                      >
                        {i === 0 ? "★" : i}
                      </span>
                      {t(SECTION_LABEL_KEYS[id])}
                    </button>
                  </li>
                ))}
              </ol>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
