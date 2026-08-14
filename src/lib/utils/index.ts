export { cn } from "./cn";

export function estimateTokens(text: string): number {
  return Math.ceil(text.length / 3.8);
}

export function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function calculateQualityScore(wordCount: number, sections: number): number {
  const wordScore = Math.min(wordCount / 120, 1) * 50;
  const sectionScore = Math.min(sections / 10, 1) * 30;
  const bonus = wordCount > 6000 ? 20 : wordCount > 3000 ? 15 : 10;
  return Math.min(Math.round(wordScore + sectionScore + bonus), 100);
}

export function calculateComplexityScore(settings: {
  animationLevel: number;
  creativityLevel: number;
  luxuryLevel: number;
}): number {
  return Math.min(
    Math.round(
      settings.animationLevel * 12 + settings.creativityLevel * 12 + settings.luxuryLevel * 12 + 24,
    ),
    100,
  );
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);

  if (diffMin < 1) return "just now";
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay < 7) return `${diffDay}d ago`;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function delay(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

export function truncate(str: string, max: number): string {
  if (str.length <= max) return str;
  return str.slice(0, max - 3) + "...";
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 10);
}
