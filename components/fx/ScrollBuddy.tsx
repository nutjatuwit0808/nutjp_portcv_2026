"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useLocale } from "@/context/LocaleContext";
import { SECTION_LABEL_KEYS, useScrollSpy } from "@/lib/scroll-utils";
import { BotFace } from "@/components/fx/BotFace";

/**
 * เพื่อนร่วมทางตอนเลื่อนหน้า: หุ่นยนต์ตัวเล็กไต่ราวด้านขวาตามความคืบหน้า
 * และโผล่ป้ายบอกชื่อ section เมื่อเข้า section ใหม่ คลิกเพื่อกลับขึ้นบนสุด
 * บนมือถือแสดงเป็นแถบความคืบหน้าบาง ๆ ด้านบน
 */
export function ScrollBuddy() {
  const { t } = useLocale();
  const active = useScrollSpy();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const top = useTransform(progress, [0, 1], ["0%", "100%"]);
  const [bubble, setBubble] = useState(false);
  const [mood, setMood] = useState<"idle" | "happy" | "wow">("idle");

  useEffect(() => {
    setBubble(true);
    setMood("wow");
    const a = setTimeout(() => setMood("idle"), 700);
    const b = setTimeout(() => setBubble(false), 1800);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [active]);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      if (v > 0.985) setMood("happy");
    });
  }, [scrollYProgress]);

  return (
    <>
      {/* Mobile / all: thin progress bar */}
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-accent via-pink to-peach"
      />

      {/* Desktop rail with the climbing bot */}
      <div aria-hidden className="fixed right-6 top-1/2 z-40 hidden h-[60vh] -translate-y-1/2 lg:block">
        <div className="absolute left-1/2 h-full w-1 -translate-x-1/2 rounded-full bg-line" />
        <motion.div
          style={{ scaleY: progress }}
          className="absolute left-1/2 h-full w-1 origin-top -translate-x-1/2 rounded-full bg-gradient-to-b from-accent to-pink"
        />
        <motion.button
          type="button"
          tabIndex={-1}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          onHoverStart={() => setMood("happy")}
          onHoverEnd={() => setMood("idle")}
          style={{ top }}
          whileHover={{ scale: 1.15, rotate: -6 }}
          whileTap={{ scale: 0.9 }}
          className="pointer-events-auto absolute left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer drop-shadow-[0_6px_8px_rgba(76,62,160,0.25)]"
        >
          <BotFace mood={mood} size={44} />
          <AnimatePresence>
            {bubble && (
              <motion.span
                initial={{ opacity: 0, x: 8, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 8, scale: 0.8 }}
                className="absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink shadow-sm"
              >
                {t(SECTION_LABEL_KEYS[active])}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </>
  );
}
