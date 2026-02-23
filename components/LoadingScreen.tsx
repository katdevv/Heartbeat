"use client";

import { useEffect, useState } from "react";
import HeartbeatLoader from "./HeartbeatLoader";

export default function LoadingScreen({
  visible,
  progress,
}: {
  visible: boolean;
  progress: number;
}) {
  const [mounted, setMounted] = useState(false);

  // Lock scroll to avoid layout shifting / “stuck at top” feeling
  useEffect(() => {
    if (!visible) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [visible]);

  // Keep it mounted long enough for fade-out
  useEffect(() => {
    if (visible) setMounted(true);
    if (!visible) {
      const t = setTimeout(() => setMounted(false), 520);
      return () => clearTimeout(t);
    }
  }, [visible]);

  if (!mounted) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 9999,
        background: "#080c12",
        display: "grid",
        placeItems: "center",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.5s ease",
        pointerEvents: visible ? "all" : "none",
      }}
    >
      {/* Grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Ambient glow */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 520,
          height: 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.14) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Card */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
          background: "rgba(255,255,255,0.03)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 24,
          padding: "56px 72px",
          minWidth: 460,
          maxWidth: "min(92vw, 520px)",
          boxShadow: "0 20px 70px rgba(0,0,0,0.55)",
        }}
      >
        {/* Wordmark ONLY (no F icon) */}
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontSize: 36,
              fontWeight: 700,
              color: "rgba(255,255,255,0.96)",
              letterSpacing: "-0.02em",
            }}
          >
            Foresight
          </div>

          <div
            style={{
              marginTop: 8,
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              color: "rgba(255,255,255,0.28)",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
            }}
          >
            Real-Time Market Intelligence
          </div>
        </div>

        <div
          style={{
            fontFamily: "'DM Sans', system-ui, sans-serif",
            fontSize: 13,
            color: "rgba(255,255,255,0.55)",
            textAlign: "center",
            maxWidth: 360,
            lineHeight: 1.6,
          }}
        >
          Aggregating global financial signals, currency flows, macro indicators,
          and sentiment data.
        </div>

        {/* Heartbeat */}
        <HeartbeatLoader progress={progress} />
      </div>
    </div>
  );
}
