"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Github, Mail, MessageCircleHeart, Phone } from "lucide-react";
import { useLocale } from "@/context/LocaleContext";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BotFace } from "@/components/fx/BotFace";

const EMAIL = "nutjatuwit.dev@gmail.com";
const PHONE = "0952282690";

export function Contact() {
  const { t } = useLocale();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <Section id="contact" maxWidth="4xl">
      <SectionHeading index="07" title={t("contact.title")} icon={MessageCircleHeart} tint="pink" />
      <div className="clay relative overflow-hidden p-6 sm:p-10">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-pink/30" />
        <div className="absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-accent-soft" />
        <div className="relative flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <motion.div
            animate={{ rotate: [0, -8, 8, -4, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 2.5 }}
            className="shrink-0"
          >
            <BotFace mood={copied ? "happy" : "idle"} size={88} />
          </motion.div>
          <div className="flex-1">
            <p className="font-display text-2xl font-semibold text-ink">{t("contact.headline")}</p>
            <p className="mt-1 text-muted">{t("contact.subline")}</p>
          </div>
        </div>

        <div className="relative mt-8 grid gap-3 lg:grid-cols-[1.5fr_1fr_1fr]">
          <button
            type="button"
            onClick={copyEmail}
            className="group flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-left shadow-[0_4px_0_0_#e3dcf7] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
          >
            <span className="flex min-w-0 items-center gap-3">
              <Mail size={20} className="shrink-0 text-accent" />
              <span className="truncate text-sm font-medium text-ink">{EMAIL}</span>
            </span>
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <motion.span key="ok" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="flex items-center gap-1 text-xs font-semibold text-[#2fb886]">
                  <Check size={14} />
                  {t("contact.copied")}
                </motion.span>
              ) : (
                <motion.span key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                  <Copy size={16} className="text-muted group-hover:text-ink" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <a
            href={`tel:${PHONE}`}
            className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 shadow-[0_4px_0_0_#e3dcf7] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
          >
            <Phone size={20} className="text-[#2fb886]" />
            <span className="text-sm font-medium text-ink">{PHONE}</span>
          </a>
          <a
            href="https://github.com/nutjatuwit0808"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 shadow-[0_4px_0_0_#e3dcf7] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
          >
            <Github size={20} className="text-ink" />
            <span className="text-sm font-medium text-ink">nutjatuwit0808</span>
          </a>
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-muted">
        © {new Date().getFullYear()} Jatuwit Pitukdansakul · {t("contact.footer")}
      </p>
    </Section>
  );
}
