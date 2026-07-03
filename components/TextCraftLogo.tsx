"use client";
import { useId } from "react";

const DARK  = "#1e5f74";
const GREEN = "#5ca834";

interface Props { size?: number; iconOnly?: boolean }

export default function TextCraftLogo({ size = 40, iconOnly = false }: Props) {
  const id = useId().replace(/:/g, "");

  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: size * 0.24 }}>
      {/* Quill / feather pen icon — matches logo top-left variant */}
      <svg width={size * 0.8} height={size} viewBox="0 0 32 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`${id}-fg`} x1="30" y1="2" x2="8" y2="42" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={DARK} />
            <stop offset="70%" stopColor={DARK} />
            <stop offset="100%" stopColor="#164a5a" />
          </linearGradient>
        </defs>

        {/* Feather body — sweeps from top-right to bottom-left */}
        <path
          d="M 27 3 C 31 5 33 12 31 19 C 29 26 23 32 14 40 L 10 38 L 12 34 C 17 28 23 22 25 15 C 19 17 15 23 13 29 L 9 27 C 11 18 17 9 27 3 Z"
          fill={`url(#${id}-fg)`}
        />

        {/* Pen nib at bottom tip */}
        <path d="M 14 40 L 9 44 L 15 42 Z" fill={DARK} />

        {/* Digital pixel dots (the tech/digital transition near the nib) */}
        <rect x="16" y="36" width="3"   height="3"   rx="0.6" fill={GREEN} />
        <rect x="12" y="38" width="2"   height="2"   rx="0.5" fill={GREEN} opacity="0.75" />
        <rect x="20" y="32" width="2.5" height="2.5" rx="0.5" fill={GREEN} opacity="0.5"  />
        <rect x="10" y="35" width="1.5" height="1.5" rx="0.3" fill={GREEN} opacity="0.4"  />

        {/* Signature underline swoosh */}
        <path d="M 2 47 Q 16 45 30 47" stroke={GREEN} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>

      {!iconOnly && (
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
          {/* "TEXT CRAFT" — all caps bold, dark teal, matching logo typography */}
          <div style={{ display: "flex", alignItems: "baseline", gap: size * 0.06 }}>
            <span style={{
              fontSize: size * 0.46,
              fontWeight: 900,
              letterSpacing: "0.05em",
              color: DARK,
              textTransform: "uppercase" as const,
            }}>TEXT</span>
            <span style={{
              fontSize: size * 0.46,
              fontWeight: 900,
              letterSpacing: "0.05em",
              color: DARK,
              textTransform: "uppercase" as const,
            }}>CRAFT</span>
          </div>
          {/* Subtitle in green — matching logo subtitle style */}
          <span style={{
            fontSize: size * 0.18,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: GREEN,
            textTransform: "uppercase" as const,
            marginTop: 2,
          }}>
            Text Tools
          </span>
        </div>
      )}
    </div>
  );
}
