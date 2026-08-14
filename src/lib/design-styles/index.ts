import type { DesignStyle } from "@/lib/types";
import type { DesignStyleSpec } from "./types";
import { claymorphism } from "./claymorphism";
import { glassmorphism } from "./glassmorphism";
import { minimalism } from "./minimalism";
import { spatialUi } from "./spatial-ui";
import { brutalism } from "./brutalism";
import { bentoUi } from "./bento-ui";

export type { DesignStyleSpec };

// Central registry — every supported style resolves to a full spec.
export const DESIGN_STYLES: Record<DesignStyle, DesignStyleSpec> = {
  claymorphism,
  glassmorphism,
  minimalism,
  "spatial-ui": spatialUi,
  brutalism,
  "bento-ui": bentoUi,
};

export function getDesignStyleSpec(style: DesignStyle | undefined): DesignStyleSpec | null {
  if (!style) return null;
  return DESIGN_STYLES[style] ?? null;
}

// ─────────────────────────────────────────────────────────────────────
// COMPOSER — assembles the final master prompt from modular blocks.
// The style DNA (CSS starter, tokens, ornaments, rules) is INJECTED
// DETERMINISTICALLY. The AI-generated project narrative is wrapped
// between the identity/DNA blocks (before) and the QA checklist (after).
// ─────────────────────────────────────────────────────────────────────

export interface ComposeInput {
  projectName: string;
  websiteType?: string;
  industry?: string;
  aiTarget: string;
  framework: string;
  spec: DesignStyleSpec;
  aiNarrative: string; // Gemini's project story / sections / copy voice
  isRedesign: boolean;
  currentSiteUrl?: string;
}

// Small helpers to keep the composer clean.
function h1(text: string): string {
  return `# ${text}\n`;
}
function h2(text: string): string {
  return `\n## ${text}\n`;
}
function bullet(items: string[]): string {
  return items.map((i) => `- ${i}`).join("\n");
}
function numbered(items: string[]): string {
  return items.map((i, idx) => `${idx + 1}. ${i}`).join("\n");
}
function quote(text: string): string {
  return `> ${text}`;
}

function identityBlock(spec: DesignStyleSpec, isRedesign: boolean): string {
  return [
    h2("Identity — what this website MUST be"),
    `**Style family:** ${spec.displayName}`,
    `**Tagline:** ${spec.tagline}`,
    "",
    `**One-line DNA:** ${spec.oneLineDNA}`,
    "",
    "**Someone glancing at the finished page must instantly recognize this style. If they can't, you failed.** The cues below are what makes it recognizable:",
    "",
    bullet(spec.immediateRecognitionCues),
    isRedesign
      ? "\n**Redesign mode:** Keep ALL existing content, headlines, links, forms, and functionality. Only the visual layer changes to match this style."
      : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function referenceBlock(spec: DesignStyleSpec): string {
  const realSites = spec.referenceGallery.realSites
    .map((s) => `- **${s.name}** (${s.url}) — ${s.why}`)
    .join("\n");
  return [
    h2("Reference gallery — study these before writing a line of code"),
    "**Real sites to visit and study:**",
    realSites,
    "",
    "**Search these to see the style at its best:**",
    bullet(spec.referenceGallery.searchTerms),
    "",
    "The final output must look like it belongs on Awwwards, Land-book, Godly, or Mobbin — not a generic AI-generated Tailwind template.",
  ].join("\n");
}

function colorBlock(spec: DesignStyleSpec): string {
  const tokens = spec.colorSystem.tokens
    .map((t) => `- \`${t.name}\`: \`${t.hex}\` — ${t.role}. Usage: ${t.usage}`)
    .join("\n");
  return [
    h2("Color system"),
    `**Philosophy:** ${spec.colorSystem.philosophy}`,
    "",
    "**Design tokens (use these as CSS custom properties — do not substitute):**",
    tokens,
    "",
    "**Palettes you MUST NOT use:**",
    bullet(spec.colorSystem.palettesDontUse),
  ].join("\n");
}

function typographyBlock(spec: DesignStyleSpec): string {
  return [
    h2("Typography"),
    `**Philosophy:** ${spec.typography.philosophy}`,
    "",
    `- **Display:** \`${spec.typography.display.family}\`, weight ${spec.typography.display.weight}, tracking ${spec.typography.display.tracking}${spec.typography.display.case ? `, case: ${spec.typography.display.case}` : ""}`,
    `- **Body:** \`${spec.typography.body.family}\`, weight ${spec.typography.body.weight}, size ${spec.typography.body.size}, leading ${spec.typography.body.leading}`,
    spec.typography.mono ? `- **Mono:** \`${spec.typography.mono}\`` : "",
    "",
    "**Rules:**",
    bullet(spec.typography.rules),
    "",
    "Load these fonts from Google Fonts if the framework supports it — do NOT substitute a system font.",
  ]
    .filter(Boolean)
    .join("\n");
}

function spacingLayoutBlock(spec: DesignStyleSpec): string {
  return [
    h2("Spacing & layout"),
    `**Spacing philosophy:** ${spec.spacing.philosophy}`,
    `**Section padding:** ${spec.spacing.sectionPadding}`,
    `**Density:** ${spec.spacing.density}`,
    "",
    "**Spacing rules:**",
    bullet(spec.spacing.rules),
    "",
    `**Layout philosophy:** ${spec.layout.philosophy}`,
    `**Hero pattern:** ${spec.layout.heroPattern}`,
    "",
    "**Section composition rules:**",
    bullet(spec.layout.sectionCompositionRules),
  ].join("\n");
}

function componentsBlock(spec: DesignStyleSpec): string {
  return [
    h2("Component specifications"),
    `**Button:** ${spec.components.button}`,
    "",
    `**Card:** ${spec.components.card}`,
    "",
    `**Input:** ${spec.components.input}`,
    "",
    `**Nav:** ${spec.components.nav}`,
    "",
    `**Hero:** ${spec.components.hero}`,
    "",
    `**Footer:** ${spec.components.footer}`,
    "",
    `**Iconography:** ${spec.iconography}`,
    "",
    `**Illustrations:** ${spec.illustrations}`,
    "",
    `**Image treatment:** ${spec.imageTreatment}`,
    "",
    `**Background treatment:** ${spec.backgroundTreatment}`,
  ].join("\n");
}

function animationBlock(spec: DesignStyleSpec): string {
  return [
    h2("Animation & motion system"),
    `**Philosophy:** ${spec.animation.philosophy}`,
    `**Easing:** \`${spec.animation.easing}\``,
    `**Duration:** ${spec.animation.duration}`,
    "",
    "**Signature motions (implement every one that applies):**",
    bullet(spec.animation.signatureMotions),
  ].join("\n");
}

function interactionsBlock(spec: DesignStyleSpec): string {
  return [
    h2("Interaction system"),
    `**Cursor:** ${spec.interactions.cursor}`,
    `**Hover behavior:** ${spec.interactions.hover}`,
    `**Scroll behavior:** ${spec.interactions.scroll}`,
    "",
    "**Micro-interactions:**",
    bullet(spec.interactions.micro),
  ].join("\n");
}

function starterBlock(spec: DesignStyleSpec): string {
  return [
    h2("CSS starter kit — paste this into globals.css VERBATIM"),
    "**Do not modify any token value below.** You may ADD classes; you may not change these. Every component you build extends from these tokens and classes. In Tailwind projects, expose the CSS custom properties as Tailwind theme extensions.",
    "",
    "```css",
    spec.starterCSS,
    "```",
  ].join("\n");
}

function ornamentsBlock(spec: DesignStyleSpec): string {
  return [
    h2("Mandatory ornaments — every one of these MUST appear on the page"),
    "Missing any of these = failure. These are the specific ornaments that make the site UNMISTAKABLY belong to this style family.",
    "",
    numbered(spec.mandatoryOrnaments),
  ].join("\n");
}

function strictRulesBlock(spec: DesignStyleSpec): string {
  return [
    h2("Strict design rules"),
    "**MUST DO (positive rules — every one applies):**",
    bullet(spec.mustDo),
    "",
    "**DON'T DO (negative rules — every one applies):**",
    bullet(spec.dontDo),
  ].join("\n");
}

function commonMistakesBlock(spec: DesignStyleSpec): string {
  return [
    h2("Common AI mistakes to AVOID"),
    "The AI builder before you kept making these mistakes. Actively prevent every one:",
    "",
    spec.commonAIMistakes
      .map((m, i) => `**${i + 1}. Mistake:** ${m.mistake}\n**Fix:** ${m.fix}`)
      .join("\n\n"),
  ].join("\n");
}

function qualityBlock(spec: DesignStyleSpec): string {
  return [
    h2("Design quality requirements"),
    "The finished website must satisfy every requirement below:",
    "",
    bullet(spec.designQualityRequirements),
    "",
    "**Universal quality standards (all styles):**",
    bullet([
      "The website MUST NOT resemble a generic Tailwind template",
      "Every section has its own visual identity — no two sections feel copy-pasted",
      "Spacing rhythm is consistent — the same section padding + tile gap throughout",
      "Every interactive element has HOVER + FOCUS + ACTIVE states matching the style DNA",
      "Every animation reinforces hierarchy — never distracts",
      "Copy is specific to this project — zero 'Lorem ipsum', zero 'Your headline here'",
      "Fully responsive at mobile / tablet / desktop breakpoints",
      "Accessibility: contrast meets WCAG AA, focus rings visible, semantic HTML",
      "Performance: images optimized, no layout shift, motion respects prefers-reduced-motion",
    ]),
  ].join("\n");
}

function targetAIBlock(aiTarget: string, framework: string): string {
  if (aiTarget === "google-ai-studio") {
    return [
      h2("Output format — Google AI Studio (Gemini)"),
      "Output **ONE runnable `index.html` file** with inline `<style>` and `<script>`. Tailwind Play CDN OK. Assume no build step, no npm install. Use vanilla JS or Alpine.js — no React. Paste the CSS starter kit inside the `<style>` block at the top.",
    ].join("\n");
  }
  if (aiTarget === "lovable") {
    return [
      h2("Output format — Lovable"),
      `Framework: **${framework}**. Focus on describing look-and-feel + the explicit CSS starter kit. Let Lovable write the component code. Every custom component must inherit the design tokens from the starter.`,
    ].join("\n");
  }
  // claude-code default
  return [
    h2("Output format — Claude Code"),
    `Framework: **${framework}**. Structure the code for a real project — component files, TypeScript types, Tailwind config using the CSS custom properties as theme tokens. Paste the CSS starter into \`app/globals.css\` (Next.js) or \`src/index.css\` (React/Vite). Every component extends the starter classes.`,
  ].join("\n");
}

function redesignRulesBlock(currentUrl?: string): string {
  return [
    h2("Rules of engagement — REDESIGN MODE"),
    "1. **Keep ALL existing content.** Page structure, section text, headline copy, body copy, navigation labels, form fields, images, functionality — UNCHANGED.",
    "2. **Only VISUAL properties change.** Colors, typography, spacing, borders, shadows, backgrounds, radius, motion, hover states, layout proportions.",
    "3. Do NOT rewrite headlines. Do NOT remove sections. Do NOT restructure the information architecture.",
    "4. Apply the Design DNA below to EVERY surface — buttons, cards, inputs, nav, hero, footer.",
    currentUrl ? `\n**Current site:** ${currentUrl}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

function preservationQABlock(): string {
  return [
    h2("Preservation checklist (redesign) — every check MUST pass"),
    bullet([
      "Is every original headline text still identical?",
      "Does every original link still work and go to the same destination?",
      "Are all forms still functional with the same fields and same submit endpoint?",
      "Are all images preserved (only their visual container/frame restyled — never removed)?",
      "Is the section order and information architecture unchanged?",
      "Did you skip content additions? (No new sections, no new sales copy)",
    ]),
  ].join("\n");
}

function finalQABlock(spec: DesignStyleSpec, isRedesign: boolean): string {
  return [
    h2("Final QA self-review — fail any = redo"),
    "**Style checks:**",
    bullet([
      `Does every card, button, input, nav use the ${spec.displayName} CSS classes from the starter kit?`,
      "Are ALL mandatory ornaments present on the page? Go through the list one by one.",
      "Does the body background match the starter's tokens exactly?",
      "Does the typography use the exact font stack, weights, sizes, and tracking from the starter?",
      "Does every interactive element have the correct hover + focus + active state?",
      "Does the motion match the animation philosophy (spring / snappy / floaty / calm — pick the right one)?",
      "Would someone browsing Awwwards recognize this as top-tier " +
        spec.displayName +
        "? If not, add more style ornaments.",
    ]),
    "",
    "**Universal checks:**",
    bullet([
      "Fully responsive at 375px / 768px / 1440px",
      "No 'Lorem', no 'Your headline here', no placeholder text",
      "Contrast meets WCAG AA",
      "Focus rings visible for keyboard navigation",
      "Motion respects prefers-reduced-motion",
    ]),
    isRedesign ? "" : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export function composePrompt(input: ComposeInput): string {
  const { projectName, aiTarget, framework, spec, aiNarrative, isRedesign, currentSiteUrl } = input;
  const label = spec.displayName;
  const title = isRedesign
    ? `${projectName || "Website"} — ${label} Redesign`
    : `${projectName || "Website"} — ${label} Website`;

  const blocks: string[] = [
    h1(title),
    quote(`Style: **${label}** — ${spec.tagline}`),
    "",
    targetAIBlock(aiTarget, framework),
    isRedesign ? redesignRulesBlock(currentSiteUrl) : "",
    identityBlock(spec, isRedesign),
    referenceBlock(spec),
    colorBlock(spec),
    typographyBlock(spec),
    spacingLayoutBlock(spec),
    componentsBlock(spec),
    animationBlock(spec),
    interactionsBlock(spec),
    starterBlock(spec),
    ornamentsBlock(spec),
    strictRulesBlock(spec),
    commonMistakesBlock(spec),
    qualityBlock(spec),
    "\n---\n",
    "## Project-specific narrative\n",
    "The following section is tailored to THIS specific project — its industry, audience, and voice. Follow it exactly, in addition to (never overriding) the design system above.\n",
    aiNarrative,
    "\n---\n",
    isRedesign ? preservationQABlock() : "",
    finalQABlock(spec, isRedesign),
  ];

  return blocks.filter(Boolean).join("\n");
}

// Fallback composer for when NO design style family is chosen —
// keeps just the AI narrative + a minimal target-AI note and QA.
export function composeNoStylePrompt(input: {
  projectName: string;
  aiTarget: string;
  framework: string;
  presetName: string;
  aiNarrative: string;
  isRedesign: boolean;
  currentSiteUrl?: string;
}): string {
  const { projectName, aiTarget, framework, presetName, aiNarrative, isRedesign, currentSiteUrl } =
    input;
  const title = isRedesign
    ? `${projectName || "Website"} — ${presetName} Redesign`
    : `${projectName || "Website"} — ${presetName} Website`;

  return [
    h1(title),
    targetAIBlock(aiTarget, framework),
    isRedesign ? redesignRulesBlock(currentSiteUrl) : "",
    "",
    aiNarrative,
    "\n---\n",
    h2("QA before you finish"),
    bullet([
      "Fully responsive at 375px / 768px / 1440px",
      "Every interactive element has hover + focus + active states",
      "No placeholder text (no 'Lorem ipsum', no 'Your headline here')",
      "Copy is specific to this project's industry and audience",
      "Accessibility: WCAG AA contrast, focus rings visible, semantic HTML",
    ]),
  ]
    .filter(Boolean)
    .join("\n");
}
