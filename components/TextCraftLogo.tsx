"use client";
import { useId } from "react";

interface Props {
  size?: number;
  iconOnly?: boolean;
}

export default function TextCraftLogo({ size = 40, iconOnly = false }: Props) {
  const id = useId().replace(/:/g, "");
  const iconW = size;
  const iconH = size;

  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: size * 0.28 }}>
      {/* Icon: stylised "T" with a pen nib accent */}
      <svg width={iconW} height={iconH} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id={`${id}-grad`} x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6c3fc5" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>
        </defs>
        {/* Rounded square bg */}
        <rect width="40" height="40" rx="10" fill={`url(#${id}-grad)`} />
        {/* T crossbar */}
        <rect x="8" y="10" width="24" height="4" rx="2" fill="white" />
        {/* T stem */}
        <rect x="16" y="14" width="8" height="16" rx="2" fill="white" />
        {/* Pen nib accent — small triangle at bottom */}
        <polygon points="18,30 22,30 20,34" fill="rgba(255,255,255,0.65)" />
      </svg>

      {!iconOnly && (
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
          <span style={{
            fontSize: size * 0.48,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: "#6c3fc5",
          }}>
            Text<span style={{ color: "#9333ea" }}>Craft</span>
          </span>
          <span style={{
            fontSize: size * 0.22,
            fontWeight: 600,
            letterSpacing: "0.08em",
            color: "#94a3b8",
            textTransform: "uppercase" as const,
            marginTop: 1,
          }}>
            Text Tools
          </span>
        </div>
      )}
    </div>
  );
}
