"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * ฉากหลังแบบ parallax: ก้อนสีพาสเทลเบลอและรูปทรงเล็ก ๆ ที่เลื่อนด้วยความเร็วต่างกัน
 * อยู่หลังเนื้อหาทั้งหมด (pointer-events: none) จึงไม่รบกวนการอ่าน
 */
export function ParallaxBackdrop() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const k = reduce ? 0 : 1;
  const slow = useTransform(scrollYProgress, [0, 1], [0, -300 * k]);
  const mid = useTransform(scrollYProgress, [0, 1], [0, -700 * k]);
  const fast = useTransform(scrollYProgress, [0, 1], [0, -1300 * k]);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 360 * k]);
  const spinBack = useTransform(scrollYProgress, [0, 1], [0, -540 * k]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="paper-dots absolute inset-0" />

      {/* Blurred colour blobs */}
      <motion.div style={{ y: slow }} className="absolute inset-0">
        <div className="absolute -left-32 top-[5%] h-[28rem] w-[28rem] rounded-full bg-[#e9e4ff] blur-3xl" />
        <div className="absolute -right-24 top-[45%] h-[24rem] w-[24rem] rounded-full bg-[#ffe6d9] blur-3xl" />
        <div className="absolute left-[30%] top-[95%] h-[26rem] w-[26rem] rounded-full bg-[#dcf6ea] blur-3xl" />
        <div className="absolute -left-20 top-[150%] h-[24rem] w-[24rem] rounded-full bg-[#ffe3ef] blur-3xl" />
      </motion.div>

      {/* Little floating shapes */}
      <motion.div style={{ y: mid }} className="absolute inset-0 opacity-40 sm:opacity-100">
        <motion.div style={{ rotate: spin }} className="absolute left-[8%] top-[70%] h-10 w-10 rounded-xl bg-butter/70" />
        <motion.div style={{ rotate: spinBack }} className="absolute right-[10%] top-[110%] h-0 w-0 border-x-[18px] border-b-[30px] border-x-transparent border-b-sky/80" />
        <div className="absolute right-[6%] top-[20%] h-6 w-6 rounded-full bg-pink/80" />
        <div className="absolute left-[5%] top-[140%] h-8 w-8 rounded-full border-4 border-mint" />
      </motion.div>

      <motion.div style={{ y: fast }} className="absolute inset-0 opacity-40 sm:opacity-100">
        <div className="absolute left-[14%] top-[45%] h-3 w-3 rounded-full bg-accent/40" />
        <motion.div style={{ rotate: spin }} className="absolute right-[18%] top-[85%] h-5 w-5 rounded-md bg-peach/80" />
        <div className="absolute left-[85%] top-[160%] h-4 w-4 rounded-full bg-accent/30" />
        <motion.div style={{ rotate: spinBack }} className="absolute left-[40%] top-[200%] h-6 w-6 rounded-lg border-4 border-pink" />
        <div className="absolute left-[70%] top-[240%] h-3 w-3 rounded-full bg-mint" />
      </motion.div>
    </div>
  );
}
