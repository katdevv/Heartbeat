"use client";
import { useEffect, useState } from "react";

type Props = {
  asOf: Date | null;
  status: "loading" | "ready" | "error";
  onRefresh: () => void;
};

export default function Header({ asOf, status, onRefresh }: Props) {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <header style={{
      background: "rgba(8,12,18,0.92)", backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      height: 60, padding: "0 32px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      position: "sticky", top: 0, zIndex: 50,
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <svg width="22" height="22" viewBox="0 0 72 72" fill="none">
          <rect x="16" y="14" width="10" height="40" rx="5" fill="white" />
          <rect x="26" y="32" width="20" height="8" rx="4" fill="white" />
          <rect x="26" y="16" width="36" height="8" rx="4" fill="white" />
          <circle cx="60" cy="20" r="5" fill="#6366f1" />
        </svg>
        <div>
          <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 16, fontWeight: 700, color: "rgba(255,255,255,0.95)", lineHeight: 1 }}>Foresight</div>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 8, color: "rgba(255,255,255,0.28)", letterSpacing: "0.2em", textTransform: "uppercase" }}>Heartbeat</div>
        </div>
      </div>

      {/* Right */}
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 15, fontWeight: 500, color: "rgba(255,255,255,0.85)", letterSpacing: "0.04em" }}>
            {time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
          </div>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.22)", letterSpacing: "0.1em" }}>
            {time.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" }).toUpperCase()}
          </div>
        </div>

        <div style={{ width: 1, height: 28, background: "rgba(255,255,255,0.07)" }} />

        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{
            width: 6, height: 6, borderRadius: "50%",
            background: status === "error" ? "#f43f5e" : "#10b981",
            boxShadow: `0 0 8px ${status === "error" ? "#f43f5e" : "#10b981"}`,
          }} />
          <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.3)", letterSpacing: "0.12em" }}>
            {status === "loading" ? "SYNCING" : status === "error" ? "ERROR" : "LIVE"}
          </span>
        </div>

        <button onClick={onRefresh} style={{
          background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.28)",
          color: "rgba(255,255,255,0.7)", borderRadius: 8,
          padding: "6px 14px", fontFamily: "'DM Mono',monospace", fontSize: 10,
          cursor: "pointer", letterSpacing: "0.06em", transition: "all 0.15s",
        }}>
          ↻ REFRESH
        </button>
      </div>
    </header>
  );
}