/**
 * `sizes` values matching the real slots, so the browser picks a file
 * no wider than the slot needs.
 */
export const SIZES = {
  lead: "(max-width: 768px) 100vw, 870px",
  card: "(max-width: 768px) 100vw, 280px",
  body: "(max-width: 768px) 100vw, 648px",
  rail: "(max-width: 1024px) 100vw, 320px",
  thumb: "(max-width: 768px) 100vw, 288px",
} as const;

