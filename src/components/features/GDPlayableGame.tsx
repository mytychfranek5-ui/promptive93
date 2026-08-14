"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { RotateCcw, Play, Trophy } from "lucide-react";
import { Button } from "@/components/ui/Button";

// ─── Deterministic PRNG seeded from the level name so the SAME level name
// always generates the SAME obstacle layout — ties the playable preview back
// to the blueprint instead of being pure random noise on every load.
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

type Shape = "spike" | "block" | "tall" | "ceilSpike" | "wallTop" | "wallBottom";
type Hazard = { x: number; width: number; topY: number; botY: number; shape: Shape };
type Portal = { x: number; kind: "gravity" };
type ZoneKind = "cube" | "ship" | "wave";
type Zone = {
  startX: number;
  endX: number;
  kind: ZoneKind;
  style: string;
  laneTop: number;
  laneBottom: number;
};
type Blackout = { start: number; end: number };

const DIFFICULTY_SPACING: Record<string, number> = {
  "Easy Demon": 1.7,
  "Medium Demon": 1.35,
  "Hard Demon": 1.05,
  "Insane Demon": 0.9,
  "Extreme Demon": 0.72,
};

// Styles that swap the actual movement mechanic (real GD "game modes").
const MOVEMENT_STYLES: Record<string, ZoneKind> = {
  "Ship gauntlet": "ship",
  "Wave sections": "wave",
};

// Styles that instead modulate cube-mode obstacle generation — this is the
// honest scope: turning these into true separate mechanics (real dual-lane
// input, true memory-block telegraphing) needs the full level editor, so
// here they change pacing/density/visibility in ways you can actually feel.
type CubeMods = {
  densityMult: number;
  gapTightMult: number;
  spam: boolean;
  beatSnap: boolean;
  blackout: boolean;
  ceilingHazards: boolean;
};
const DEFAULT_MODS: CubeMods = {
  densityMult: 1,
  gapTightMult: 1,
  spam: false,
  beatSnap: false,
  blackout: false,
  ceilingHazards: false,
};
const CUBE_MODIFIERS: Record<string, Partial<CubeMods>> = {
  "Cube-heavy": {},
  "Spam sections": { spam: true, densityMult: 1.25 },
  "Technical/precision": { gapTightMult: 0.82 },
  "Timing-based memory": { blackout: true },
  "Dual/triple mode": { ceilingHazards: true, densityMult: 1.15 },
  "Flow/rhythm": { beatSnap: true },
};

interface GDPlayableGameProps {
  levelName: string;
  difficulty: string;
  bpm: number;
  gameplayStyles: string[];
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  bgColor: string;
}

const GROUND_Y_RATIO = 0.78;
const PLAYER_SIZE = 34;
const GRAVITY = 2600;
const JUMP_VELOCITY = -880;
const BASE_SPEED = 460;
const WORLD_LENGTH = 5200; // virtual distance = "level complete"
const SHIP_THRUST = 1900;
const SHIP_GRAVITY = 1500;
const SHIP_MAX_V = 520;
const WAVE_SPEED = 460;

export function GDPlayableGame({
  levelName,
  difficulty,
  bpm,
  gameplayStyles,
  primaryColor,
  secondaryColor,
  accentColor,
  bgColor,
}: GDPlayableGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const inputRef = useRef({ held: false });

  const [attempts, setAttempts] = useState(0);
  const [best, setBest] = useState(0);
  const [pct, setPct] = useState(0);
  const [modeLabel, setModeLabel] = useState("CUBE");
  const [state, setState] = useState<"ready" | "playing" | "dead" | "won">("ready");

  // Mutable game state kept in a ref so the RAF loop doesn't need React re-renders per frame
  const gRef = useRef({
    y: 0,
    vy: 0,
    grounded: true,
    gravityDir: 1 as 1 | -1,
    rotation: 0,
    distance: 0,
    speed: BASE_SPEED,
    w: 800,
    h: 300,
    groundY: 0,
    hazards: [] as Hazard[],
    portals: [] as Portal[],
    zones: [] as Zone[],
    blackouts: [] as Blackout[],
    particles: [] as {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      color: string;
    }[],
    trail: [] as { x: number; y: number; a: number }[],
    shake: 0,
    dead: false,
    won: false,
    startTime: 0,
  });

  const spacing = DIFFICULTY_SPACING[difficulty] || 1.05;

  const getZoneAt = useCallback((zones: Zone[], distance: number, groundY: number): Zone => {
    for (const z of zones) if (distance >= z.startX && distance < z.endX) return z;
    return (
      zones[zones.length - 1] || {
        startX: 0,
        endX: WORLD_LENGTH,
        kind: "cube",
        style: "Cube-heavy",
        laneTop: 0,
        laneBottom: groundY,
      }
    );
  }, []);

  const buildLevel = useCallback(() => {
    const g = gRef.current;
    const groundY = g.groundY || g.h * GROUND_Y_RATIO;
    const rand = mulberry32(hashSeed(levelName + difficulty + bpm + gameplayStyles.join(",")));
    const selected = gameplayStyles.length > 0 ? gameplayStyles : ["Cube-heavy"];
    const movementStyles = selected.filter((s) => MOVEMENT_STYLES[s]);
    const cubeStyles = selected.filter((s) => !MOVEMENT_STYLES[s]);
    const mods: CubeMods = cubeStyles.reduce(
      (acc, s) => ({ ...acc, ...(CUBE_MODIFIERS[s] || {}) }),
      { ...DEFAULT_MODS },
    );

    const zones: Zone[] = [];
    const start = 450;
    const endBuffer = 260;
    const usableEnd = WORLD_LENGTH - endBuffer;

    if (movementStyles.length === 0) {
      zones.push({
        startX: start,
        endX: usableEnd,
        kind: "cube",
        style: cubeStyles[0] || "Cube-heavy",
        laneTop: 0,
        laneBottom: groundY,
      });
    } else {
      const moveZoneLen = Math.min(900, (usableEnd - start) / (movementStyles.length * 2 + 1));
      const totalMoveLen = moveZoneLen * movementStyles.length;
      const cubeLen = Math.max(
        300,
        (usableEnd - start - totalMoveLen) / (movementStyles.length + 1),
      );
      let cursor = start;
      const laneTop = g.h * 0.1;
      const laneBottom = groundY - g.h * 0.03;
      movementStyles.forEach((style) => {
        zones.push({
          startX: cursor,
          endX: cursor + cubeLen,
          kind: "cube",
          style: cubeStyles[0] || "Cube-heavy",
          laneTop: 0,
          laneBottom: groundY,
        });
        cursor += cubeLen;
        zones.push({
          startX: cursor,
          endX: cursor + moveZoneLen,
          kind: MOVEMENT_STYLES[style],
          style,
          laneTop,
          laneBottom,
        });
        cursor += moveZoneLen;
      });
      zones.push({
        startX: cursor,
        endX: usableEnd,
        kind: "cube",
        style: cubeStyles[0] || "Cube-heavy",
        laneTop: 0,
        laneBottom: groundY,
      });
    }

    const hazards: Hazard[] = [];
    const portals: Portal[] = [];
    const blackouts: Blackout[] = [];
    const beatDist = (60 / bpm) * BASE_SPEED;

    zones.forEach((zone) => {
      if (zone.kind === "cube") {
        const baseGap = 210 * spacing * mods.gapTightMult;
        let x = zone.startX;
        if (mods.blackout) blackouts.push({ start: zone.startX, end: zone.endX });
        while (x < zone.endX) {
          let px = x;
          if (mods.beatSnap) px = Math.round(x / beatDist) * beatDist;
          const roll = rand();
          const shape: Shape = roll < 0.55 ? "spike" : roll < 0.85 ? "block" : "tall";
          const size = shape === "tall" ? 54 : shape === "block" ? 36 : 30;
          hazards.push({ x: px, width: size, topY: groundY - size, botY: groundY, shape });
          if (mods.ceilingHazards && rand() < 0.35) {
            const csize = 26;
            hazards.push({
              x: px + baseGap * 0.45,
              width: csize,
              topY: 0,
              botY: csize,
              shape: "ceilSpike",
            });
          }
          if (mods.spam && rand() < 0.45) {
            const gap2 = size + 24;
            hazards.push({ x: px + gap2, width: size, topY: groundY - size, botY: groundY, shape });
            x += gap2;
          }
          if (rand() < 0.1 && x > zone.startX + 400)
            portals.push({ x: x + baseGap * 0.5, kind: "gravity" });
          x += (baseGap * (0.8 + rand() * 0.6)) / mods.densityMult;
        }
      } else if (zone.kind === "ship") {
        const laneH = zone.laneBottom - zone.laneTop;
        const gapH = Math.max(75, 135 * spacing);
        const step = 260 * spacing;
        let x = zone.startX;
        while (x < zone.endX) {
          const gapCenter = zone.laneTop + laneH * 0.5 + (rand() - 0.5) * laneH * 0.55;
          const gapTop = Math.max(zone.laneTop, gapCenter - gapH / 2);
          const gapBot = Math.min(zone.laneBottom, gapCenter + gapH / 2);
          hazards.push({ x, width: 30, topY: zone.laneTop, botY: gapTop, shape: "wallTop" });
          hazards.push({ x, width: 30, topY: gapBot, botY: zone.laneBottom, shape: "wallBottom" });
          x += step;
        }
      } else {
        // wave
        const laneH = zone.laneBottom - zone.laneTop;
        const gapH = Math.max(55, 95 * spacing);
        const step = 195 * spacing;
        let x = zone.startX;
        let i = 0;
        while (x < zone.endX) {
          const gapCenter =
            zone.laneTop + laneH * 0.5 + Math.sin(i * 0.9 + rand() * 0.4) * laneH * 0.32;
          i++;
          const gapTop = Math.max(zone.laneTop, gapCenter - gapH / 2);
          const gapBot = Math.min(zone.laneBottom, gapCenter + gapH / 2);
          hazards.push({ x, width: 20, topY: zone.laneTop, botY: gapTop, shape: "wallTop" });
          hazards.push({ x, width: 20, topY: gapBot, botY: zone.laneBottom, shape: "wallBottom" });
          x += step;
        }
      }
    });

    g.zones = zones;
    g.hazards = hazards;
    g.portals = portals;
    g.blackouts = blackouts;
  }, [levelName, difficulty, bpm, gameplayStyles, spacing]);

  const reset = useCallback(() => {
    const g = gRef.current;
    const floorY = (g.groundY || g.h * GROUND_Y_RATIO) - PLAYER_SIZE;
    g.y = floorY;
    g.vy = 0;
    g.grounded = true;
    g.gravityDir = 1;
    g.rotation = 0;
    g.distance = 0;
    g.dead = false;
    g.won = false;
    g.trail = [];
    g.particles = [];
    g.shake = 0;
    g.startTime = performance.now();
    buildLevel();
    setModeLabel("CUBE");
    setPct(0);
    setState("playing");
    setAttempts((a) => a + 1);
  }, [buildLevel]);

  const cubeJump = useCallback(() => {
    const g = gRef.current;
    if (g.grounded) {
      g.vy = g.gravityDir === 1 ? JUMP_VELOCITY : -JUMP_VELOCITY;
      g.grounded = false;
    }
  }, []);

  const handlePress = useCallback(() => {
    inputRef.current.held = true;
    const g = gRef.current;
    const zone = getZoneAt(g.zones, g.distance, g.groundY);
    if (zone.kind === "cube") cubeJump();
  }, [cubeJump, getZoneAt]);
  const handleRelease = useCallback(() => {
    inputRef.current.held = false;
  }, []);

  // Keyboard input
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        if (!e.repeat && state === "playing") handlePress();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === "Space" || e.code === "ArrowUp") handleRelease();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [state, handlePress, handleRelease]);

  // Resize
  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ro = new ResizeObserver(() => {
      const w = wrap.clientWidth;
      const h = Math.round(w * 0.375);
      canvas.width = w * (window.devicePixelRatio || 1);
      canvas.height = h * (window.devicePixelRatio || 1);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      gRef.current.w = w;
      gRef.current.h = h;
      gRef.current.groundY = h * GROUND_Y_RATIO;
    });
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  // Game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      const g = gRef.current;
      const dpr = window.devicePixelRatio || 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const { w, h, groundY } = g;
      const px = w * 0.22;
      const zone = getZoneAt(g.zones, g.distance, groundY);

      // ── physics ──
      if (state === "playing" && !g.dead && !g.won) {
        g.distance += g.speed * dt;

        if (zone.kind === "cube") {
          g.vy += GRAVITY * dt * g.gravityDir;
          g.y += g.vy * dt;
          const floorY = g.gravityDir === 1 ? groundY - PLAYER_SIZE : zone.laneTop;
          const ceilY = g.gravityDir === 1 ? zone.laneTop : groundY - PLAYER_SIZE;
          if (g.gravityDir === 1 && g.y >= floorY) {
            g.y = floorY;
            g.vy = 0;
            g.grounded = true;
          } else if (g.gravityDir === -1 && g.y <= ceilY) {
            g.y = ceilY;
            g.vy = 0;
            g.grounded = true;
          } else g.grounded = false;
          if (!g.grounded) g.rotation += dt * (g.gravityDir === 1 ? 6 : -6);
          else g.rotation = 0;

          for (const p of g.portals) {
            if (Math.abs(p.x - g.distance) < 14) {
              g.gravityDir = g.gravityDir === 1 ? -1 : 1;
              g.vy = 0;
            }
          }
        } else if (zone.kind === "ship") {
          g.vy += (inputRef.current.held ? -SHIP_THRUST : SHIP_GRAVITY) * dt;
          g.vy = Math.max(-SHIP_MAX_V, Math.min(SHIP_MAX_V, g.vy));
          g.y += g.vy * dt;
          g.grounded = false;
          g.rotation = (g.vy / SHIP_MAX_V) * 0.5;
          if (g.y < zone.laneTop) {
            g.y = zone.laneTop;
            g.dead = true;
          }
          if (g.y + PLAYER_SIZE > zone.laneBottom) {
            g.y = zone.laneBottom - PLAYER_SIZE;
            g.dead = true;
          }
        } else {
          // wave
          g.vy = inputRef.current.held ? -WAVE_SPEED : WAVE_SPEED;
          g.y += g.vy * dt;
          g.grounded = false;
          g.rotation = inputRef.current.held ? -0.5 : 0.5;
          if (g.y < zone.laneTop) {
            g.y = zone.laneTop;
            g.dead = true;
          }
          if (g.y + PLAYER_SIZE > zone.laneBottom) {
            g.y = zone.laneBottom - PLAYER_SIZE;
            g.dead = true;
          }
        }

        // trail: persistent in ship/wave, only mid-air in cube
        const wantTrail = zone.kind !== "cube" || !g.grounded;
        if (wantTrail) {
          g.trail.push({ x: g.distance, y: g.y, a: 1 });
          if (g.trail.length > 18) g.trail.shift();
        } else if (g.trail.length) g.trail.shift();

        // collision
        for (const hz of g.hazards) {
          const relX = hz.x - g.distance;
          if (relX < -80 || relX > 420) continue;
          const hzScreenX = px + relX;
          const hit =
            hzScreenX < px + PLAYER_SIZE - 6 &&
            hzScreenX + hz.width > px + 6 &&
            g.y + PLAYER_SIZE - 6 > hz.topY &&
            g.y + 6 < hz.botY;
          if (hit && !g.dead) g.dead = true;
        }

        if (g.dead) {
          g.shake = 18;
          for (let i = 0; i < 26; i++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 120 + Math.random() * 280;
            g.particles.push({
              x: px,
              y: g.y + PLAYER_SIZE / 2,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              life: 1,
              color: Math.random() > 0.5 ? primaryColor : accentColor,
            });
          }
          setState("dead");
          setBest((b) => Math.max(b, g.distance / WORLD_LENGTH));
        }

        if (g.distance >= WORLD_LENGTH && !g.dead) {
          g.won = true;
          setState("won");
          setBest(1);
          for (let i = 0; i < 60; i++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 150 + Math.random() * 350;
            g.particles.push({
              x: w * 0.5,
              y: h * 0.4,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd,
              life: 1,
              color: [primaryColor, secondaryColor, accentColor][i % 3],
            });
          }
        }

        setPct(Math.min(100, Math.round((g.distance / WORLD_LENGTH) * 100)));
        const label = zone.kind.toUpperCase();
        setModeLabel((m) => (m === label ? m : label));
      }

      // particles always update
      g.particles.forEach((pt) => {
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 900 * dt;
        pt.life -= dt * 1.1;
      });
      g.particles = g.particles.filter((pt) => pt.life > 0);
      if (g.shake > 0) g.shake = Math.max(0, g.shake - dt * 60);

      // ── render ──
      const shakeX = g.shake ? (Math.random() - 0.5) * g.shake : 0;
      const shakeY = g.shake ? (Math.random() - 0.5) * g.shake : 0;
      ctx.save();
      ctx.translate(shakeX, shakeY);

      // bg
      ctx.fillStyle = bgColor;
      ctx.fillRect(-20, -20, w + 40, h + 40);

      // pulsing grid synced loosely to bpm
      const beatT = (now / 1000) * (bpm / 60);
      const pulse = 0.15 + 0.1 * Math.abs(Math.sin(beatT * Math.PI));
      ctx.strokeStyle = `${secondaryColor}${Math.round(pulse * 255)
        .toString(16)
        .padStart(2, "0")}`;
      ctx.lineWidth = 1;
      const gridSize = 40;
      const offset = -(g.distance % gridSize);
      for (let gx = offset; gx < w; gx += gridSize) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }

      if (zone.kind === "cube") {
        // ground
        ctx.fillStyle = secondaryColor;
        ctx.shadowColor = secondaryColor;
        ctx.shadowBlur = 14;
        ctx.fillRect(0, groundY, w, h - groundY);
        ctx.shadowBlur = 0;
        if (g.gravityDir === -1) {
          ctx.fillStyle = accentColor + "33";
          ctx.fillRect(0, 0, w, groundY - h * (1 - GROUND_Y_RATIO));
        }
      } else {
        // corridor bounds for ship/wave
        ctx.fillStyle = secondaryColor + "22";
        ctx.fillRect(0, 0, w, zone.laneTop);
        ctx.fillRect(0, zone.laneBottom, w, h - zone.laneBottom);
      }

      // portals
      for (const por of g.portals) {
        const relX = por.x - g.distance;
        if (relX < -40 || relX > w + 40) continue;
        ctx.fillStyle = accentColor + "55";
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(px + relX, groundY / 2, 22, groundY / 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // zone transition gates
      for (const z of g.zones) {
        const relX = z.startX - g.distance;
        if (relX < -20 || relX > w + 20) continue;
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(px + relX, 0);
        ctx.lineTo(px + relX, h);
        ctx.stroke();
      }

      // hazards
      for (const hz of g.hazards) {
        const relX = hz.x - g.distance;
        if (relX < -80 || relX > w + 20) continue;
        const sx = px + relX;
        const isWall = hz.shape === "wallTop" || hz.shape === "wallBottom";
        ctx.fillStyle = isWall ? accentColor : primaryColor;
        ctx.shadowColor = ctx.fillStyle as string;
        ctx.shadowBlur = 10;
        if (hz.shape === "spike") {
          ctx.beginPath();
          ctx.moveTo(sx, hz.botY);
          ctx.lineTo(sx + hz.width / 2, hz.topY);
          ctx.lineTo(sx + hz.width, hz.botY);
          ctx.closePath();
          ctx.fill();
        } else if (hz.shape === "ceilSpike") {
          ctx.beginPath();
          ctx.moveTo(sx, hz.topY);
          ctx.lineTo(sx + hz.width / 2, hz.botY);
          ctx.lineTo(sx + hz.width, hz.topY);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillRect(sx, hz.topY, hz.width, hz.botY - hz.topY);
        }
        ctx.shadowBlur = 0;
      }

      // player trail
      g.trail.forEach((t, i) => {
        const relX = t.x - g.distance;
        const alpha = (i / g.trail.length) * 0.35;
        ctx.fillStyle =
          primaryColor +
          Math.round(alpha * 255)
            .toString(16)
            .padStart(2, "0");
        ctx.fillRect(
          px + relX - PLAYER_SIZE * 0.35,
          t.y + PLAYER_SIZE * 0.15,
          PLAYER_SIZE * 0.7,
          PLAYER_SIZE * 0.7,
        );
      });

      // player
      if (!g.dead) {
        ctx.save();
        ctx.translate(px, g.y);
        ctx.translate(PLAYER_SIZE / 2, PLAYER_SIZE / 2);
        ctx.rotate(g.rotation);
        ctx.translate(-PLAYER_SIZE / 2, -PLAYER_SIZE / 2);
        ctx.fillStyle = primaryColor;
        ctx.shadowColor = primaryColor;
        ctx.shadowBlur = 20;
        if (zone.kind === "cube") {
          ctx.fillRect(0, 0, PLAYER_SIZE, PLAYER_SIZE);
          ctx.fillStyle = bgColor;
          ctx.shadowBlur = 0;
          ctx.fillRect(
            PLAYER_SIZE * 0.22,
            PLAYER_SIZE * 0.22,
            PLAYER_SIZE * 0.56,
            PLAYER_SIZE * 0.56,
          );
        } else {
          // diamond for ship/wave
          ctx.beginPath();
          ctx.moveTo(PLAYER_SIZE / 2, 0);
          ctx.lineTo(PLAYER_SIZE, PLAYER_SIZE / 2);
          ctx.lineTo(PLAYER_SIZE / 2, PLAYER_SIZE);
          ctx.lineTo(0, PLAYER_SIZE / 2);
          ctx.closePath();
          ctx.fill();
          ctx.shadowBlur = 0;
        }
        ctx.restore();
      }

      // particles
      g.particles.forEach((pt) => {
        ctx.globalAlpha = Math.max(0, pt.life);
        ctx.fillStyle = pt.color;
        ctx.fillRect(pt.x - 3, pt.y - 3, 6, 6);
      });
      ctx.globalAlpha = 1;

      // memory blackout — hides everything beyond a short window ahead of the player
      const inBlackout = g.blackouts.some((b) => g.distance >= b.start - 40 && g.distance < b.end);
      if (inBlackout && state === "playing") {
        const visibleAhead = 130;
        ctx.fillStyle = "rgba(0,0,0,0.88)";
        ctx.fillRect(px + visibleAhead, 0, Math.max(0, w - (px + visibleAhead)), h);
      }

      ctx.restore();

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [state, primaryColor, secondaryColor, accentColor, bgColor, bpm, getZoneAt]);

  const handleStart = () => reset();

  return (
    <div
      className="rounded-2xl border border-white/10 overflow-hidden"
      style={{ background: bgColor }}
    >
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-black/30">
        <div className="flex items-center gap-3 text-[12px] text-white/60">
          <span>
            Attempts: <strong className="text-white">{attempts}</strong>
          </span>
          <span>
            Best: <strong className="text-white">{Math.round(best * 100)}%</strong>
          </span>
          {state === "playing" && (
            <span
              className="px-1.5 py-0.5 rounded text-[10px] font-bold"
              style={{ background: `${accentColor}22`, color: accentColor }}
            >
              {modeLabel}
            </span>
          )}
        </div>
        <div className="text-[11px] text-white/35">Hold Space / Click / Tap</div>
      </div>

      <div ref={wrapRef} className="relative w-full">
        <canvas
          ref={canvasRef}
          className="block w-full cursor-pointer"
          onMouseDown={handlePress}
          onMouseUp={handleRelease}
          onMouseLeave={handleRelease}
          onTouchStart={(e) => {
            e.preventDefault();
            handlePress();
          }}
          onTouchEnd={(e) => {
            e.preventDefault();
            handleRelease();
          }}
        />

        {/* progress bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-white/10">
          <div
            className="h-full transition-[width] duration-100"
            style={{
              width: `${pct}%`,
              background: `linear-gradient(90deg, ${primaryColor}, ${accentColor})`,
            }}
          />
        </div>

        {state === "ready" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 backdrop-blur-[2px]">
            <Button
              variant="gradient"
              size="lg"
              icon={<Play className="w-4 h-4" />}
              onClick={handleStart}
            >
              Play Preview
            </Button>
            <div className="mt-2 text-[11px] text-white/40">
              Procedurally seeded from &ldquo;{levelName}&rdquo; · tap to jump, hold in Ship/Wave
            </div>
          </div>
        )}

        {state === "dead" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-[2px]">
            <div className="text-[15px] font-bold text-white mb-1">{pct}% — Try again</div>
            <Button
              variant="gradient"
              size="md"
              icon={<RotateCcw className="w-4 h-4" />}
              onClick={handleStart}
            >
              Retry
            </Button>
          </div>
        )}

        {state === "won" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-[2px]">
            <Trophy className="w-8 h-8 mb-2" style={{ color: accentColor }} />
            <div className="text-[16px] font-black text-white mb-1">PREVIEW COMPLETE — 100%</div>
            <div className="text-[11px] text-white/40 mb-3 text-center max-w-xs">
              This is the procedural preview only. Use the blueprint above to build the real level
              in the GD editor.
            </div>
            <Button
              variant="gradient"
              size="md"
              icon={<RotateCcw className="w-4 h-4" />}
              onClick={handleStart}
            >
              Play again
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
