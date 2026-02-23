import type { HighlightItem } from "@/lib/types";

const confColor: Record<string, string> = {
  high: "#10b981",
  medium: "#f59e0b",
  low: "#6366f1",
};

export default function Highlights({ state, highlights }: { state: "loading" | "ready" | "error"; highlights: HighlightItem[] }) {
  return (
    <div style={{
      background: "linear-gradient(135deg,rgba(99,102,241,0.07) 0%,rgba(16,185,129,0.04) 100%)",
      border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "20px 24px",
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8,
            background: "rgba(99,102,241,0.18)", border: "1px solid rgba(99,102,241,0.28)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13,
          }}>✦</div>
          <span style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.9)" }}>
            AI Highlights
          </span>
        </div>
        <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.2)", letterSpacing: "0.14em", textTransform: "uppercase" }}>
          GPT-4 · Live signals
        </span>
      </div>

      {state === "loading" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {[80, 65, 72, 58].map((w, i) => (
            <div key={i} style={{ height: 12, background: "rgba(255,255,255,0.05)", borderRadius: 6, width: `${w}%` }} />
          ))}
        </div>
      )}

      {state === "error" && (
        <p style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: "#f43f5e" }}>Highlights unavailable — try refresh.</p>
      )}

      {state === "ready" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {highlights.map((h, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
              <div style={{
                marginTop: 6, width: 6, height: 6, borderRadius: "50%", flexShrink: 0,
                background: confColor[h.confidence ?? "low"],
                boxShadow: `0 0 6px ${confColor[h.confidence ?? "low"]}`,
              }} />
              <span style={{ fontFamily: "'DM Sans',system-ui,sans-serif", fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.65 }}>
                {h.text}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}