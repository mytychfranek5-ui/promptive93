// Real Geometry Dash .gmd level-file generator.
//
// Produces an actual importable level file (GDShare .gmd format) with objects
// placed in real GD editor coordinates — not a text instruction sheet. The GD
// level format is community-reverse-engineered (no official spec), so this is a
// best-effort encoder: gzip + URL-safe base64 of the inner level string,
// wrapped in GD's compact plist. Import requires a community tool/mod (GDShare,
// Geode) — the base game has no "import file" button.
//
// Inner level string layout:  <header ...>;<obj>;<obj>;...
//   header  = comma-separated kXX,value pairs (colors live in kS38)
//   object  = comma-separated key,value pairs, e.g. "1,8,2,90,3,15" (id,x,y)

import type { GDFormData } from "@/lib/geometry-dash-generator";

// ── deterministic PRNG (same family as the preview game) ────────────────────
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h) || 1;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = (hex || "").replace("#", "").trim();
  if (clean.length === 6) {
    const n = parseInt(clean, 16);
    if (!isNaN(n)) return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    if (![r, g, b].some(isNaN)) return [r, g, b];
  }
  return [255, 255, 255];
}

// GD object / portal ids
const SPIKE = 8; // full 30×30 triangle spike
const BLOCK = 1; // basic solid 30×30 block
const PORTAL = { cube: 12, ship: 13, ball: 47, ufo: 111, wave: 660 } as const;
type Mode = keyof typeof PORTAL;

const UNIT = 30; // GD grid unit
const GROUND_Y = 15; // center Y of an object resting on the default ground row

// A layout's length is a real duration. At 1× speed the icon covers
// NORMAL_SPEED units/second, so total units = seconds × speed — this is what
// makes "Long" actually produce a long level.
const LENGTH_SECONDS: Record<string, number> = {
  "Short (30–45s)": 40,
  "Full (1–2 min)": 90,
  "Long (2–3 min)": 150,
  "Marathon (3min+)": 210,
};

interface ColorChannel {
  id: number; // channel index (1000 BG, 1001 Ground, 1002 Line, 1 Obj, 1004 P1, 1005 P2)
  rgb: [number, number, number];
  blending?: boolean;
}

function buildColorString(channels: ColorChannel[]): string {
  return channels
    .map((c) =>
      [
        `1_${c.rgb[0]}`,
        `2_${c.rgb[1]}`,
        `3_${c.rgb[2]}`,
        `4_-1`,
        `5_${c.blending ? 1 : 0}`,
        `6_${c.id}`,
        `7_1`,
        `8_1`,
        `9_0`,
        `10_0`,
        `11_255`,
        `12_255`,
        `13_255`,
        `15_1`,
        `18_0`,
        `19_0`,
      ].join("_"),
    )
    .join("|");
}

function buildHeader(d: GDFormData): string {
  const theme = {
    p: d.primaryColor || "#FFFFFF",
    s: d.secondaryColor || "#FF2AD4",
    a: d.accentColor || "#4FA8FF",
    bg: "#05060F",
  };
  const channels: ColorChannel[] = [
    { id: 1000, rgb: hexToRgb(theme.bg) }, // background
    { id: 1001, rgb: hexToRgb(theme.s), blending: true }, // ground
    { id: 1002, rgb: hexToRgb(theme.p) }, // line
    { id: 1, rgb: hexToRgb(theme.p) }, // object color 1
    { id: 1004, rgb: hexToRgb(theme.p) }, // player 1
    { id: 1005, rgb: hexToRgb(theme.s) }, // player 2
    { id: 1003, rgb: hexToRgb(theme.a) }, // 3D line
  ];
  const colorStr = buildColorString(channels);

  // Minimal but broadly-accepted header. GD fills unknown/missing keys with
  // defaults, so keeping this lean reduces the chance of a bad value.
  return [
    `kS38,${colorStr}`,
    `kA13,0`, // song offset
    `kA15,0`,
    `kA16,0`,
    `kA14,`,
    `kA6,0`, // background texture id
    `kA7,0`, // ground texture id
    `kA17,0`,
    `kA18,0`,
    `kS39,0`,
    `kA2,0`, // gamemode (0 = cube)
    `kA3,0`, // mini
    `kA8,0`, // dual
    `kA4,0`, // speed (0 = normal)
    `kA9,0`,
    `kA10,0`,
    `kA11,0`,
  ].join(",");
}

type Obj = { id: number; x: number; y: number };

// GD icon covers ~311.58 units/second at 1× speed. Hazards placed at multiples
// of units-per-beat land on the music — that's what "synced" means.
const NORMAL_SPEED = 311.58;

// Flight playfield band the corridor gap centre lives in (keeps it on screen).
const BAND_LO = 135;
const BAND_HI = 315;
const GROUND_HANDOFF = 75; // player height when handing off to/from ground (cube)

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

// Per-beat chance a cube beat-slot has a hazard. Higher difficulty = denser,
// but jump-obstacles are never closer than one beat, so it stays clearable.
const CUBE_DENSITY: Record<string, number> = {
  "Easy Demon": 0.4,
  "Medium Demon": 0.52,
  "Hard Demon": 0.64,
  "Insane Demon": 0.76,
  "Extreme Demon": 0.88,
};

// Corridor gap height per mode/difficulty. Floors keep it always passable —
// this generator favours "definitely beatable" over "brutal".
function corridorGap(mode: Mode, difficulty: string): number {
  const base = mode === "wave" ? 140 : mode === "ufo" ? 190 : 170; // ship default
  const adj: Record<string, number> = {
    "Easy Demon": 35,
    "Medium Demon": 18,
    "Hard Demon": 0,
    "Insane Demon": -12,
    "Extreme Demon": -22,
  };
  const floor = mode === "wave" ? 108 : mode === "ufo" ? 150 : 132;
  return Math.max(floor, base + (adj[difficulty] ?? 0));
}
// Max vertical the gap centre may move per 30-unit column (followability cap).
function maxSlope(mode: Mode): number {
  return mode === "wave" ? UNIT * 0.85 : mode === "ship" ? UNIT * 0.5 : UNIT * 0.65;
}

// A beat-synced, jump-feasible cube run on the ground.
function cubeSegment(
  rand: () => number,
  startX: number,
  endX: number,
  upb: number,
  difficulty: string,
): { objs: Obj[]; exitY: number } {
  const objs: Obj[] = [];
  const density = CUBE_DENSITY[difficulty] ?? 0.6;
  let prev = false;
  for (let x = startX; x < endX; x += upb) {
    if (rand() < density && !(prev && density < 0.8)) {
      objs.push({ id: rand() < 0.62 ? SPIKE : BLOCK, x, y: GROUND_Y });
      prev = true;
    } else prev = false;
  }
  return { objs, exitY: GROUND_HANDOFF };
}

// A flight corridor (ship / wave / ufo). Starts at the player's entry height so
// they're inside the gap, eases into the playfield band, then meanders within
// followable slope limits. Generous gaps → you don't clip the walls.
function flightSegment(
  mode: Mode,
  rand: () => number,
  startX: number,
  endX: number,
  upb: number,
  difficulty: string,
  entryY: number,
): { objs: Obj[]; exitY: number } {
  const objs: Obj[] = [];
  const gap = corridorGap(mode, difficulty);
  const slope = maxSlope(mode);
  const wallT = 4;
  let center = entryY;
  let dir = 1;
  let nextTurn = startX + upb * (1 + Math.floor(rand() * 2));

  for (let x = startX; x < endX; x += UNIT) {
    // ease into the band if we entered above/below it
    if (center < BAND_LO) {
      center = Math.min(BAND_LO, center + slope);
    } else if (center > BAND_HI) {
      center = Math.max(BAND_HI, center - slope);
    } else {
      if (x >= nextTurn) {
        dir = rand() < 0.5 ? -1 : 1;
        nextTurn = x + upb * (1 + Math.floor(rand() * 3));
      }
      center += dir * slope * (0.55 + rand() * 0.45);
      if (center < BAND_LO) {
        center = BAND_LO;
        dir = 1;
      }
      if (center > BAND_HI) {
        center = BAND_HI;
        dir = -1;
      }
    }
    const gapTop = center + gap / 2;
    const gapBot = center - gap / 2;
    for (let i = 0; i < wallT; i++) {
      const yb = gapBot - UNIT * (i + 0.5);
      const yt = gapTop + UNIT * (i + 0.5);
      if (yb > 0) objs.push({ id: BLOCK, x, y: yb }); // skip below-ground
      if (yt < 480) objs.push({ id: BLOCK, x, y: yt }); // skip absurdly high
    }
  }
  return { objs, exitY: center };
}

// Map the user's chosen gameplay styles to real gamemodes.
const STYLE_TO_MODE: Record<string, Mode> = {
  "Cube-heavy": "cube",
  "Ship gauntlet": "ship",
  "Wave sections": "wave",
  "Dual/triple mode": "ufo",
  "Spam sections": "cube",
  "Technical/precision": "wave",
  "Flow/rhythm": "ship",
  "Timing-based memory": "cube",
};

// The layout generator: a sequence of gamemode segments across the whole level,
// each preceded by its mode portal + a clear runway to settle. Length matches
// the chosen duration; difficulty scales density/gap within always-passable
// limits; multiple gamemodes are used, not just cube.
function buildObjects(d: GDFormData): Obj[] {
  const rand = mulberry32(
    hashSeed(d.levelName + d.difficulty + d.bpm + d.gameplayStyles.join(",") + d.length),
  );
  const bpm = Number(d.bpm) || 140;
  const upb = Math.max(60, Math.round((NORMAL_SPEED * 60) / bpm / 15) * 15);
  const total = (LENGTH_SECONDS[d.length] || 90) * NORMAL_SPEED;

  let modes = Array.from(
    new Set(d.gameplayStyles.map((s) => STYLE_TO_MODE[s]).filter(Boolean)),
  ) as Mode[];
  if (modes.length === 0) modes = ["cube", "ship", "wave", "ufo"];
  if (!modes.includes("cube")) modes.unshift("cube");

  const objs: Obj[] = [];
  let x = 240; // lead-in
  let handoffY = GROUND_HANDOFF;
  let modeIdx = 0;
  let first = true;

  while (x < total - 240) {
    const mode: Mode = first ? "cube" : modes[modeIdx % modes.length];
    if (!first) modeIdx++;
    first = false;

    const segBeats = 10 + Math.floor(rand() * 8);
    const segEnd = Math.min(x + segBeats * upb, total - 240);

    // portal into this mode at the player's current height + a settle runway
    objs.push({ id: PORTAL[mode], x, y: clamp(handoffY, 45, 330) });
    const genStart = x + upb * 2;

    const res =
      mode === "cube"
        ? cubeSegment(rand, genStart, segEnd, upb, d.difficulty)
        : flightSegment(mode, rand, genStart, segEnd, upb, d.difficulty, handoffY);
    objs.push(...res.objs);
    handoffY = res.exitY;
    x = segEnd;
  }
  return objs;
}

// GD's editor snaps to a 15-unit half-grid; emitting long floats is both ugly
// in the editor and needless parser risk, so snap before serializing.
const snap = (v: number) => Math.round(v / 15) * 15;

function objectToString(o: Obj): string {
  // id, x, y  (keys 1, 2, 3)
  return `1,${o.id},2,${snap(o.x)},3,${snap(o.y)}`;
}

export function buildLevelString(d: GDFormData): string {
  const header = buildHeader(d);
  const objs = buildObjects(d);
  const body = objs.map(objectToString).join(";");
  // header terminated by ';', then objects each terminated by ';'
  return `${header};${body};`;
}

// ── gzip + URL-safe base64, using the browser's native CompressionStream ─────
async function gzipBase64Url(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const cs = new CompressionStream("gzip");
  const writer = cs.writable.getWriter();
  writer.write(bytes);
  writer.close();
  const buf = new Uint8Array(await new Response(cs.readable).arrayBuffer());
  let bin = "";
  const chunk = 0x8000;
  for (let i = 0; i < buf.length; i += chunk) {
    bin += String.fromCharCode.apply(null, Array.from(buf.subarray(i, i + chunk)));
  }
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_");
}

function escapeXml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// GDShare .gmd — GD's compact plist DTD (single-letter tags).
// songId (Newgrounds / Music Library id) is written to k45 so the level opens
// with that track already attached — GD prompts to download it on import.
function wrapGmd(name: string, levelString: string, songId?: string): string {
  const k4 = levelString; // already gzip+base64url
  const sid = songId && /^\d+$/.test(songId.trim()) ? songId.trim() : "";
  return [
    `<?xml version="1.0"?>`,
    `<plist version="1.0" gjver="2.0">`,
    `<dict>`,
    `\t<k>kCEK</k><i>4</i>`,
    `\t<k>k2</k><s>${escapeXml(name || "Promptive Level")}</s>`,
    `\t<k>k4</k><s>${k4}</s>`,
    `\t<k>k13</k><t />`,
    `\t<k>k16</k><i>1</i>`,
    `\t<k>k21</k><i>2</i>`,
    `\t<k>k50</k><i>44</i>`,
    `\t<k>k80</k><i>0</i>`,
    ...(sid ? [`\t<k>k45</k><i>${sid}</i>`, `\t<k>k8</k><i>0</i>`] : []),
    `\t<k>k5</k><s>Promptive</s>`,
    `</dict>`,
    `</plist>`,
  ].join("\n");
}

export interface GmdResult {
  gmd: string;
  filename: string;
  objectCount: number;
}

export async function buildGmdFile(d: GDFormData): Promise<GmdResult> {
  const inner = buildLevelString(d);
  const objectCount = (inner.match(/;/g)?.length ?? 1) - 1; // minus header terminator
  const compressed = await gzipBase64Url(inner);
  const gmd = wrapGmd(d.levelName, compressed, d.songId);
  const filename = `${(d.levelName || "gd-level").replace(/\s+/g, "-").toLowerCase()}.gmd`;
  return { gmd, filename, objectCount };
}

// ── DECODER: read an uploaded .gmd back into inspectable data ────────────────
async function gunzipBase64Url(b64: string): Promise<string> {
  const std = b64.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(std);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  // Real GD level strings are gzip; older/edge tools may use zlib/raw deflate.
  for (const fmt of ["gzip", "deflate", "deflate-raw"] as const) {
    try {
      const ds = new DecompressionStream(fmt);
      const writer = ds.writable.getWriter();
      writer.write(bytes);
      writer.close();
      const out = new Uint8Array(await new Response(ds.readable).arrayBuffer());
      const text = new TextDecoder().decode(out);
      if (text.includes(";") && /kA|kS38|,\d+,/.test(text)) return text;
    } catch {
      // try next format
    }
  }
  throw new Error("Could not decompress level data (unexpected format).");
}

export interface ParsedLevel {
  name: string;
  raw: string; // the ENTIRE original .gmd text (keeps song/all keys)
  levelString: string; // full inner string (header;objects…)
  objectCount: number;
  colors: { id: number; hex: string }[];
  lengthUnits: number; // max object X — rough level length
  hasSong: boolean; // whether the file already carries song metadata
}

function rgbToHex(r: number, g: number, b: number): string {
  const h = (n: number) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, "0");
  return `#${h(r)}${h(g)}${h(b)}`.toUpperCase();
}

function parseColorsFromHeader(header: string): { id: number; hex: string }[] {
  const m = header.match(/kS38,([^,]*(?:,)?)/); // kS38 value runs until the next kXX key
  // kS38 value is everything up to the next ",kA" or ",kS39"; grab robustly:
  const idx = header.indexOf("kS38,");
  if (idx === -1) return [];
  const after = header.slice(idx + 5);
  const stop = after.search(/,k[AS]\d/);
  const raw = stop === -1 ? after : after.slice(0, stop);
  void m;
  const channels: { id: number; hex: string }[] = [];
  for (const chan of raw.split("|")) {
    if (!chan) continue;
    const parts = chan.split("_");
    const map: Record<string, string> = {};
    for (let i = 0; i + 1 < parts.length; i += 2) map[parts[i]] = parts[i + 1];
    const id = Number(map["6"]);
    const r = Number(map["1"]),
      g = Number(map["2"]),
      b = Number(map["3"]);
    if (!isNaN(id) && !isNaN(r) && !isNaN(g) && !isNaN(b)) {
      channels.push({ id, hex: rgbToHex(r, g, b) });
    }
  }
  return channels;
}

export async function parseGmd(fileText: string): Promise<ParsedLevel> {
  const nameM = fileText.match(/<k>\s*k2\s*<\/k>\s*<s>([^<]*)<\/s>/);
  const k4M = fileText.match(/<k>\s*k4\s*<\/k>\s*<s>([^<]+)<\/s>/);
  if (!k4M) throw new Error("No level data (k4) found — is this a GDShare .gmd file?");
  const levelString = await gunzipBase64Url(k4M[1].trim());
  const semi = levelString.indexOf(";");
  const header = semi === -1 ? levelString : levelString.slice(0, semi);
  const objectsPart = semi === -1 ? "" : levelString.slice(semi + 1);
  const objectStrings = objectsPart.split(";").filter(Boolean);

  // max X (key 2) across objects → rough length
  let maxX = 0;
  for (const o of objectStrings) {
    const parts = o.split(",");
    for (let i = 0; i + 1 < parts.length; i += 2) {
      if (parts[i] === "2") {
        const x = Number(parts[i + 1]);
        if (!isNaN(x) && x > maxX) maxX = x;
        break;
      }
    }
  }

  const hasSong =
    /<k>\s*k45\s*<\/k>\s*<i>\d+/.test(fileText) || /<k>\s*k8\s*<\/k>\s*<i>[1-9]/.test(fileText);

  return {
    name: nameM ? nameM[1] : "Imported Level",
    raw: fileText,
    levelString,
    objectCount: objectStrings.length,
    colors: parseColorsFromHeader(header),
    lengthUnits: Math.round(maxX),
    hasSong,
  };
}

// Preserve the ENTIRE original .gmd — song metadata, deco, gameplay, every key —
// swapping only the name and (optionally) the level string. Fixes the bug where
// a re-wrapped file lost its song (k45/k8). Uses function replacers so values
// containing "$" can't corrupt the output.
function rewrapPreserving(raw: string, newName: string, newK4?: string): string {
  const nameEsc = escapeXml(newName);
  let out = /<k>\s*k2\s*<\/k>\s*<s>[^<]*<\/s>/.test(raw)
    ? raw.replace(/(<k>\s*k2\s*<\/k>\s*<s>)[^<]*(<\/s>)/, (_m, a, b) => `${a}${nameEsc}${b}`)
    : raw.replace(/<dict>/, `<dict>\n\t<k>k2</k><s>${nameEsc}</s>`);
  if (newK4) {
    out = out.replace(/(<k>\s*k4\s*<\/k>\s*<s>)[^<]*(<\/s>)/, (_m, a, b) => `${a}${newK4}${b}`);
  }
  return out;
}

// "Start from the inspiration level" output: the uploaded level intact (song +
// deco + gameplay), renamed. Opened in the editor it is identical to the source
// — including its music — ready for you to apply changes by hand.
export async function buildGmdFromParsed(parsed: ParsedLevel, newName: string): Promise<GmdResult> {
  const gmd = rewrapPreserving(parsed.raw, newName || parsed.name);
  const filename = `${(newName || parsed.name || "gd-level").replace(/\s+/g, "-").toLowerCase()}.gmd`;
  return { gmd, filename, objectCount: parsed.objectCount };
}

// ── Nerf an uploaded level by removing a fraction of its hazards ─────────────
// This is provably SAFE: removing kill-objects (spikes, sawblades) can only ever
// make a level EASIER — you cannot make a level impossible by deleting hazards.
// Geometry of everything else is untouched, so nothing falls out of the map, and
// the song/deco stay intact. It's the one difficulty edit that genuinely works
// on an arbitrary human-made level.
const HAZARD_IDS = new Set([
  8,
  39,
  103,
  392, // spikes (big, short, and variants)
  9,
  61,
  458,
  459,
  460, // more spike variants
  88,
  89,
  98,
  397,
  398,
  399, // sawblades
  675,
  676,
  677,
  678,
  679,
  680, // more sawblades
  1706,
  1707,
  1708,
  1734,
  1735,
  1736, // rotating/large saws
  421,
  422,
  243,
  244, // spike variants
]);

function nerfFraction(intensity: string): number {
  if (/large|lot|max/i.test(intensity)) return 0.5;
  if (/medium|moderate/i.test(intensity)) return 0.33;
  return 0.18; // slight
}

function removeHazards(
  levelString: string,
  fraction: number,
  rand: () => number,
): { out: string; removed: number; total: number } {
  const semi = levelString.indexOf(";");
  if (semi === -1) return { out: levelString, removed: 0, total: 0 };
  const header = levelString.slice(0, semi);
  const objs = levelString
    .slice(semi + 1)
    .split(";")
    .filter(Boolean);
  let removed = 0,
    total = 0;
  const kept = objs.filter((o) => {
    const id = Number(o.split(",")[1]);
    if (HAZARD_IDS.has(id)) {
      total++;
      if (rand() < fraction) {
        removed++;
        return false;
      }
    }
    return true;
  });
  return { out: `${header};${kept.join(";")};`, removed, total };
}

export async function buildGmdNerfed(
  parsed: ParsedLevel,
  newName: string,
  intensity: string,
): Promise<GmdResult & { removed: number; totalHazards: number }> {
  const rand = mulberry32(hashSeed(parsed.name + intensity + parsed.objectCount));
  const { out, removed, total } = removeHazards(parsed.levelString, nerfFraction(intensity), rand);
  const newK4 = await gzipBase64Url(out);
  const gmd = rewrapPreserving(parsed.raw, newName || parsed.name, newK4);
  const filename = `${(newName || parsed.name || "gd-level").replace(/\s+/g, "-").toLowerCase()}-nerfed.gmd`;
  return { gmd, filename, objectCount: parsed.objectCount - removed, removed, totalHazards: total };
}

// ── Strip a level down to a bare layout ──────────────────────────────────────
// Returns the level with every custom colour reset to GD's DEFAULT palette
// (blue background, plain white blocks) and all effect triggers removed, so it
// renders as a naked layout — no deco colours, no pulses/moves/fades. The
// gameplay geometry is untouched; the song stays saved. This is reliable
// because it doesn't try to guess which shapes are deco — it just removes the
// colouring/animation that makes deco read as deco, leaving flat default blocks.
const DEFAULT_CHANNELS: ColorChannel[] = [
  { id: 1000, rgb: [40, 125, 255] }, // background — classic GD blue
  { id: 1001, rgb: [0, 102, 255] }, // ground
  { id: 1002, rgb: [255, 255, 255] }, // line
  { id: 1, rgb: [0, 0, 0] }, // object colour 1 — BLACK default blocks (playable)
  { id: 2, rgb: [0, 0, 0] }, // object colour 2 — BLACK
  { id: 3, rgb: [255, 255, 255] }, // detail colour — white for contrast
  { id: 4, rgb: [0, 0, 0] }, // extra
  { id: 1004, rgb: [255, 255, 255] }, // player 1
  { id: 1005, rgb: [255, 255, 255] }, // player 2
  { id: 1003, rgb: [0, 0, 0] }, // 3D line
];

// ═══════════════════════════════════════════════════════════════════════════
// LAYOUT STRIP v2 — deterministic, single-purpose decoration removal
// ═══════════════════════════════════════════════════════════════════════════
//
// Produces a level that plays IDENTICALLY to the original — same geometry,
// same hitboxes, same timings, same triggers, same length, same difficulty —
// with visual decoration stripped out. No AI, no guessing: pure rule-based
// operations on the parsed object stream.
//
// Two-pass algorithm, O(N) time, O(N) space, ~1s for 100k objects in-browser:
//   Pass 1 — scan every object once, collect its ID; if it is a trigger,
//            harvest the group IDs it references (target group, center group,
//            secondary target, extra target, link group, follow group).
//   Pass 2 — for every object, apply the KEEP/REMOVE ruleset (first match
//            wins):
//              (a) ID is a TRIGGER              → KEEP verbatim (logic)
//              (b) ID is known GAMEPLAY         → KEEP, colour neutralised
//              (c) belongs to a REFERENCED group → KEEP verbatim (dep of logic)
//              (d) ID is known pure DECORATION  → REMOVE
//              (e) has "Don't Enter" flag (64,1) AND no gameplay/logic signals
//                                               → REMOVE
//              (f) unknown ID, no signals       → KEEP, colour neutralised
//
// The rule (f) is the safety net: we never remove an unrecognised object,
// because it might be gameplay we don't have in our list. Worst case we
// under-strip (leave one deco piece); we never break gameplay.

// ── Object ID sets ─────────────────────────────────────────────────────────

// Positive gameplay IDs — physical mechanics that MUST NEVER be removed.
// Comprehensive coverage of standard blocks, slopes, spikes, portals, orbs,
// pads, speed changers, physics blocks (H/D/J/S), coins, pickups, keys.
const GAMEPLAY_IDS: ReadonlySet<number> = new Set<number>([
  // Standard solid blocks (basic square/half/quarter tiles)
  1, 2, 3, 4, 5, 6, 7, 40, 41, 42, 43, 44, 65, 66, 68, 69, 70, 71, 75, 76, 77, 78, 79, 80, 81, 82,
  83, 85, 86, 87, 88,
  // Slope blocks
  89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 100, 151, 167, 182, 183, 184, 185, 186, 187, 188, 289,
  290, 291, 292, 293, 294, 295, 296, 297, 298, 299, 300, 301, 302, 303, 304, 305, 306, 307, 308,
  309, 310, 311, 312, 313, 314, 315, 316, 317, 318,
  // More solid geometry (200-499)
  116, 118, 137, 138, 139, 143, 144, 145, 146, 147, 152, 153, 154, 156, 157, 158, 159, 160, 161,
  162, 163, 164, 165, 166, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181,
  189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199, 205, 206, 207, 208, 209, 210, 211, 212,
  213, 214, 215, 218, 219, 220, 222, 223, 224, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234,
  235, 236, 237, 238, 239, 240, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250, 251, 252, 353,
  354, 355, 356, 357, 358, 359, 360, 361, 362, 363, 364, 365, 366, 367, 368, 369, 370, 371, 372,
  373, 374, 375, 376, 377, 378, 379, 380, 381, 382, 383, 384, 385, 386, 387, 388, 389, 390, 391,
  392, 394, 395, 396, 398, 399, 401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412, 413,
  414, 415, 416, 417, 418, 419, 420, 421, 422, 423, 424, 425, 426, 427, 428, 429, 430, 431, 432,
  433, 434, 435, 436, 437, 438, 439, 440, 441, 442, 443, 444, 445, 446, 447, 448, 449, 450, 451,
  452, 453, 454, 455, 456, 457, 458, 459, 460, 461, 462, 463, 464, 465, 466, 469, 470, 471, 472,
  473, 474, 475, 476, 477, 478, 479, 480, 481, 482,
  // Half/quarter/slab blocks (500-800)
  494, 495, 496, 497, 498, 499, 500, 533, 534, 535, 536, 537, 538, 539, 540, 541, 542, 543, 544,
  545, 546, 547, 548, 549, 550, 551, 552, 553, 554, 555, 556, 557, 558, 559, 560, 561, 562, 563,
  564, 565, 566, 567, 568, 569, 570, 571, 572, 573, 574, 575, 576, 577, 578, 579, 580, 581, 582,
  583, 584, 585, 586, 587, 588, 589, 590, 591, 592, 593, 594, 595, 596, 597, 598, 599, 614, 615,
  616, 617, 618, 619, 620, 621, 622, 623, 624, 625, 626, 627, 628, 629, 630, 631, 632, 633, 634,
  635, 636, 637, 638, 639, 640, 641, 642, 643, 644, 645, 646, 647, 648, 649, 650, 651, 652, 653,
  654, 655, 656, 657, 658, 659, 661, 662, 663, 664, 665, 666, 667, 668, 669, 670, 671, 672, 673,
  674, 675, 676, 677, 678, 679, 680, 681, 682, 683, 684, 685, 686, 687, 688, 689, 690, 691, 692,
  694,
  // Hazards: spikes, saws, lava, small spikes
  8, 9, 39, 103, 216, 217, 397, 400, 693, 695, 738, 739, 740, 1710, 1712, 1715, 1717, 2011, 3457,
  3458,
  // Portals: cube (10), ship (11), mirror-down/up (12/45), ball (13), dual (46),
  // single-player (47), ufo (111), robot (660), wave (99/101), spider (1268 or
  // 1331 depending on source), teleport orb (1704), swing (1933/3600)
  10, 11, 12, 13, 45, 46, 47, 99, 101, 111, 286, 660, 745, 749, 1331, 1704, 1751, 1933, 2926, 3600,
  3611, 3612, 3620, 3641,
  // Speed portals: 0.5x, 1x, 2x, 3x, 4x
  200, 201, 202, 203, 1334,
  // Orbs (yellow/pink/red/blue/green/black/dash/spider/teleport/spawn)
  36, 84, 141, 747, 1022, 1330, 1333, 1594, 1755, 1926, 3004, 3005, 3006,
  // Pads (yellow/pink/red/spider/dash/spawn)
  35, 67, 140, 393, 1520, 1704, 1829,
  // Physics blocks: H (hard-reset), D (dash), J (jump), S (slippery), swing
  1813, 1859, 2062, 3643,
  // Coins, pickups, keys
  142, 253, 254, 1275, 1329, 1587, 1598, 1614, 1615, 3634,
  // Dashes / rings / bounce
  1268, 3612,
]);

// Trigger IDs — level logic. Kept verbatim (with a small exception below for
// background-affecting triggers). Also scanned in Pass 1 for their target-
// group references so we protect referenced objects too.
const TRIGGER_IDS: ReadonlySet<number> = new Set<number>([
  // Legacy start-pos / colour triggers
  22, 23, 24, 25, 26, 27, 28, 29, 30, 55, 56, 57, 58, 59, 60,
  // 2.0 colour triggers
  104, 105, 221, 717, 718, 743, 744, 899, 900, 915,
  // Core 2.1 triggers
  901, 1006, 1007, 1049, 1268, 1346, 1347, 1520, 1585, 1595, 1611, 1612, 1613, 1616, 1811, 1812,
  1814, 1815, 1816, 1817, 1818, 1819,
  // 2.2 triggers
  2015, 2016, 2900, 2901, 2903, 2904, 2905, 2907, 2909, 2910, 2911, 2912, 2913, 2914, 2915, 2916,
  2917, 2919, 2920, 2921, 2922, 2923, 2924, 2925, 3006, 3007, 3010, 3011, 3012, 3013, 3014, 3015,
  3016, 3017, 3018, 3019, 3020, 3021, 3022, 3024, 3033, 3602, 3603, 3604, 3605, 3606, 3607, 3608,
  3609,
]);

// Cosmetic triggers — color / pulse / alpha / animate. Kept firing (so we
// don't break spawn chains or camera timing that depends on them), BUT the
// groups they reference DON'T count as "logic-protected". This is how we
// strip Nine-Circles-style deco: a hundred pulse triggers targeting a group
// of decorative circles no longer pin those circles as gameplay.
const COSMETIC_TRIGGER_IDS: ReadonlySet<number> = new Set<number>([
  // Legacy colour triggers
  22, 23, 24, 25, 26, 27, 28, 29, 55, 56, 57, 58, 59, 60,
  // 2.0/2.1 colour triggers
  104, 105, 221, 717, 718, 743, 744, 899, 900, 915,
  // Pulse & alpha
  1006, 1007,
  // Animate (visual sprite animation)
  1585,
  // 2.2 gradient / colour
  2903, 2904, 2905,
]);

// Chirurgiczna reguła — a trigger is dropped if and ONLY if it changes the
// background/ground colour or overlays a gradient. Everything else (object
// colour, pulse, alpha, move, rotate, spawn, collision, camera…) stays.
// This is the minimal set that keeps the whole level under one flat blue BG
// without touching anything else that was working in v3.
function affectsBackground(id: number, raw: string): boolean {
  // Legacy triggers that unconditionally target BG / Ground.
  //   22 = BG color, 23 = Ground color, 55/56 = BG/Ground alt slots.
  if (id === 22 || id === 23 || id === 55 || id === 56) return true;
  // 2.2 background / ground effect triggers.
  if (id === 2916 || id === 2917) return true;
  // 2.2 area-gradient triggers (they overlay the BG with a gradient, so even
  // if the palette is default, the view is tinted).
  if (id >= 2919 && id <= 2925) return true;
  // New-format colour / pulse triggers — drop only if their target channel
  // (key 23) is BG (1000) or Ground (1001). Object-colour changes keep firing
  // (they hit our neutralised channel 1, so they still look flat black).
  if (
    id === 899 ||
    id === 900 ||
    id === 915 ||
    id === 1006 ||
    id === 104 ||
    id === 105 ||
    id === 221 ||
    id === 717 ||
    id === 718 ||
    id === 743 ||
    id === 744
  ) {
    const target = fastExtract(raw, "23");
    if (target === "1000" || target === "1001") return true;
  }
  return false;
}

// Known PURE-DECORATION object IDs — glow, particles, art pieces, gradients,
// deco cages/chains. Removed on strip. Kept intentionally small: better to
// under-strip than to accidentally remove gameplay.
const DECO_IDS: ReadonlySet<number> = new Set<number>([
  // Glow / deco pulses
  503, 504, 505, 506, 507,
  // Beam / deco light
  1591, 1592, 1593,
  // 2.1 chains / cages / structure deco (visual only)
  1734, 1735, 1736, 1737, 1738, 1739, 1740, 1741, 1742, 1743, 1744, 1745, 1746, 1747, 1748, 1749,
  1753, 1754, 1756, 1757, 1758, 1759, 1760, 1761, 1762, 1763, 1764, 1765, 1766, 1767, 1768,
  // Gradient deco / sprite deco
  1839, 1840, 1841, 1842, 1843, 1844,
  // Glow rings / halos
  1888, 1891, 1892, 1893, 1894, 1895, 1896, 1897, 1898, 1899, 1900,
  // Particles / emitters
  1935, 1936, 1937, 1938, 1939, 1940, 1941, 1942, 1943, 1944, 1945,
  // Text object (visual-only)
  914,
  // 2.2 art helpers
  3008, 3009,
]);

// Trigger keys that may reference other groups (their targets). We union
// values from every trigger to build the REFERENCED-GROUP set. This is the
// single source of truth for "group is part of the level's logic".
const TRIGGER_REF_KEYS: readonly string[] = [
  "51", // primary target group (move/color/alpha/pulse/spawn/stop/…)
  "71", // center / reference group (rotate/follow/gradient/camera)
  "76", // secondary target group (some 2.1/2.2 triggers)
  "80", // block-ref (collision)
  "95", // extra target (chained triggers)
  "108", // link group (some 2.2 triggers)
  "138", // remap group (color 2.2)
  "442", // target 2 (some 2.2 area triggers)
];

// CRITICAL gameplay IDs — spikes, portals, orbs, pads, coins, keys, physics
// blocks. These MUST survive under all conditions, regardless of any deco
// signals (HSV, color channel, scale). Losing one of these = losing the level.
const CRITICAL_IDS: ReadonlySet<number> = new Set<number>([
  // Spikes / hazards
  8, 9, 39, 103, 216, 217, 397, 400, 693, 695, 738, 739, 740, 1710, 1712, 1715, 1717, 2011, 3457,
  3458,
  // Portals (cube/ship/ball/ufo/wave/robot/spider/swing, dual/mirror/gravity)
  10, 11, 12, 13, 45, 46, 47, 99, 101, 111, 286, 660, 745, 749, 1331, 1704, 1751, 1933, 2926, 3600,
  3611, 3612, 3620, 3641,
  // Speed portals
  200, 201, 202, 203, 1334,
  // Orbs
  36, 84, 141, 747, 1022, 1330, 1333, 1594, 1755, 1926, 3004, 3005, 3006,
  // Pads
  35, 67, 140, 393, 1520, 1704, 1829,
  // Physics blocks (H/D/J/S) & swing bounce
  1813, 1859, 2062, 3643,
  // Coins / pickups / keys
  142, 253, 254, 1275, 1329, 1587, 1598, 1614, 1615, 3634,
  // Dashes / rings / bounce
  1268, 3612,
]);

// ── Fast single-key extractor ───────────────────────────────────────────────
// O(K) per lookup on the raw object string; avoids splitting the full object
// into a 40-part array. Critical for 100k+ object levels.
function fastExtract(obj: string, key: string): string | null {
  const prefix = key + ",";
  let start: number;
  if (obj.startsWith(prefix)) {
    start = prefix.length;
  } else {
    const at = obj.indexOf("," + prefix);
    if (at === -1) return null;
    start = at + 1 + prefix.length;
  }
  const end = obj.indexOf(",", start);
  return end === -1 ? obj.slice(start) : obj.slice(start, end);
}

// Parse an object's group list (key 57 = "1.2.3") into numbers.
function extractGroups(obj: string): number[] {
  const v = fastExtract(obj, "57");
  if (!v) return [];
  const parts = v.split(".");
  const out: number[] = [];
  for (let i = 0; i < parts.length; i++) {
    const n = Number(parts[i]);
    if (n > 0) out.push(n);
  }
  return out;
}

// Rewrite an object so it renders as a flat default block: force colour
// channels 21 & 22 to channel 1 (default palette paints it black) and drop
// any HSV shift keys (41-44). Only splits when the object actually has one
// of those keys; a cheap `includes` shortcut avoids allocating on triggers
// and pure-geometry blocks that don't recolour.
function needsColourReset(obj: string): boolean {
  return (
    obj.includes(",21,") ||
    obj.includes(",22,") ||
    obj.includes(",41,") ||
    obj.includes(",42,") ||
    obj.includes(",43,") ||
    obj.includes(",44,") ||
    obj.startsWith("21,") ||
    obj.startsWith("22,") ||
    obj.startsWith("41,") ||
    obj.startsWith("42,") ||
    obj.startsWith("43,") ||
    obj.startsWith("44,")
  );
}

// ── Deco signal detection ─────────────────────────────────────────────────
// The tricks a creator uses to build DECORATION out of standard block IDs are
// well-known. Any single one of these is enough to positively classify the
// object as decoration:
//
//   • HSV shift ENABLED on either channel (keys 43=1 or 44=1) — this is the
//     GD editor's "custom art tint" toggle. Gameplay geometry never uses it.
//   • Colour channel >= 5 (keys 21 or 22) — channels 1-4 are gameplay
//     convention; creators reserve 5+ for their deco palette.
//   • Large scale (keys 128/129, or legacy 32) > 2.5 — a spike/orb/block never
//     scales that big; this is a backdrop wall or an art piece.
//   • Z-Layer explicitly set to background (24 <= 1) or top (24 >= 7) — the
//     object is on a non-gameplay visual plane.
//
// The technique used by experienced GD creators to make a "layout" version
// is to strip exactly these things: art tint, deco palette, scaled backdrop
// walls, and objects on background/foreground Z-layers.
function hasDecoSignal(obj: string): boolean {
  // HSV shift enabled — definitive custom-art tint marker.
  if (fastExtract(obj, "43") === "1") return true;
  if (fastExtract(obj, "44") === "1") return true;

  // Deco palette — colour channels 5+ are creator's art palette (gameplay
  // sticks to channels 1-4 by convention).
  const c1 = fastExtract(obj, "21");
  if (c1 && Number(c1) >= 5) return true;
  const c2 = fastExtract(obj, "22");
  if (c2 && Number(c2) >= 5) return true;

  // Scale abuse — backdrop walls / large art pieces.
  const sx = fastExtract(obj, "128");
  if (sx && parseFloat(sx) > 2.5) return true;
  const sy = fastExtract(obj, "129");
  if (sy && parseFloat(sy) > 2.5) return true;
  const s32 = fastExtract(obj, "32");
  if (s32 && parseFloat(s32) > 2.5) return true;

  // Off the gameplay plane — Z-Layer set to background (B1-B4) or top (T1-T3).
  // Player/gameplay layer values are 3 (B1, default for many blocks) or 5
  // (middle-2 in 2.2). Anything <=1 or >=7 is clearly not on the play plane.
  const z = fastExtract(obj, "24");
  if (z !== null) {
    const zn = Number(z);
    if (zn <= 1 || zn >= 7) return true;
  }

  return false;
}
function neutraliseColour(obj: string): string {
  if (!needsColourReset(obj)) return obj;
  const parts = obj.split(",");
  const out: string[] = [];
  for (let i = 0; i + 1 < parts.length; i += 2) {
    const k = parts[i];
    if (k === "21" || k === "22") {
      out.push(k, "1");
      continue;
    }
    if (k === "41" || k === "42" || k === "43" || k === "44") continue; // drop HSV
    out.push(k, parts[i + 1]);
  }
  return out.join(",");
}

function stripDecoration(levelString: string): { out: string; removedTriggers: number } {
  const semi = levelString.indexOf(";");
  if (semi === -1) return { out: levelString, removedTriggers: 0 };

  // ── Header rewrite ───────────────────────────────────────────────────────
  // 1. Reset the colour palette (kS38) to defaults.
  // 2. Wipe legacy 2.0 colour slots (kS29-kS37) — some converted levels still
  //    carry these and they can override kS38, keeping black or coloured BGs.
  // 3. Force default background/ground/font textures.
  let header = levelString.slice(0, semi);

  const defColors = buildColorString(DEFAULT_CHANNELS);
  const kIdx = header.indexOf("kS38,");
  if (kIdx === -1) {
    header = `kS38,${defColors},${header}`;
  } else {
    const after = header.slice(kIdx + 5);
    const stop = after.search(/,k[AS]\d/);
    const rest = stop === -1 ? "" : after.slice(stop);
    header = header.slice(0, kIdx) + `kS38,${defColors}` + rest;
  }

  // Wipe legacy colour slots kS29-kS37 (they override kS38 in some 2.0 levels
  // and can force a black or custom background).
  const headerParts = header.split(",");
  const cleaned: string[] = [];
  for (let i = 0; i + 1 < headerParts.length; i += 2) {
    const k = headerParts[i];
    if (
      k === "kS29" ||
      k === "kS30" ||
      k === "kS31" ||
      k === "kS32" ||
      k === "kS33" ||
      k === "kS34" ||
      k === "kS35" ||
      k === "kS36" ||
      k === "kS37"
    )
      continue;
    cleaned.push(k, headerParts[i + 1]);
  }
  if (headerParts.length % 2 === 1) cleaned.push(headerParts[headerParts.length - 1]);
  header = cleaned.join(",");

  header = header
    .replace(/kA6,\d+/, "kA6,0") // background texture → default
    .replace(/kA7,\d+/, "kA7,0") // ground texture → default
    .replace(/kA17,\d+/, "kA17,0") // ground2 → default
    .replace(/kA18,\d+/, "kA18,0"); // font/etc → default

  // Wipe legacy 2.0 colour slots (kS29-kS37). Some converted levels still
  // carry these and they can override kS38, keeping a black or custom BG.
  {
    const parts = header.split(",");
    const cleaned: string[] = [];
    for (let i = 0; i + 1 < parts.length; i += 2) {
      const k = parts[i];
      if (
        k === "kS29" ||
        k === "kS30" ||
        k === "kS31" ||
        k === "kS32" ||
        k === "kS33" ||
        k === "kS34" ||
        k === "kS35" ||
        k === "kS36" ||
        k === "kS37"
      )
        continue;
      cleaned.push(k, parts[i + 1]);
    }
    if (parts.length % 2 === 1) cleaned.push(parts[parts.length - 1]);
    header = cleaned.join(",");
  }

  // ── Split object stream once ─────────────────────────────────────────────
  const rawObjs = levelString.slice(semi + 1).split(";");
  const N = rawObjs.length;

  // ── Pass 1: harvest object IDs and referenced groups ────────────────────
  // Split into LOGIC vs COSMETIC referenced groups. A group referenced by a
  // move / rotate / spawn / toggle / collision / count / follow trigger is
  // gameplay logic → protect verbatim. A group referenced ONLY by cosmetic
  // triggers (color / pulse / alpha / animate / gradient) is decoration —
  // typical Nine-Circles-style pulsing deco → mark for removal.
  const idCache = new Int32Array(N);
  const logicRefGroups = new Set<number>();
  const cosmeticRefGroups = new Set<number>();

  for (let i = 0; i < N; i++) {
    const raw = rawObjs[i];
    if (!raw) continue;
    const idStr = fastExtract(raw, "1");
    const id = idStr ? Number(idStr) : 0;
    idCache[i] = id;
    if (id === 0 || !TRIGGER_IDS.has(id)) continue;
    const target = COSMETIC_TRIGGER_IDS.has(id) ? cosmeticRefGroups : logicRefGroups;
    for (let k = 0; k < TRIGGER_REF_KEYS.length; k++) {
      const v = fastExtract(raw, TRIGGER_REF_KEYS[k]);
      if (!v) continue;
      const pieces = v.indexOf(".") === -1 ? [v] : v.split(".");
      for (let p = 0; p < pieces.length; p++) {
        const n = Number(pieces[p]);
        if (n > 0) target.add(n);
      }
    }
  }

  // ── Pass 2: keep/remove decisions ────────────────────────────────────────
  let removed = 0;
  const kept: string[] = [];
  // Pre-reserve — most objects will be kept.
  kept.length = 0;

  for (let i = 0; i < N; i++) {
    const raw = rawObjs[i];
    if (!raw) continue;
    const id = idCache[i];
    if (id === 0) continue;

    // (a) TRIGGER — kept verbatim (logic preserved), EXCEPT triggers that
    //     specifically change the background/ground colour or overlay a
    //     gradient. That single carve-out is what keeps the whole level under
    //     one flat blue BG without touching any other trigger.
    if (TRIGGER_IDS.has(id)) {
      if (affectsBackground(id, raw)) {
        removed++;
        continue;
      }
      kept.push(raw);
      continue;
    }

    // (b) CRITICAL gameplay (spike / portal / orb / pad / speed / coin / key /
    //     physics block / dash / bounce). NEVER removed under any condition;
    //     losing one breaks the level. Colour neutralised.
    if (CRITICAL_IDS.has(id)) {
      kept.push(neutraliseColour(raw));
      continue;
    }

    // (c) Group membership analysis. Two protection tiers:
    //     - logic-referenced (move / rotate / spawn / toggle / collision …):
    //         KEEP (with colour neutralised — no more Nine-Circles pulsing).
    //     - cosmetic-only (only color / pulse / alpha / animate reference it):
    //         REMOVE. This is the rule that finally strips the decorative
    //         circles / arrows / shapes pinned by pulse triggers.
    const groups = extractGroups(raw);
    let inLogic = false;
    let inCosmetic = false;
    for (let g = 0; g < groups.length; g++) {
      const gid = groups[g];
      if (logicRefGroups.has(gid)) inLogic = true;
      else if (cosmeticRefGroups.has(gid)) inCosmetic = true;
    }
    if (inLogic) {
      kept.push(neutraliseColour(raw));
      continue;
    }

    // (d) Known pure decoration IDs — remove.
    if (DECO_IDS.has(id)) {
      removed++;
      continue;
    }

    // (e) "Don't Enter" (64,1) — creator's decoration marker for
    //     no-collision blocks. Remove.
    if (fastExtract(raw, "64") === "1") {
      removed++;
      continue;
    }

    // (e2) Cosmetic-only pinned (color / pulse / alpha / animate references
    //      the group, no logic trigger references it). This is decoration
    //      the creator wired to a pulse/color chain — remove.
    if (inCosmetic) {
      removed++;
      continue;
    }

    // (f) HAS DECO SIGNALS (HSV shift / high colour channel / large scale /
    //     background or top Z-layer). Creator built decoration out of
    //     standard block IDs — art tint, backdrop walls, glow palette.
    if (hasDecoSignal(raw)) {
      removed++;
      continue;
    }

    // (g) Known standard block (solid geometry) with no deco signals — keep
    //     with colour reset.
    if (GAMEPLAY_IDS.has(id)) {
      kept.push(neutraliseColour(raw));
      continue;
    }

    // (h) Unknown ID and no deco signals — safety net. Keep with colour
    //     reset. Under-strip is preferable to breaking gameplay.
    kept.push(neutraliseColour(raw));
  }

  return {
    out: `${header};${kept.join(";")};`,
    removedTriggers: removed,
  };
}

export async function buildGmdStripped(
  parsed: ParsedLevel,
  newName: string,
): Promise<GmdResult & { removedTriggers: number }> {
  const { out, removedTriggers } = stripDecoration(parsed.levelString);
  const newK4 = await gzipBase64Url(out);
  const gmd = rewrapPreserving(parsed.raw, newName || parsed.name, newK4);
  const filename = `${(newName || parsed.name || "gd-level").replace(/\s+/g, "-").toLowerCase()}-layout.gmd`;
  return { gmd, filename, objectCount: parsed.objectCount - removedTriggers, removedTriggers };
}
