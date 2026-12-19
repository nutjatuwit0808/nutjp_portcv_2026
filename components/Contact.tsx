"use client";

import { useState } from "react";
import { useLocale } from "@/context/LocaleContext";
import { Section } from "@/components/ui/Section";

const EMAIL = "nutjatuwit.dev@gmail.com";
const PHONE = "0952282690";

export function Contact() {
  const { t } = useLocale();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <Section id="contact" index={7} district={t("map.post")} title={t("contact.headline")} lede={t("contact.subline")}>
      <dl className="border-t-2 border-ink">
        <div className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-3 border-b border-rule py-3">
          <dt className="annot">{t("contact.email")}</dt>
          <dd className="truncate">
            <a href={`mailto:${EMAIL}`} className="font-medium underline decoration-rule underline-offset-4 hover:decoration-accent">
              {EMAIL}
            </a>
          </dd>
          <dd>
            <button onClick={copy} className="border border-ink px-2 py-0.5 text-xs font-semibold hover:bg-ink hover:text-paper-2">
              {copied ? t("contact.copied") : t("contact.copy")}
            </button>
          </dd>
        </div>
        <div className="grid grid-cols-[5.5rem_1fr] items-center gap-3 border-b border-rule py-3">
          <dt className="annot">{t("contact.phone")}</dt>
          <dd>
            <a href={`tel:${PHONE}`} className="tnum font-medium underline decoration-rule underline-offset-4 hover:decoration-accent">
              {PHONE}
            </a>
          </dd>
        </div>
        <div className="grid grid-cols-[5.5rem_1fr] items-center gap-3 border-b border-rule py-3">
          <dt className="annot">GitHub</dt>
          <dd>
            <a
              href="https://github.com/nutjatuwit0808"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium underline decoration-rule underline-offset-4 hover:decoration-accent"
            >
              nutjatuwit0808
            </a>
          </dd>
        </div>
      </dl>
      <p className="mt-8 text-xs text-ink-2">
        © {new Date().getFullYear()} Jatuwit Pitukdansakul · {t("contact.footer")}
      </p>
    </Section>
  );
}
