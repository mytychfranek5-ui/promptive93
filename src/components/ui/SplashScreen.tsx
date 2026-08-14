"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import beeLogo from "@/assets/images/bee_logo_1786551799702.jpg";
import { useAuthStore } from "@/lib/store/authStore";

type Phase = "presents" | "logo";

// Soft periwinkle → cornflower blue blob backdrop, matching the reference.
const SPLASH_BG =
  "radial-gradient(70% 80% at 72% 42%, #4d7fd6 0%, rgba(77,127,214,0.55) 30%, rgba(77,127,214,0.15) 60%, transparent 78%)," +
  "linear-gradient(115deg, #dbe4f5 0%, #c9d5ee 55%, #b6c7e6 100%)";

export function SplashScreen() {
  const { currentUser, initialized } = useAuthStore();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<Phase>("presents");
  const [exiting, setExiting] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted || !initialized || currentUser) return;
    if (sessionStorage.getItem("pf-splash")) return;
    setVisible(true);
    const t = setTimeout(() => setPhase("logo"), 2900);
    return () => clearTimeout(t);
  }, [mounted, initialized, currentUser]);

  const handleStart = () => {
    setExiting(true);
    sessionStorage.setItem("pf-splash", "1");
    setTimeout(() => setVisible(false), 700);
  };

  if (!mounted || !visible) return null;

  return (
    <motion.div
      className="splash-scope fixed inset-0 z-[200] overflow-hidden flex items-center justify-center"
      style={{ background: SPLASH_BG }}
      animate={exiting ? { opacity: 0, scale: 1.06 } : { opacity: 1, scale: 1 }}
      transition={
        exiting
          ? { duration: 0.65, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
          : { duration: 0 }
      }
    >
      {/* Slow-drifting bloom highlights over the gradient for depth */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute top-[10%] right-[8%] w-[50vw] h-[50vw] max-w-[560px] max-h-[560px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255,255,255,0.35) 0%, transparent 60%)",
            mixBlendMode: "soft-light",
          }}
          animate={{ scale: [1, 1.14, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-[15%] left-[10%] w-[55vw] h-[55vw] max-w-[600px] max-h-[600px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(167,139,250,0.25) 0%, transparent 60%)",
            mixBlendMode: "screen",
          }}
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />
        <motion.div
          className="absolute top-[40%] left-[-10%] w-[45vw] h-[45vw] max-w-[500px] max-h-[500px] rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(255,255,255,0.30) 0%, transparent 65%)",
            mixBlendMode: "soft-light",
          }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.55, 0.85, 0.55] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 5 }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-8">
        <AnimatePresence mode="wait">
          {/* Phase 1 — fm webs */}
          {phase === "presents" && (
            <motion.div
              key="presents"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, scale: 0.96 }}
              transition={{
                duration: 0.75,
                ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
              }}
              className="relative flex flex-col items-center gap-5"
            >
              {/* Halo glow */}
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
                style={{
                  width: "min(600px, 90vw)",
                  height: "min(220px, 40vw)",
                  background: "radial-gradient(ellipse, rgba(124,58,237,0.20) 0%, transparent 70%)",
                  filter: "blur(40px)",
                }}
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* fm webs */}
              <h1
                className="relative font-black leading-none tracking-[-0.04em] select-none"
                style={{
                  fontSize: "clamp(72px, 18vw, 148px)",
                  background:
                    "linear-gradient(115deg, #6d28d9 0%, #7c3aed 35%, #a78bfa 65%, #4f7bff 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                fm webs
              </h1>

              {/* presents */}
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="flex items-center gap-4"
              >
                <div className="h-px w-10 bg-gradient-to-r from-transparent via-violet-600/40 to-violet-600/20" />
                <span className="text-[13px] sm:text-[15px] tracking-[0.38em] text-slate-700/55 uppercase font-light select-none">
                  presents
                </span>
                <div className="h-px w-10 bg-gradient-to-l from-transparent via-violet-600/40 to-violet-600/20" />
              </motion.div>
            </motion.div>
          )}

          {/* Phase 2 — Logo + start */}
          {phase === "logo" && (
            <motion.div
              key="logo"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col items-center gap-10"
            >
              {/* Dragon + Icon badge row */}
              <div className="relative flex items-center gap-4">
                {/* Static dragon — flies in from the left with a subtle
                    lightning-trail sweep, then settles beside the zap badge
                    and idle-wags its tail. Persistent, not follow-cursor. */}
                <motion.a
                  href="https://fm-webs.pl"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="fm-webs.pl"
                  title="fm-webs.pl"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ x: -220, opacity: 0, scale: 0.7, rotate: -18 }}
                  animate={{ x: 0, opacity: 1, scale: 1, rotate: 0 }}
                  transition={{
                    delay: 0,
                    duration: 0.75,
                    ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                  }}
                  className="cursor-pointer"
                  style={{
                    width: 110,
                    height: 110,
                    display: "block",
                    transformOrigin: `${110 * 0.14}px ${110 * 0.76}px`,
                    filter: "drop-shadow(0 12px 22px rgba(79,79,140,0.35))",
                  }}
                >
                  {/* Inner wrapper owns the looping wag so it never fights the
                      entry transform (that clash caused the 1s freeze + jump). */}
                  <div
                    style={{
                      width: 110,
                      height: 110,
                      transformOrigin: `${110 * 0.14}px ${110 * 0.76}px`,
                      animation: "dragonIdleWag 4.2s ease-in-out infinite",
                    }}
                  >
                    <img
                      src="/dragon-cursor.png?v=5"
                      alt=""
                      width={110}
                      height={110}
                      style={{ display: "block" }}
                    />
                  </div>
                </motion.a>

                <motion.div
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    delay: 0.28,
                    duration: 0.7,
                    ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                  }}
                  className="relative"
                >
                  <img
                    src={beeLogo}
                    alt="Promptive logo"
                    className="relative w-[68px] h-[68px] object-contain rounded-2xl shadow-md"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>

              {/* Title */}
              <motion.div
                initial={{ y: 28, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{
                  delay: 0.22,
                  duration: 0.85,
                  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                }}
                className="space-y-3"
              >
                <h1
                  className="font-black tracking-[-0.05em] leading-none select-none"
                  style={{
                    fontSize: "clamp(56px, 13vw, 100px)",
                    background:
                      "linear-gradient(135deg, #6d28d9 0%, #8b5cf6 35%, #a78bfa 65%, #4f7bff 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    textShadow: "0 6px 20px rgba(124,58,237,0.15)",
                  }}
                >
                  promptive
                </h1>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.72, duration: 0.5 }}
                  className="flex items-center justify-center gap-3"
                >
                  <div className="h-px w-16 bg-gradient-to-r from-transparent to-violet-500/40" />
                  <span className="text-[11px] tracking-[0.24em] text-slate-700/55 uppercase font-light select-none">
                    AI Prompt Studio
                  </span>
                  <div className="h-px w-16 bg-gradient-to-l from-transparent to-violet-500/40" />
                </motion.div>
              </motion.div>

              {/* Start button */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.85,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                }}
              >
                <motion.button
                  onClick={handleStart}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative cursor-pointer"
                >
                  {/* Outer glow ring — clay-style violet */}
                  <motion.div
                    className="absolute -inset-[3px] rounded-full blur-md"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(139,92,246,0.6), rgba(79,123,255,0.45))",
                    }}
                    animate={{ opacity: [0.35, 0.8, 0.35] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  />
                  {/* Button — clay-morphic violet with inset highlight */}
                  <div
                    className="relative flex items-center gap-3.5 rounded-full overflow-hidden"
                    style={{
                      padding: "18px 52px",
                      background: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
                      boxShadow:
                        "0 20px 40px -12px rgba(109,40,217,0.6), inset 0 2px 6px rgba(255,255,255,0.35), inset 0 -6px 12px rgba(76,29,149,0.4)",
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-transparent pointer-events-none" />
                    <span className="relative text-[20px] font-bold tracking-[0.12em] text-white select-none">
                      start
                    </span>
                    <ArrowRight className="relative w-5 h-5 text-white/90 group-hover:translate-x-1.5 transition-transform duration-200" />
                  </div>
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ── Dragon cursor ────────────────────────────────────────────────────────────
// The trick: pivot the sprite around its HEAD (not centre) and drive rotation
// with a very under-damped spring. Result: cursor is always exactly at the
// dragon's head, and the tail — being the far end of the pivot — swings out
// in a big arc with inertia + overshoot + wobble, exactly like a real flying
// dragon's tail whips behind its body.
function DragonCursor() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [imgOk, setImgOk] = useState(true);

  // Sprite size and where the HEAD sits inside the source image (as fraction).
  // The reference PNG's beak tip is at roughly (12%, 78%) of the canvas.
  const size = 150;
  const HEAD_FX = 0.14;
  const HEAD_FY = 0.76;
  const headPx = { x: size * HEAD_FX, y: size * HEAD_FY };

  // Raw mouse target; body position follows via a snappy spring so the head
  // itself doesn't lag noticeably.
  const targetX = useMotionValue(-100);
  const targetY = useMotionValue(-100);
  const followX = useSpring(targetX, { stiffness: 320, damping: 26, mass: 0.4 });
  const followY = useSpring(targetY, { stiffness: 320, damping: 26, mass: 0.4 });

  // Two rotation systems for the split body + tail rig:
  //   • bodyRot — medium spring, drives the body's rotation around the head
  //   • tailAbs — very under-damped spring on the SAME raw rotation. It lags
  //     way behind bodyRot, so (tailAbs − bodyRot) is the tail's independent
  //     swing relative to the body. That difference is what we apply to the
  //     tail element on top of body's rotation → real anatomical joint.
  const rot = useMotionValue(0);
  const bodyRot = useSpring(rot, { stiffness: 210, damping: 24, mass: 0.55 });
  // Horizontal mirror: -1 when moving left, +1 when right. Prevents the sprite
  // from ever appearing upside-down; instead it flips like a real bird would.
  const mirrorTarget = useMotionValue(1);
  const mirrorSmooth = useSpring(mirrorTarget, { stiffness: 180, damping: 26, mass: 0.5 });

  // Mouse-driven rotation as motion value → CSS deg string.
  const mouseCssRot = useTransform(bodyRot, (r) => `${r}deg`);

  useEffect(() => {
    let lastX = 0,
      lastY = 0,
      lastT = performance.now();
    const onMove = (e: MouseEvent) => {
      const nx = e.clientX;
      const ny = e.clientY;
      targetX.set(nx);
      targetY.set(ny);
      const now = performance.now();
      const dt = now - lastT;
      if (dt > 8) {
        const dx = nx - lastX;
        const dy = ny - lastY;
        const speed = Math.hypot(dx, dy);
        if (speed > 2) {
          // Full-angle rotation with auto-mirror: point the sprite's beak
          // in the direction of movement, but pick the (mirror + rotation)
          // combo whose absolute rotation is smallest, so the dragon is
          // never rotated past ±90° (never belly-up, never nose-down when
          // going up).
          //
          // The sprite's natural beak direction is ~127° (down-left) in
          // screen coords. When mirrored via scaleX(-1), the beak instead
          // points at 180 - 127 = 53° (down-right).
          const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
          const NATURAL_BEAK = 127;
          const MIRRORED_BEAK = 180 - NATURAL_BEAK;

          const norm = (a: number) => {
            while (a > 180) a -= 360;
            while (a < -180) a += 360;
            return a;
          };
          const rotNoMirror = norm(angleDeg - NATURAL_BEAK);
          const rotMirrored = norm(angleDeg - MIRRORED_BEAK);

          if (Math.abs(rotNoMirror) <= Math.abs(rotMirrored)) {
            mirrorTarget.set(1);
            rot.set(rotNoMirror);
          } else {
            mirrorTarget.set(-1);
            // Wrapper scaleX(-1) flips CSS rotation visually, so we apply
            // the negation to keep the head aimed where we want.
            rot.set(-rotMirrored);
          }
        }
        lastX = nx;
        lastY = ny;
        lastT = now;
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [targetX, targetY, rot, mirrorTarget]);

  return (
    <motion.div
      ref={wrapperRef}
      className="pointer-events-none fixed z-[300] top-0 left-0"
      style={{
        x: followX,
        y: followY,
        width: size,
        height: size,
        scaleX: mirrorSmooth,
      }}
    >
      {/* Outer: mouse-driven rotation, pivot at head */}
      <motion.div
        style={{
          position: "absolute",
          left: -headPx.x,
          top: -headPx.y,
          width: size,
          height: size,
          transformOrigin: `${headPx.x}px ${headPx.y}px`,
          rotate: mouseCssRot,
          filter: "drop-shadow(0 10px 22px rgba(0,0,0,0.45))",
        }}
      >
        {imgOk ? (
          <div
            style={{
              width: size,
              height: size,
              transformOrigin: `${headPx.x}px ${headPx.y}px`,
              animation: "dragonIdleWag 4.2s ease-in-out infinite",
            }}
          >
            <img
              src="/dragon-cursor.png?v=5"
              alt=""
              width={size}
              height={size}
              onError={() => setImgOk(false)}
              style={{ display: "block" }}
            />
          </div>
        ) : (
          <div style={{ width: size, height: size }}>
            <DragonSvg />
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

// Inline SVG dragon — yellow/gold body with dark outline, head on the LEFT
// (matches the rotation math above: +180° so the head leads the movement).
function DragonSvg() {
  return (
    <svg
      width={90}
      height={70}
      viewBox="0 0 180 130"
      style={{ display: "block" }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="dragBody"
          x1="10"
          y1="20"
          x2="170"
          y2="110"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#fff59a" />
          <stop offset="0.35" stopColor="#ffdb2a" />
          <stop offset="0.75" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#c2410c" />
        </linearGradient>
        <linearGradient id="dragHi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Sweeping tail loop — curls to the right, off the head */}
      <path
        d="M 40 70
           Q 20 30, 55 22
           L 110 18
           Q 170 30, 175 70
           Q 172 100, 140 108
           Q 100 116, 65 106
           Q 40 96, 55 82
           Q 100 68, 150 75"
        fill="none"
        stroke="#0a0a0a"
        strokeWidth="6"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M 40 70
           Q 20 30, 55 22
           L 110 18
           Q 170 30, 175 70
           Q 172 100, 140 108
           Q 100 116, 65 106
           Q 40 96, 55 82
           Q 100 68, 150 75"
        fill="url(#dragBody)"
        stroke="none"
      />

      {/* Body highlight — a soft white sheen along the top */}
      <path
        d="M 55 26 Q 100 20, 155 32 Q 130 40, 90 38 Q 60 35, 55 26 Z"
        fill="url(#dragHi)"
        opacity="0.85"
      />

      {/* Beak — sharp point on the LEFT so the head leads movement */}
      <path
        d="M 40 70 L 4 58 L 12 78 Z"
        fill="url(#dragBody)"
        stroke="#0a0a0a"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      {/* Beak inner highlight */}
      <path d="M 18 66 L 8 62 L 14 72 Z" fill="#ffffff" opacity="0.35" />

      {/* Eye */}
      <circle cx="46" cy="60" r="4" fill="#0a0a0a" />
      <circle cx="44.5" cy="58.5" r="1.4" fill="#ffffff" />

      {/* Little tail flick on the right */}
      <path
        d="M 150 75 Q 165 78, 172 90"
        fill="none"
        stroke="#0a0a0a"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}
