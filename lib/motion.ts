/**
 * Shared framer-motion presets. Smooth deceleration only, no bounce.
 */
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const fadeInUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" } as const,
  transition: { duration: 0.6, ease: EASE_OUT },
} as const;

export function stagger(index: number, base = 0.5) {
  return { duration: base, delay: index * 0.06, ease: EASE_OUT };
}
