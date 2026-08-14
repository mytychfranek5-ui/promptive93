export interface VintedTip {
  category: "timing" | "photos" | "pricing" | "keywords" | "trust";
  title: string;
  body: string;
}

// Curated tips based on real Vinted seller data (2024-2026).
// Kept small — user shouldn't need to scroll. Rotate/expand as trends shift.
export const VINTED_TIPS: VintedTip[] = [
  {
    category: "timing",
    title: "Bump between 19:00–22:00 local time",
    body: 'Vinted\'s feed activity peaks in the evening — most buyers scroll after dinner. Relisting ("bump") an item in that window doubles impressions vs. bumping at 03:00.',
  },
  {
    category: "timing",
    title: "Sunday evening = the money window",
    body: "Sundays 18:00–23:00 are Vinted's highest-volume slot across PL/DE/FR. Save your best 3 listings for a Sunday bump.",
  },
  {
    category: "photos",
    title: "Cover photo = full item, centered, clean bg",
    body: "The cover image is 90% of your CTR. Never use a close-up as cover. Full item, plain background, natural light — beats a hero on a cluttered bed every time.",
  },
  {
    category: "photos",
    title: "Photo #2 should be the brand tag",
    body: "Buyers scroll photos left-to-right and drop off after image 3. Put the brand label second — it's the #1 trust signal for buying decisions.",
  },
  {
    category: "photos",
    title: "Always show defects up close",
    body: "Hidden wear = returns + bad reviews. A clear defect photo builds trust and stops bargain-hunters from opening disputes.",
  },
  {
    category: "pricing",
    title: "Start 15% above your target",
    body: "Vinted buyers negotiate. Set your price 15% above what you'd actually accept — leaves room for an offer without listing at a loss.",
  },
  {
    category: "pricing",
    title: "End prices in 9 or 5",
    body: "60 PLN performs worse than 59 PLN, and 65 PLN outperforms both. Psychological pricing works even on Vinted.",
  },
  {
    category: "keywords",
    title: "First 30 characters of title = SEO gold",
    body: "Vinted's search algorithm weights the start of the title heavily. Brand → item type → size → key attribute. Not the reverse.",
  },
  {
    category: "keywords",
    title: "Mix broad + niche hashtags",
    body: "6 broad (#dress, #vintage) + 6 mid (#slipdress, #zaraminidress) + 6 niche (#y2kbeigedress). Broad-only gets buried, niche-only never surfaces.",
  },
  {
    category: "trust",
    title: "Reply to messages in under 1h",
    body: "Fast reply rate is a hidden ranking factor. Sellers who respond in <1h get 2-3x more impressions than 24h+ responders.",
  },
  {
    category: "trust",
    title: "Ship within 24h, always",
    body: "Vinted flags slow shippers. Ship next-day, mark as sent immediately, and your listings will rank higher in category feeds for the next 7 days.",
  },
];
