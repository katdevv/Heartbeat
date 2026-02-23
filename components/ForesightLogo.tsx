"use client";

export default function ForesightLogo({ size = 72 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" fill="none" style={{ display: "block" }}>
      <rect x="16" y="14" width="10" height="40" rx="5" fill="rgba(255,255,255,0.92)" />
      <rect x="26" y="32" width="20" height="8" rx="4" fill="rgba(255,255,255,0.92)" />
      <rect x="26" y="16" width="30" height="8" rx="4" fill="rgba(255,255,255,0.92)" />
      <circle cx="56" cy="20" r="5" fill="#6366f1" />
    </svg>
  );
}
