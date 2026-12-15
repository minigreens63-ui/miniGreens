// Display-only product copy transforms. The DB `name` (shared with the mobile
// app) keeps the internal form like "Green Vitality (Bag)"; the website shows a
// cleaner label. Nothing here is persisted.

/**
 * Strip a trailing parenthetical variant marker for display, e.g.
 * "Green Vitality (Bag)" → "Green Vitality". Names without one pass through.
 */
const NAME_FIXES: Record<string, string> = {
  "Winter wellness": "Winter Wellness",
  "Pre Workout Freshness": "Pre-Workout Freshness",
  "Herbal breath": "Herbal Breathe",
};

export function displayName(raw: string): string {
  if (NAME_FIXES[raw]) return NAME_FIXES[raw];
  return raw.replace(/\s*\([^)]*\)\s*$/, "").trim() || raw;
}

// Display-only: soften tags/benefits that read as health claims. DB values are untouched.
const SOFTER_LABELS: Record<string, string> = {
  "immunity & wellness": "Everyday Wellness",
  "cough & throat comfort": "Throat Comfort",
  "stress & relaxation": "Calm & Unwind",
};

export function displayBenefit(raw: string): string {
  return SOFTER_LABELS[raw.trim().toLowerCase()] ?? raw;
}
