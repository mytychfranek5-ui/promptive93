"use client";
import { useState } from "react";

// ── Claude Code ───────────────────────────────────────────────────────────────
// Pixel / retro style — orange monospace, like their logo
export function ClaudeCodeBrand({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center font-black tracking-tight leading-none ${className ?? ""}`}
      style={{
        fontFamily: '"Courier New", "Lucida Console", monospace',
        color: "#DA7756",
        textShadow: "0 0 12px rgba(218,119,86,0.35)",
      }}
    >
      Claude Code
    </span>
  );
}

// ── Lovable ───────────────────────────────────────────────────────────────────
// Gradient heart icon + bold text, like their logo
export function LovableBrand({
  className,
  iconSize = 13,
}: {
  className?: string;
  iconSize?: number;
}) {
  return (
    <span
      className={`inline-flex items-center gap-[3px] font-bold leading-none ${className ?? ""}`}
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0, marginBottom: "0.5px" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lv-grad" x1="2" y1="29" x2="30" y2="2" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FF2D55" />
            <stop offset="0.5" stopColor="#FF6130" />
            <stop offset="1" stopColor="#FF9500" />
          </linearGradient>
        </defs>
        <path
          d="M16 29C16 29 2 20.5 2 11.5C2 6.25 5.83 2 11 2C13.6 2 15.9 3.25 16 5.1C16.1 3.25 18.4 2 21 2C26.17 2 30 6.25 30 11.5C30 20.5 16 29 16 29Z"
          fill="url(#lv-grad)"
        />
      </svg>
      <span>Lovable</span>
    </span>
  );
}

// ── Roblox ────────────────────────────────────────────────────────────────────
// Bold uppercase wordmark — plain letters (no square-for-O substitution).
export function RobloxBrand({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center font-black uppercase leading-none ${className ?? ""}`}
      style={{
        fontFamily: '"Arial Black", "Impact", Arial, sans-serif',
        color: light ? "inherit" : "#000000",
        letterSpacing: "-0.01em",
      }}
    >
      Roblox
    </span>
  );
}

// ── Geometry Dash ───────────────────────────────────────────────────────────
// Rotated-diamond "cube" mark evoking the GD icon-kit default cube, plus bold
// condensed wordmark matching the game's UI typography feel.
export const GD_COLOR = "#00E5FF";
export const GD_COLOR_2 = "#FF2AD4";

// Geometry Dash cube icon — the classic default GD cube (icon 1) in its
// signature orange colours: rounded app tile, darker orange cube frame, bright
// orange face with two square eyes and a wide smile. Original SVG evoking the
// game; not RobTop's copyrighted asset.
// If you drop the real GD icon at `public/gd-icon.png`, it is shown exactly
// (1:1). Until that file exists, the request 404s and we fall back to the SVG
// recreation below — so no code change is needed once you add the file.
export function GDCubeMark({ size = 16, fill = false }: { size?: number; fill?: boolean }) {
  const [useImage, setUseImage] = useState(true);
  if (useImage) {
    return (
      <img
        src="/gd-icon.png?v=2"
        alt=""
        {...(fill ? {} : { width: size, height: size })}
        onError={() => setUseImage(false)}
        className={fill ? "w-full h-full" : undefined}
        style={
          fill
            ? { display: "block", objectFit: "cover", transform: "scale(1.12)" }
            : {
                display: "inline-block",
                flexShrink: 0,
                borderRadius: size * 0.2,
                objectFit: "contain",
              }
        }
      />
    );
  }
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      {...(fill
        ? { className: "w-full h-full", style: { display: "block" } }
        : { width: size, height: size, style: { display: "inline-block", flexShrink: 0 } })}
    >
      <defs>
        {/* orange cube gradient — golden top → orange → deeper orange bottom */}
        <linearGradient id="gd-tile" x1="20" y1="8" x2="46" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFD744" />
          <stop offset="0.45" stopColor="#FFA518" />
          <stop offset="1" stopColor="#F76000" />
        </linearGradient>
        <linearGradient id="gd-cyan" x1="30" y1="20" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8AF7FF" />
          <stop offset="1" stopColor="#12BEE8" />
        </linearGradient>
      </defs>

      {/* the diamond: a rounded square rotated 45°, thick black outline */}
      <g transform="rotate(45 32 32)">
        <rect
          x="11.5"
          y="11.5"
          width="41"
          height="41"
          rx="9.5"
          fill="url(#gd-tile)"
          stroke="#eef5ff"
          strokeWidth="4.5"
        />
        {/* subtle top gloss */}
        <rect x="14" y="14" width="36" height="15" rx="8" fill="#ffffff" fillOpacity="0.16" />
      </g>

      {/* face — orange square + cyan square eyes, orange diamond above, cyan slanted mouth bars below */}
      {/* left orange square eye */}
      <rect
        x="18.5"
        y="23"
        width="12"
        height="12"
        rx="2"
        fill="#D95300"
        stroke="#eef5ff"
        strokeWidth="4"
        transform="rotate(6 24.5 29)"
      />
      {/* top orange diamond eye */}
      <rect
        x="29.5"
        y="15.5"
        width="9"
        height="9"
        rx="1.6"
        fill="#D95300"
        stroke="#eef5ff"
        strokeWidth="3.6"
        transform="rotate(45 34 20)"
      />
      {/* right cyan square eye */}
      <rect
        x="35"
        y="21.5"
        width="12"
        height="12"
        rx="2"
        fill="url(#gd-cyan)"
        stroke="#eef5ff"
        strokeWidth="4"
        transform="rotate(8 41 27.5)"
      />
      {/* cyan slanted mouth bars */}
      <g fill="url(#gd-cyan)" stroke="#eef5ff" strokeWidth="3.6">
        <rect
          x="30.75"
          y="33.8"
          width="17.5"
          height="6.4"
          rx="2.8"
          transform="rotate(-33 39.5 37)"
        />
        <rect x="26" y="39.1" width="14" height="6.4" rx="2.8" transform="rotate(-33 33 42.3)" />
      </g>
    </svg>
  );
}

// GD uses a chunky rounded display face; this approximates that feel with a
// heavy weight + tight tracking. Not the official font.
export function GDBrand({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-black uppercase leading-none ${className ?? ""}`}
      style={{
        fontFamily: '"Arial Black", Impact, Arial, sans-serif',
        letterSpacing: "0.01em",
        color: light ? "inherit" : "#FF9012",
        textShadow: light ? "none" : "0 0 14px rgba(255,144,18,0.42)",
      }}
    >
      <GDCubeMark size={15} />
      Geometry Dash
    </span>
  );
}

// ── Vinted ────────────────────────────────────────────────────────────────────
// Teal wordmark matching Vinted's official brand color (#09B1BA).
export const VINTED_COLOR = "#09B1BA";
export const VINTED_COLOR_DARK = "#007782";

export function VintedBrand({
  className,
  colored = true,
}: {
  className?: string;
  colored?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center leading-none ${className ?? ""}`}
      style={{
        // Brush-script feel to echo the real Vinted wordmark.
        fontFamily: '"Segoe Script", "Bradley Hand", "Snell Roundhand", "Brush Script MT", cursive',
        fontWeight: 700,
        color: colored ? VINTED_COLOR : "inherit",
        letterSpacing: "0.01em",
      }}
    >
      Vinted
    </span>
  );
}

// Vinted app-icon mark — teal rounded SQUARE (squircle) with the white Vinted
// monogram (a checkmark-style V), matching the real app icon. Not a V-in-circle.
export function VintedMark({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      style={{ display: "inline-block", flexShrink: 0 }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="vinted-tile"
          x1="6"
          y1="4"
          x2="42"
          y2="44"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#0FB6C0" />
          <stop offset="1" stopColor={VINTED_COLOR} />
        </linearGradient>
      </defs>
      <rect x="2.5" y="2.5" width="43" height="43" rx="12" fill="url(#vinted-tile)" />
      {/* white Vinted monogram — a stylised V / checkmark */}
      <path
        d="M13 14 L22.5 34 L26 26.5 L36 12"
        stroke="#ffffff"
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
