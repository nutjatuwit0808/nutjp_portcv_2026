"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/context/LocaleContext";
import { LANDMARKS, coordsFor, mapProgress, scaleFor, zoomFor } from "@/lib/city";

/**
 * Map chrome in the corner: zoom level, scale bar, coordinates and a north
 * arrow. Values follow the camera's scroll position, so zooming into the
 * city reads like zooming in a GIS viewer.
 */
export function MapHUD() {
  const { t } = useLocale();
  const [p, setP] = useState(() => mapProgress.get());

  useEffect(() => {
    let raf = 0;
    const unsub = mapProgress.on("change", (v) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setP(v));
    });
    return () => {
      cancelAnimationFrame(raf);
      unsub();
    };
  }, []);

  const zoom = zoomFor(p);
  const scale = scaleFor(zoom);
  const i = Math.min(LANDMARKS.length - 1, Math.round(p));
  const l = LANDMARKS[i];
  const { lat, lon } = coordsFor(l.at[0], l.at[2]);
  // Scale bar: 60px stands for this many metres at the current scale (approx.).
  const meters = Math.round((60 * 0.00028 * scale) / 10) * 10;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed bottom-4 right-4 z-30 hidden select-none flex-col items-end gap-2 text-ink md:flex"
    >
      <div className="sheet flex items-center gap-4 px-3 py-2 text-xs">
        <svg width="18" height="26" viewBox="0 0 18 26" className="shrink-0">
          <path d="M9 1 L16 20 L9 16 L2 20 Z" fill="var(--ink)" />
          <path d="M9 1 L9 16 L2 20 Z" fill="var(--accent)" />
          <text x="9" y="26" textAnchor="middle" fontSize="7" fontWeight="700" fill="var(--ink)">N</text>
        </svg>
        <div className="flex flex-col gap-1">
          <div className="flex items-baseline gap-3">
            <span className="tnum font-semibold">z{zoom.toFixed(1)}</span>
            <span className="tnum text-ink-2">1 : {scale.toLocaleString("en-US")}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex h-1.5 w-[60px] border border-ink">
              <span className="h-full w-1/2 bg-ink" />
            </span>
            <span className="tnum text-ink-2">{meters >= 1000 ? `${(meters / 1000).toFixed(1)} km` : `${meters} m`}</span>
          </div>
        </div>
        <div className="tnum border-l border-rule pl-3 leading-tight text-ink-2">
          <div>{lat.toFixed(4)}° N</div>
          <div>{lon.toFixed(4)}° E</div>
        </div>
      </div>
      <div className="annot bg-paper-2/90 px-2 py-0.5">{t(l.labelKey)}</div>
    </div>
  );
}
