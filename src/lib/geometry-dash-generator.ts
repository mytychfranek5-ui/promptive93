// Geometry Dash Level Blueprint Generator
// Deterministic, client-side — no LLM call. Produces a professional, buildable
// level-design blueprint for the Geometry Dash level editor: sync map, gameplay
// mode plan, color-channel palette, deco direction, and a section-by-section
// build order. Designed to be honest about scope: this is a builder's blueprint,
// not a literal .gmd export — no engine can currently generate an actual
// Extreme-Demon-grade level (tens of thousands of hand-placed, playtested
// objects) from a text prompt. The blueprint is built to get a real creator as
// close to that bar as a document can.

// "strip" = return an uploaded level as a bare layout (default colours, no deco)
// "nerf"  = make an uploaded level easier by thinning its hazards
export type GDMode = "strip" | "nerf" | "";

export interface GDFormData {
  mode: GDMode;
  intensity: string; // buff mode: how much harder/easier
  buffDirection: string; // buff mode: "Harder (buff)" | "Easier (nerf)"
  levelName: string;
  songName: string;
  songArtist: string;
  songId: string; // Newgrounds / Music Library id — embedded so the track saves with the level
  bpm: string;
  description: string;
  inspirationLevel: string;
  inspirationWhy: string;
  difficulty: string;
  gameplayStyles: string[];
  theme: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  decoStyle: string;
  length: string;
  specialRequests: string;
}

export const INITIAL_GD_FORM: GDFormData = {
  mode: "",
  intensity: "",
  buffDirection: "",
  levelName: "",
  songName: "",
  songArtist: "",
  songId: "",
  bpm: "",
  description: "",
  inspirationLevel: "",
  inspirationWhy: "",
  difficulty: "",
  gameplayStyles: [],
  theme: "",
  primaryColor: "",
  secondaryColor: "",
  accentColor: "",
  decoStyle: "",
  length: "",
  specialRequests: "",
};

// ── Curated inspiration list ────────────────────────────────────────────────
// Public reputation / genre descriptors only — no reproduced level data.
export const INSPIRATION_LEVELS: { name: string; creator: string; tag: string; note: string }[] = [
  {
    name: "Bloodbath",
    creator: "Riot",
    tag: "Legacy Extreme Demon",
    note: "relentless fast cube spam, iconic drop timing",
  },
  {
    name: "Tartarus",
    creator: "Riot & Neptune",
    tag: "Extreme Demon",
    note: "brutal memory-heavy dual-mode sections",
  },
  {
    name: "Cataclysm",
    creator: "Zobros & Zomgpigz",
    tag: "Extreme Demon",
    note: "varied gameplay modes, precision timing gauntlets",
  },
  {
    name: "Sakupen Circles",
    creator: "Sakupen",
    tag: "Extreme Demon",
    note: "wave & circle-gameplay showcase",
  },
  {
    name: "Deadlocked",
    creator: "Team Cataclysm",
    tag: "Extreme Demon",
    note: "extremely dense straight-fly & cube patterns",
  },
  {
    name: "Silent Clubstep",
    creator: "Cyclic",
    tag: "Extreme Demon",
    note: "dark minimal aesthetic, wave-heavy midsection",
  },
  {
    name: "Zodiac",
    creator: "Riot & AeonAir",
    tag: "Extreme Demon",
    note: "technical spam and micro-timing precision",
  },
  {
    name: "The Golden",
    creator: "Comparability",
    tag: "Extreme Demon",
    note: "marathon-length structural pacing",
  },
  {
    name: "Acheron",
    creator: "Team Cataclysm",
    tag: "Extreme Demon",
    note: "large collaborative deco density",
  },
  {
    name: "Avernus",
    creator: "Riot",
    tag: "Extreme Demon",
    note: "atmospheric deco paired with brutal gameplay",
  },
  {
    name: "Sonic Wave",
    creator: "Cyclic",
    tag: "Extreme Demon",
    note: "rhythm-driven wave mastery, near-frame-perfect sync",
  },
  {
    name: "Kenos",
    creator: "Bavk",
    tag: "Extreme Demon",
    note: "flow-state artistic pacing, seamless mode transitions",
  },
  {
    name: "Slaughterhouse",
    creator: "Riot & Cyclic",
    tag: "Extreme Demon",
    note: "unforgiving timing chains back-to-back",
  },
  {
    name: "Silent Circles",
    creator: "Podeincraft",
    tag: "Extreme Demon",
    note: "circle-gameplay density and dark palette",
  },
  {
    name: "Society",
    creator: "Cursed & team",
    tag: "Extreme Demon",
    note: "hyper-dense modern deco, layered visual effects",
  },
  {
    name: "Skeletal Shenanigans",
    creator: "iCearo & team",
    tag: "Extreme Demon",
    note: "surreal thematic deco with relentless technical gameplay",
  },
];

const DIFFICULTY_SPEC: Record<
  string,
  { face: string; objRange: string; spacing: string; recommend: string }
> = {
  "Easy Demon": {
    face: "Easy Demon — forgiving reaction windows, clear tells before every hazard",
    objRange: "2,500 – 6,000 objects/min",
    spacing: "generous — 1.4×–1.8× standard gap width",
    recommend: "good entry point for a first serious solo build",
  },
  "Medium Demon": {
    face: "Medium Demon — consistent tight timing, occasional short memory blocks",
    objRange: "4,000 – 9,000 objects/min",
    spacing: "moderate — 1.1×–1.4× standard gap width",
    recommend: "solid mid-project scope for a builder with editor experience",
  },
  "Hard Demon": {
    face: "Hard Demon — dense patterns, frequent mode switches, real memory sections",
    objRange: "6,000 – 14,000 objects/min",
    spacing: "tight — 0.9×–1.1× standard gap width",
    recommend: "expect multi-week build + heavy playtesting before verification",
  },
  "Insane Demon": {
    face: "Insane Demon — near-constant precision chains, minimal room for error",
    objRange: "10,000 – 20,000 objects/min",
    spacing: "very tight — 0.75×–0.95× standard gap width",
    recommend: "realistically a team or months-long solo project",
  },
  "Extreme Demon": {
    face: "Extreme Demon — top-of-the-ladder technical and/or memory difficulty",
    objRange:
      "15,000 – 35,000+ objects/min (Society/Skeletal-Shenanigans-tier full levels run well past this per full length)",
    spacing: "frame-tight — sub-0.85× gap width, multiple simultaneous hazard layers",
    recommend:
      "this is genuinely months-to-a-year+ of work, often by a team — treat this blueprint as the design doc you hand to that team, not a one-sitting build",
  },
};

const GAMEPLAY_GUIDE: Record<string, string[]> = {
  "Cube-heavy": [
    "Primary mode throughout — spike/block reaction chains at 1 hit per 1–2 beats",
    "Vary hitbox silhouette every 4–8 objects so the eye can't pattern-match blindly",
    "Use small block micro-steps (1 unit tall) between spike clusters to reset rhythm",
  ],
  "Ship gauntlet": [
    "Corridor width should breathe: tight → wide → tight to teach the pattern before punishing it",
    "Pair ceiling/floor spikes with mid-air block clusters for true 3-lane threat",
    "Never leave more than ~1.5s of dead air with no directional pressure",
  ],
  "Wave sections": [
    "45°/90° diagonal corridors synced to the strongest snare/hat in the bar",
    "Alternate thin (2-block) and wide (4-block) corridors to control pacing tension",
    "Use this mode for your single most memorable visual moment — waves read best on camera",
  ],
  "Timing-based memory": [
    "3–5 second blind segments max before a visual tell (color flash / camera cue) resets trust",
    "Telegraph every memory block once in slow/preview form earlier in the level if possible",
    "Pair memory sections with a simplified backdrop — deco noise kills readability here",
  ],
  "Dual/triple mode": [
    "Split-screen dual: mirror difficulty between lanes, never let one side be the 'easy' lane",
    "Desync inputs occasionally (one lane jumps, other holds) to create real mental load",
    "Triple mode only for a single climactic peak — it's exhausting to play for more than ~10s",
  ],
  "Spam sections": [
    "Sub-8px click spam only in short (2–4s) climax bursts, never as a whole section",
    "Follow every spam burst with a full-beat breather — spam without release reads as unfair",
    "Sync spam density directly to a rising synth/riser in the track for it to feel earned, not arbitrary",
  ],
  "Technical/precision": [
    "Slope + straight-fly combos requiring exact micro-adjustments — telegraph slope angle changes with color",
    "Precision jumps between moving hazards synced to a move-trigger loop, not fixed timing",
    "Keep FPS-bypass-safe spacing (test at 240fps) — precision sections are where FPS bypass abuse ruins legitimacy",
  ],
  "Flow/rhythm": [
    "Every hit-object lands exactly on a detected beat/subdivision — treat the sync map as law",
    "Camera zoom/rotate triggers should breathe with the phrase structure (build → release)",
    "This is the mode that separates a good level from a Sonic Wave / Kenos-tier one — prioritize feel over raw difficulty here",
  ],
};

const THEME_PALETTE: Record<string, { p: string; s: string; a: string; bg: string; note: string }> =
  {
    "Cyberpunk city": {
      p: "#00F0FF",
      s: "#FF2AD4",
      a: "#FFE600",
      bg: "#05060F",
      note: "neon skyline silhouettes, scanline glitch triggers on drops",
    },
    "Hell / demonic": {
      p: "#FF1E1E",
      s: "#7A0000",
      a: "#FF8A00",
      bg: "#0A0000",
      note: "ember particle streams, pulsing lava-glow color triggers",
    },
    "Space / void": {
      p: "#7B5CFF",
      s: "#00D9FF",
      a: "#FFFFFF",
      bg: "#02020A",
      note: "parallax starfields (3 depth layers), slow rotate triggers on BG",
    },
    "Nature / organic": {
      p: "#3DFF7A",
      s: "#0FA35C",
      a: "#FFD23D",
      bg: "#031A0E",
      note: "vine/leaf deco silhouettes, soft pulse synced to pads not drums",
    },
    "Abstract geometric": {
      p: "#FFFFFF",
      s: "#FF4FD8",
      a: "#4FA8FF",
      bg: "#000000",
      note: "hard-edge shapes only, no gradients — let the pulse triggers do the work",
    },
    "Industrial / mechanical": {
      p: "#FFB800",
      s: "#3A3A3A",
      a: "#FF3B3B",
      bg: "#0C0C0C",
      note: "gear/piston silhouettes, camera shake trigger on 'impact' beats",
    },
    "Retro synthwave": {
      p: "#FF2AD4",
      s: "#00F0FF",
      a: "#FFE600",
      bg: "#1A0033",
      note: "grid-floor perspective deco, chromatic-aberration-style dual color layering",
    },
    "Ice / crystal": {
      p: "#B5F1FF",
      s: "#4FD8FF",
      a: "#FFFFFF",
      bg: "#020814",
      note: "sharp crystalline shard clusters, cold pulse (slow fade, not snap)",
    },
  };

function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function seededPick<T>(arr: T[], seed: number, salt: number): T {
  return arr[(seed + salt) % arr.length];
}

const LENGTH_SECONDS: Record<string, number> = {
  "Short (30–45s)": 38,
  "Full (1–2 min)": 90,
  "Long (2–3 min)": 150,
  "Marathon (3min+)": 210,
};

export function generateGDBlueprint(d: GDFormData): string {
  const name = d.levelName || "Untitled Level";
  const bpm = Number(d.bpm) || 140;
  const diff = DIFFICULTY_SPEC[d.difficulty] || DIFFICULTY_SPEC["Hard Demon"];
  const palette = THEME_PALETTE[d.theme] || THEME_PALETTE["Abstract geometric"];
  const seed = hashSeed(name + d.songName + d.difficulty);
  const totalSeconds = LENGTH_SECONDS[d.length] || 90;
  const beatSec = 60 / bpm;
  const totalBeats = Math.round(totalSeconds / beatSec);
  const insp = INSPIRATION_LEVELS.find((l) => l.name === d.inspirationLevel);
  const p = d.primaryColor || palette.p;
  const s = d.secondaryColor || palette.s;
  const a = d.accentColor || palette.a;

  const sections: string[] = [];
  const push = (...lines: string[]) => sections.push(...lines);

  // ── Header ──────────────────────────────────────────────────────────────
  push(
    `# 🔺 GEOMETRY DASH LEVEL BLUEPRINT — ${name.toUpperCase()}`,
    ``,
    `You are acting as a **veteran Geometry Dash level designer** who has built and verified rated Demon-tier levels. Use this blueprint to construct **${name}** in the Geometry Dash level editor. This document is a **design specification**, not an auto-generated level file — GD levels are hand-placed object-by-object in the editor; no tool (including AI) can currently place tens of thousands of playtested objects for you. Treat this the way a professional builder treats a design doc from a director: precise enough to build from, honest about the work still required.`,
    ``,
    `**Reality check on scope, stated up front:** ${diff.recommend}. Levels at the tier of **Society** or **Skeletal Shenanigans** represent hundreds of hours of hand-building plus extensive playtesting by experienced (often team) creators. This blueprint is built to get you as close to that bar as a specification can — the craft and iteration are yours to put in.`,
    ``,
  );

  // ── Overview table ──────────────────────────────────────────────────────
  push(
    `## 📋 LEVEL OVERVIEW`,
    ``,
    `| Field | Value |`,
    `|---|---|`,
    `| **Level Name** | ${name} |`,
    `| **Song** | ${d.songName || "TBD"}${d.songArtist ? ` — ${d.songArtist}` : ""} |`,
    `| **BPM** | ${bpm} |`,
    `| **Target Difficulty** | ${diff.face} |`,
    `| **Length** | ${d.length || "Full (1–2 min)"} (~${totalSeconds}s, ~${totalBeats} beats) |`,
    `| **Object Budget** | ${diff.objRange} |`,
    `| **Recommended Spacing** | ${diff.spacing} |`,
    `| **Theme** | ${d.theme || "Abstract geometric"} |`,
    `| **Deco Density** | ${d.decoStyle || "Dense / maximal"} |`,
    ``,
  );

  if (d.description) push(`**Concept:**`, d.description, ``);

  if (insp) {
    push(
      `## 🎯 INSPIRATION ANCHOR — ${insp.name} by ${insp.creator}`,
      ``,
      `**Class:** ${insp.tag} — known for: ${insp.note}.`,
      ``,
      d.inspirationWhy
        ? `**What to borrow from it:** ${d.inspirationWhy}`
        : `**What to borrow from it:** its signature trait — ${insp.note} — should show up as a deliberate structural choice in at least one section below, not just a vibe reference.`,
      ``,
      `Do not copy its object data (you don't have it, and it's someone else's craft) — study *why* it plays the way it does and apply that design principle with your own patterns, song, and palette.`,
      ``,
    );
  }

  // ── Gameplay style breakdown ─────────────────────────────────────────────
  const styles = d.gameplayStyles.length > 0 ? d.gameplayStyles : ["Cube-heavy", "Flow/rhythm"];
  push(`## ⚙️ GAMEPLAY MODE PLAN`, ``);
  styles.forEach((st) => {
    push(`### ${st}`, ``);
    const guide = GAMEPLAY_GUIDE[st];
    if (guide) guide.forEach((g) => push(`- ${g}`));
    else
      push(
        `- Build this mode following current top-tier Demon conventions for readability + difficulty balance`,
      );
    push(``);
  });

  // ── Sync map ──────────────────────────────────────────────────────────────
  push(
    `## 🎵 SYNC MAP`,
    ``,
    `BPM **${bpm}** → 1 beat = **${beatSec.toFixed(3)}s**. Build every major hit, drop, and camera cue on a beat or clean subdivision (½, ¼) — this single habit is what separates rhythm-tier levels (Sonic Wave, Kenos) from levels that merely *have* a song playing.`,
    ``,
    `| Phrase | Time | Beats | Design Intent |`,
    `|---|---|---|---|`,
  );
  const phraseCount = 7;
  const phraseNames = [
    "Intro",
    "Build-up",
    "Drop 1",
    "Groove / Development",
    "Break",
    "Drop 2 / Climax",
    "Outro",
  ];
  const phraseIntent = [
    "Establish silhouette + palette. Low object density. Teach the base rhythm at reduced difficulty.",
    "Ramp density every 4 bars. Introduce the secondary gameplay mode. First camera-zoom cue.",
    `Hardest single moment so far. This is where the ${styles[0]} identity should hit hardest.`,
    "Widest variety — cycle through remaining gameplay modes. Memory/technical sections live here.",
    "Deliberate breather — strip deco and difficulty back ~40%. Sets up the climax by contrast.",
    "Peak difficulty + peak visual density. Dual/triple mode or spam burst if selected. Signature moment.",
    "Resolve — mirror the intro's palette/silhouette, ease difficulty down, clean ending pose.",
  ];
  for (let i = 0; i < phraseCount; i++) {
    const t = Math.round((totalSeconds / phraseCount) * i);
    const beatAt = Math.round(t / beatSec);
    push(`| ${phraseNames[i]} | ${t}s | beat ${beatAt} | ${phraseIntent[i]} |`);
  }
  push(``);

  // ── Color channel palette ────────────────────────────────────────────────
  push(
    `## 🎨 COLOR CHANNEL SETUP`,
    ``,
    `Set these in the editor's Color Channel menu before placing any objects — build every color trigger off these channels so a single palette swap can restyle the whole level later.`,
    ``,
    `| Channel | Role | Hex | Notes |`,
    `|---|---|---|---|`,
    `| 1 (BG) | Background | ${palette.bg} | Blending **off** so deco layers read clearly against it |`,
    `| 2 (Ground) | Ground/floor | ${s} | Blending **on** for glow stacking with player trail |`,
    `| 3 (Line) | Player line/trail | ${p} | Match player primary color exactly |`,
    `| 1000 (Player 1) | Player primary | ${p} | |`,
    `| 1001 (Player 2) | Player secondary | ${s} | |`,
    `| 1002 (Accent/Deco) | Accent trims, hazard glow | ${a} | Use sparingly — accent should read as "danger/highlight" only |`,
    ``,
    `**Theme direction:** ${palette.note}`,
    ``,
    `Pulse triggers: fire a soft (not full-white) pulse on channel 1002 on every downbeat during Drop 1 and Drop 2/Climax only — pulsing on every beat for the whole level trains the eye to ignore it.`,
    ``,
  );

  // ── Deco direction ───────────────────────────────────────────────────────
  push(`## 🖌️ DECORATION DIRECTION — ${d.decoStyle || "Dense / maximal"}`, ``);
  const decoGuide: Record<string, string[]> = {
    Minimalist: [
      "Silhouette-first: solid shapes, almost no gradient objects, generous negative space",
      "1–2 deco layers max (BG + one mid layer) — let gameplay objects be the visual focus",
      "Reserve any glow/particle usage for the climax phrase only, for contrast",
    ],
    "Dense / maximal": [
      "4–5 parallel Z-layers: far BG → mid BG → deco-behind-player → gameplay → deco-in-front (low opacity, non-blocking)",
      "Cluster small deco shapes in groups of 3–7 rather than scattering singly — reads as intentional, not noisy",
      "Use group-based color triggers so entire clusters shift together on section changes",
    ],
    "Glow-heavy": [
      "Stack blending-on objects on the same coordinates for additive glow bloom around key hazards",
      "Keep glow restricted to gameplay-relevant edges — glow on pure decoration muddies hazard readability fast",
      "Pair every glow cluster with a matching pulse trigger for a 'breathing' feel rather than static brightness",
    ],
    "Particle-heavy": [
      "Use particle systems sparingly on the exact beat of drops — continuous particles read as background noise",
      "Direction/speed of particles should always imply the level's forward motion, never fight it visually",
      "Test particle count against low-end device performance — this is the #1 cause of unplayable framerate in deco-heavy levels",
    ],
  };
  (decoGuide[d.decoStyle] || decoGuide["Dense / maximal"]).forEach((g) => push(`- ${g}`));
  push(``);

  // ── Camera & triggers ────────────────────────────────────────────────────
  push(
    `## 🎥 CAMERA & TRIGGER CHECKLIST`,
    ``,
    `- [ ] **Static Camera** trigger at the start of every memory/technical section — free camera movement during a memorization test undermines fairness`,
    `| Trigger | Where | Purpose |`,
    `|---|---|---|`,
    `| Move (camera) | Section transitions | Smooth pan between phrases, 0.4–0.8s ease |`,
    `| Rotate (camera) | Wave/ship showcase moment | Subtle 3–5° tilt synced to a sustained note, not a hit |`,
    `| Zoom | Build-up → Drop | Slow zoom-in over the last 2 bars of build-up, snap back on the drop hit |`,
    `| Pulse | Every downbeat, Drop sections only | Channel 1002 accent, soft not full-white |`,
    `| Shake | Climax impacts only | Small magnitude — overuse reads as visual noise, not impact |`,
    `| Color (BG/Ground) | Every phrase boundary | 0.5–1s fade, never an instant cut except on the Drop hit itself |`,
    ``,
  );

  // ── Object budget breakdown per phrase ───────────────────────────────────
  push(
    `## 📊 OBJECT BUDGET BY PHRASE`,
    ``,
    `Rough split of your total object budget (${diff.objRange}) across the level — adjust based on actual playtesting, this is a starting allocation, not a rule:`,
    ``,
    `| Phrase | % of Budget | Focus |`,
    `|---|---|---|`,
    `| Intro | 8% | Establish, not challenge |`,
    `| Build-up | 12% | Rising density |`,
    `| Drop 1 | 18% | First real difficulty spike |`,
    `| Groove / Development | 22% | Widest variety, longest phrase |`,
    `| Break | 6% | Deliberate low point |`,
    `| Drop 2 / Climax | 26% | Hardest + densest — this is the section players will remember |`,
    `| Outro | 8% | Resolve, don't introduce new hazards |`,
    ``,
  );

  // ── Build order ───────────────────────────────────────────────────────────
  push(
    `## 📌 BUILD ORDER`,
    ``,
    `1. **Blockout** — place gameplay hit-objects only (no deco), full length, using default colors. Playtest this raw skeleton first — a level that isn't fun as a blockout won't be fixed by deco.`,
    `2. **Sync pass** — nudge every hit-object onto the beat grid from the Sync Map above. Use the editor's BPM guide lines.`,
    `3. **Difficulty pass** — playtest phrase by phrase; adjust spacing until it matches "${diff.spacing}" consistently, not just in your best runs.`,
    `4. **Color channel setup** — apply the palette above before any deco placement.`,
    `5. **Camera & trigger pass** — add everything from the checklist above.`,
    `6. **Deco pass** — build outward from gameplay objects per the "${d.decoStyle || "Dense / maximal"}" direction. Deco never precedes a finished, fun blockout.`,
    `7. **Full playtest chain** — practice mode → normal mode → a second person's blind run. A level you've memorized always feels easier than it is.`,
    `8. **Performance pass** — check FPS on a low-end device profile in the densest phrase; strip glow/particles first if it drops.`,
    `9. **Polish** — end-screen, level icon/thumbnail, description text, difficulty vote once you're confident in the rating.`,
    ``,
  );

  if (d.specialRequests) {
    push(
      `## 📝 SPECIAL REQUESTS FROM THE CREATOR`,
      ``,
      d.specialRequests,
      ``,
      `Weave these into the phrases above rather than bolting them on as an isolated section — the best levels feel like one coherent idea, not a checklist.`,
      ``,
    );
  }

  // ── Seeded "signature move" suggestion for flavor/uniqueness ────────────
  const signatureMoves = [
    "a full-screen color invert on the Drop 2 hit, held for exactly one bar",
    "a silent single-beat pause (no gameplay, no sound) right before the climax — the held breath before impact",
    "a gameplay-mode change disguised as a deco transition — player doesn't notice the mode changed until the first hazard",
    "a callback: recreate the intro's exact opening pattern, inverted, as the very last obstacle",
    "a hidden secret-way coin placed inside a deco cluster that only reveals itself during a specific camera angle",
  ];
  push(
    `## ✨ SIGNATURE MOMENT`,
    ``,
    `Every level people remember has one moment that's *theirs*. Suggested for this build: ${seededPick(signatureMoves, seed, 3)}.`,
    ``,
    `---`,
    ``,
    `*Forged with Promptive — promptive.pl/geometry-dash · Roblox blueprints: promptive.pl/roblox*`,
    `*${name} · ${diff.face} · ${bpm} BPM · ~${totalSeconds}s*`,
  );

  return sections.join("\n");
}
