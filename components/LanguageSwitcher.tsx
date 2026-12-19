"use client";

import { useLocale } from "@/context/LocaleContext";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  return (
    <span className="inline-flex border border-ink text-[11px] font-semibold normal-case tracking-normal">
      {(["th", "en"] as const).map((loc) => {
        const active = locale === loc;
        return (
          <button
            key={loc}
            type="button"
            onClick={() => setLocale(loc)}
            className={`px-2 py-0.5 transition-colors ${active ? "bg-ink text-paper-2" : "bg-paper-2 text-ink hover:bg-paper"}`}
            aria-label={`Switch to ${loc === "th" ? "Thai" : "English"}`}
            aria-pressed={active}
          >
            {loc.toUpperCase()}
          </button>
        );
      })}
    </span>
  );
}
