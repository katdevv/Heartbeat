import type { Indicator } from "@/lib/types";

export default function TickerBar({ indicators }: { indicators: Indicator[] }) {
  const items = [...indicators, ...indicators];

  return (
    <div style={{
      background: "rgba(255,255,255,0.02)",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
      overflow: "hidden",
      height: 36,
      display: "flex",
      alignItems: "center",
    }}>
      <style>{`
        @keyframes ticker { 0% { transform: translateX(0) } 100% { transform: translateX(-50%) } }
        .ticker-track { display: flex; animation: ticker 30s linear infinite; white-space: nowrap; }
      `}</style>

      <div className="ticker-track">
        {items.map((item, i) => (
          <span key={i} style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "0 22px",
            fontSize: 10,
            fontFamily: "'DM Mono', monospace",
            borderRight: "1px solid rgba(255,255,255,0.05)",
          }}>
            <span style={{ color: "rgba(255,255,255,0.35)", letterSpacing: "0.06em" }}>
              {item.label}
            </span>
            <span style={{ color: "rgba(255,255,255,0.82)", fontWeight: 600 }}>
              {item.value}
            </span>
            <span style={{ color: item.delta >= 0 ? "#10b981" : "#f43f5e", fontSize: 9 }}>
              {item.deltaLabel}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}