"use client";
import { useEffect, useRef } from "react";

export default function HeartbeatLoader({ progress }: { progress: number }) {
  const pathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const p = pathRef.current;
    if (!p) return;

    // moving heartbeat effect
    const anim = p.animate(
      [{ strokeDashoffset: 240 }, { strokeDashoffset: 0 }],
      { duration: 900, iterations: Infinity, easing: "linear" }
    );

    return () => anim.cancel();
  }, []);

  return (
    <div style={{ width: 260 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.22)" }}>
          Calibrating signals
        </span>
        <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.22)" }}>
          {Math.round(progress)}%
        </span>
      </div>

      <svg width="260" height="30" viewBox="0 0 260 30" fill="none" style={{ display: "block" }}>
        {/* baseline */}
        <path d="M0 15 H260" stroke="rgba(255,255,255,0.08)" strokeWidth="2" strokeLinecap="round" />

        {/* heartbeat wave */}
        <path
          ref={pathRef}
          d="M0 15 H36
             L48 15 L56 6 L66 24 L76 15
             H112
             L124 15 L132 9 L140 21 L150 15
             H186
             L198 15 L206 5 L216 25 L226 15
             H260"
          stroke="url(#hb)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="240"
          strokeDashoffset="240"
        />

        <defs>
          <linearGradient id="hb" x1="0" y1="0" x2="260" y2="0">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#10b981" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.22" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
