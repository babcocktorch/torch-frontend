/**
 * `sizes` values matching the real slots, so the browser picks a file
 * no wider than the slot needs.
 */
export const SIZES = {
  lead: "(max-width: 768px) 100vw, 870px",
  /** Homepage lead photo: three fifths of the main column. */
  homeLead: "(max-width: 768px) 100vw, 540px",
  /** One of four equal cards across the page (homepage Arts). */
  quarter: "(max-width: 768px) 100vw, (max-width: 1280px) 25vw, 296px",
  /** The narrow sub-column of a news block, about 39% of the main column. */
  secondary: "(max-width: 768px) 100vw, 340px",
  card: "(max-width: 768px) 100vw, 280px",
  body: "(max-width: 768px) 100vw, 648px",
  rail: "(max-width: 1024px) 100vw, 320px",
  thumb: "(max-width: 768px) 100vw, 288px",
} as const;

