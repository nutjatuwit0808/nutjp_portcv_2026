/**
 * Shared data for the miniature-city map: landmark per section, camera stops,
 * and the scroll-driven "map progress" value both the 3D scene and the HUD read.
 */
import { motionValue } from "framer-motion";
import type { SectionId } from "@/lib/scroll-utils";

export type Vec3 = [number, number, number];

export type Landmark = {
  id: SectionId;
  /** ground position of the landmark */
  at: Vec3;
  /** where the camera sits, relative to the landmark */
  cam: Vec3;
  /** map label shown above the landmark (i18n key) */
  labelKey: string;
};

/** City is roughly 64 x 64 units; 1 unit ≈ 10 m on the "map". */
export const LANDMARKS: Landmark[] = [
  { id: "hero", at: [0, 0, 0], cam: [0, 135, 28], labelKey: "map.city" },
  { id: "about", at: [-15, 0, -9], cam: [10, 15, 15], labelKey: "map.home" },
  { id: "skills", at: [-3, 0, 7], cam: [-11, 15, 14], labelKey: "map.workshop" },
  { id: "case-studies", at: [9, 0, -11], cam: [10, 16, 15], labelKey: "map.lab" },
  { id: "projects", at: [1, 0, -21], cam: [-12, 17, 14], labelKey: "map.office" },
  { id: "experience", at: [-19, 0, 14], cam: [12, 15, 14], labelKey: "map.station" },
  { id: "credentials", at: [13, 0, 15], cam: [-11, 15, 14], labelKey: "map.campus" },
  { id: "contact", at: [-5, 0, 22], cam: [10, 15, 14], labelKey: "map.post" },
];

/**
 * Fractional section index: 0 at the hero, 1 when "about" reaches the reading
 * line, 1.5 halfway to "skills", and so on. Written by MapProgressDriver,
 * read by the 3D camera and the HUD.
 */
export const mapProgress = motionValue(0);

/** Zoom level shown in the HUD, like a web map (z11 city → z18 street). */
export function zoomFor(progress: number) {
  const first = Math.min(1, progress);
  return 11 + first * 5 + Math.min(2, Math.max(0, progress - 1) * 0.3);
}

/** Map scale denominator for a zoom level at Bangkok's latitude (approx.). */
export function scaleFor(zoom: number) {
  const metersPerPx = (156543.03 * Math.cos((13.75 * Math.PI) / 180)) / 2 ** zoom;
  const denom = metersPerPx / 0.00028; // 0.28 mm "standard pixel"
  const nice = [500, 1000, 2000, 2500, 5000, 10000, 25000, 50000, 100000, 250000, 500000];
  return nice.reduce((best, n) => (Math.abs(n - denom) < Math.abs(best - denom) ? n : best), nice[0]);
}

/** Fake but plausible coordinates around central Bangkok for a world point. */
export function coordsFor(x: number, z: number) {
  const lat = 13.7563 - z * 0.0009;
  const lon = 100.5018 + x * 0.0009;
  return { lat, lon };
}
