"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocale } from "@/context/LocaleContext";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { BotFace } from "@/components/fx/BotFace";
import { SECTION_IDS, SECTION_LABEL_KEYS, scrollToSection, useScrollSpy } from "@/lib/scroll-utils";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const { t } = useLocale();
  const active = useScrollSpy();

  const handleLinkClick = (id: string) => {
    scrollToSection(id);
    setOpen(false);
  };

  return (
    <>
      <div className="fixed right-4 top-4 z-50 flex items-center gap-2 lg:hidden">
        <LanguageSwitcher />
        <button
          onClick={() => setOpen(true)}
          className="rounded-2xl border border-line bg-surface p-2 text-ink shadow-sm"
          aria-label="Open menu"
        >
          <Menu size={22} />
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
              className="fixed inset-0 z-40 bg-[#1f1b3d]/30 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed right-0 top-0 z-50 flex h-full w-72 flex-col gap-1 rounded-l-3xl bg-surface p-6 pt-6 shadow-2xl lg:hidden"
              aria-label="Mobile navigation"
            >
              <div className="mb-4 flex items-center justify-between">
                <BotFace mood="happy" size={40} />
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-xl p-2 text-muted hover:text-ink"
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>
              {SECTION_IDS.map((id, i) => (
                <motion.button
                  key={id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                  onClick={() => handleLinkClick(id)}
                  className={`rounded-xl px-3 py-2.5 text-left font-medium transition-colors ${
                    active === id ? "bg-accent-soft text-accent" : "text-ink hover:bg-[#f6f3fd]"
                  }`}
                >
                  {t(SECTION_LABEL_KEYS[id])}
                </motion.button>
              ))}
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
