"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { useLocale } from "@/context/LocaleContext";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();
  // Each switcher (sidebar and mobile nav) needs its own pill id, or the hidden
  // copy takes over the shared layout animation and the visible pill fades out.
  const pillId = `lang-pill-${useId()}`;

  return (
    <div className="relative isolate flex rounded-full border border-line bg-surface p-0.5 shadow-sm">
      {(["th", "en"] as const).map((loc) => {
        const active = locale === loc;
        return (
          <button
            key={loc}
            type="button"
            onClick={() => setLocale(loc)}
            className={`relative rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              active ? "text-white" : "text-muted hover:text-ink"
            }`}
            aria-label={`Switch to ${loc === "th" ? "Thai" : "English"}`}
            aria-pressed={active}
          >
            {active && (
              <motion.span
                layoutId={pillId}
                className="absolute inset-0 -z-10 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 420, damping: 30 }}
              />
            )}
            <span className="relative">{loc.toUpperCase()}</span>
          </button>
        );
      })}
    </div>
  );
}
