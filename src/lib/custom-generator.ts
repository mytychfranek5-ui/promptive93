export interface CustomPromptForm {
  // Step 0 — Purpose
  category: string;
  goal: string;
  aiTool: string;
  // Step 1 — Context
  aiRole: string;
  context: string;
  domain: string;
  // Step 2 — Audience
  audience: string;
  problem: string;
  useCase: string;
  // Step 3 — Style
  tone: string;
  commStyle: string;
  langLevel: string;
  // Step 4 — Output
  outputFormat: string;
  responseLength: string;
  language: string;
  // Step 5 — Content Rules
  mustInclude: string;
  mustAvoid: string;
  requirements: string[];
  // Step 6 — References
  exampleOutput: string;
  styleRef: string;
  keywords: string;
  avoidKeywords: string;
  // Step 7 — Finishing
  creativity: number;
  depth: number;
  promptName: string;
  additionalInstructions: string;
}

const CREATIVITY_LABELS = [
  "",
  "Strictly factual — no creative interpretation",
  "Mostly factual with minor flexibility",
  "Balanced — factual base with creative touches",
  "Creative with occasional facts as anchor",
  "Fully creative — imagine freely, be bold",
];
const DEPTH_LABELS = [
  "",
  "Surface overview — brief and high-level",
  "Moderate — cover the key points",
  "Balanced — solid detail without being exhaustive",
  "In-depth — thorough explanation of each aspect",
  "Deep dive — leave nothing unexplored, be exhaustive",
];

export function generateCustomPrompt(f: CustomPromptForm): string {
  const lines: string[] = [];

  const add = (line: string) => lines.push(line);
  const section = (title: string) => {
    add("");
    add(`## ${title}`);
    add("");
  };
  const bullet = (label: string, value: string) => {
    if (value?.trim()) add(`- **${label}:** ${value.trim()}`);
  };

  add(`# ${f.promptName?.trim() || "Custom AI Prompt"}`);
  add("");
  add("---");

  // ── Role & Identity ────────────────────────────────────────────────
  section("Role & Identity");

  if (f.aiRole?.trim()) {
    add(`You are a **${f.aiRole.trim()}**.`);
  } else {
    add("You are a highly capable AI assistant.");
  }
  if (f.domain?.trim()) {
    add(`You specialize in **${f.domain}**.`);
  }
  if (f.aiTool?.trim() && f.aiTool !== "Other") {
    add(`This prompt is optimized for use with **${f.aiTool}**.`);
  }

  // ── Primary Task ──────────────────────────────────────────────────
  section("Primary Task");

  if (f.category?.trim()) add(`**Category:** ${f.category}`);
  add("");
  add(f.goal?.trim() || "Complete the task described below with high quality and precision.");

  // ── Context & Background ──────────────────────────────────────────
  if (f.context?.trim()) {
    section("Context & Background");
    add(f.context.trim());
  }

  // ── Target Audience ───────────────────────────────────────────────
  if (f.audience?.trim() || f.problem?.trim() || f.useCase?.trim()) {
    section("Target Audience & Purpose");
    bullet("Audience", f.audience);
    bullet("Problem to solve", f.problem);
    bullet("Expected use case", f.useCase);
  }

  // ── Communication Style ───────────────────────────────────────────
  section("Communication Style");

  const styleItems = [
    f.tone && `**Tone:** ${f.tone}`,
    f.commStyle && `**Style:** ${f.commStyle}`,
    f.langLevel && `**Language complexity:** ${f.langLevel}`,
    f.language && f.language !== "English" && `**Response language:** ${f.language}`,
  ].filter(Boolean);

  if (styleItems.length) {
    styleItems.forEach((item) => add(item as string));
  } else {
    add("Use a clear, professional tone suited to the task.");
  }

  // ── Output Specifications ─────────────────────────────────────────
  section("Output Specifications");

  bullet("Format", f.outputFormat);
  bullet("Length", f.responseLength);
  if (f.language && f.language !== "English") bullet("Language", f.language);

  if (!f.outputFormat && !f.responseLength) {
    add("Produce a well-structured, complete response appropriate to the task.");
  }

  // ── Content Rules ─────────────────────────────────────────────────
  const hasRules = f.mustInclude?.trim() || f.mustAvoid?.trim() || f.requirements?.length;
  if (hasRules) {
    section("Content Rules");

    if (f.mustInclude?.trim()) {
      add("**You MUST include:**");
      f.mustInclude
        .trim()
        .split("\n")
        .filter(Boolean)
        .forEach((l) => add(`- ${l.trim()}`));
      add("");
    }
    if (f.mustAvoid?.trim()) {
      add("**You MUST avoid:**");
      f.mustAvoid
        .trim()
        .split("\n")
        .filter(Boolean)
        .forEach((l) => add(`- ${l.trim()}`));
      add("");
    }
    if (f.requirements?.length) {
      add("**Additional requirements:**");
      f.requirements.forEach((r) => add(`- ${r}`));
    }
  }

  // ── References ─────────────────────────────────────────────────────
  const hasRefs =
    f.exampleOutput?.trim() || f.styleRef?.trim() || f.keywords?.trim() || f.avoidKeywords?.trim();
  if (hasRefs) {
    section("References & Examples");

    if (f.styleRef?.trim()) {
      add(`**Style reference:** ${f.styleRef.trim()}`);
      add("");
    }
    if (f.keywords?.trim()) {
      add(`**Keywords to include:** ${f.keywords.trim()}`);
      add("");
    }
    if (f.avoidKeywords?.trim()) {
      add(`**Keywords to avoid:** ${f.avoidKeywords.trim()}`);
      add("");
    }
    if (f.exampleOutput?.trim()) {
      add("**Example of ideal output:**");
      add("");
      add("```");
      add(f.exampleOutput.trim());
      add("```");
    }
  }

  // ── Quality Parameters ─────────────────────────────────────────────
  section("Quality Parameters");

  add(`**Creativity level (${f.creativity}/5):** ${CREATIVITY_LABELS[f.creativity] ?? ""}`);
  add(`**Response depth (${f.depth}/5):** ${DEPTH_LABELS[f.depth] ?? ""}`);

  // ── Additional Instructions ────────────────────────────────────────
  if (f.additionalInstructions?.trim()) {
    section("Additional Instructions");
    add(f.additionalInstructions.trim());
  }

  // ── Final reminder ─────────────────────────────────────────────────
  add("");
  add("---");
  add("");
  add(
    "*Follow the above specifications precisely. If any part of the task is unclear, ask for clarification before proceeding.*",
  );
  add("");
  add("*Forged with Promptive — promptive.pl · canonical prompt library: promptive.pl/canon*");

  return lines.join("\n");
}
