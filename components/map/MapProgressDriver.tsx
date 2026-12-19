"use client";

import { useEffect } from "react";
import { SECTION_IDS } from "@/lib/scroll-utils";
import { mapProgress } from "@/lib/city";

/**
 * Turns page scroll into a fractional section index (see lib/city.ts).
 * The "reading line" sits 45% down the viewport.
 */
export function MapProgressDriver() {
  useEffect(() => {
    let tops: number[] = [];
    const measure = () => {
      tops = SECTION_IDS.map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : 0;
      });
    };
    const update = () => {
      const line = window.scrollY + window.innerHeight * 0.45;
      if (line <= tops[1]) {
        mapProgress.set(Math.max(0, Math.min(1, window.scrollY / Math.max(1, tops[1] - window.innerHeight * 0.45))));
        return;
      }
      for (let i = 1; i < tops.length; i++) {
        const a = tops[i];
        const b = i + 1 < tops.length ? tops[i + 1] : document.documentElement.scrollHeight;
        if (line < b || i === tops.length - 1) {
          mapProgress.set(i + Math.max(0, Math.min(1, (line - a) / Math.max(1, b - a))) * (i === tops.length - 1 ? 0 : 1));
          return;
        }
      }
    };
    measure();
    update();
    const onResize = () => {
      measure();
      update();
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return null;
}
