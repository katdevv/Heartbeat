import type { Indicator } from "@/lib/types";
import Sparkline from "./Sparkline";

function IndicatorCard({ item }: { item: Indicator }) {
  const pos = item.delta >= 0;
  const color = pos ? "#10b981" : "#f43f5e";
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 14, padding: "16px 18px", display: "flex", flexDirection: "column", gap: 2,
        position: "relative", overflow: "hidden", transition: "border-color 0.2s", cursor: "default",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.16)")}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)")}
    >
      <div style={{ position: "absolute", bottom: 0, right: 0, width: 60, height: 60, borderRadius: "50%", background: `radial-gradient(circle,${color}18,transparent 70%)`, pointerEvents: "none" }} />

      <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: "0.15em", color: "rgba(255,255,255,0.28)", textTransform: "uppercase" }}>{item.label}</div>
      <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 22, fontWeight: 700, color: "rgba(255,255,255,0.95)", lineHeight: 1.1, marginTop: 2 }}>{item.value}</div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 6 }}>
        <div>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, fontWeight: 700, color }}>{item.deltaLabel}</div>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.2)", marginTop: 2 }}>{item.meta}</div>
        </div>
        <Sparkline points={item.spark} positive={pos} />
      </div>
    </div>
  );
}

export default function Indicators({ state, indicators }: { state: "loading" | "ready" | "error"; indicators: Indicator[] }) {
  const grouped = indicators.reduce<Record<string, Indicator[]>>((acc, item) => {
    const k = item.category ?? "Other";
    acc[k] = acc[k] ? [...acc[k], item] : [item];
    return acc;
  }, {});

  return (
    <div style={{
      background: "rgba(255,255,255,0.015)", border: "1px solid rgba(255,255,255,0.06)",
      borderRadius: 16, padding: 24, display: "flex", flexDirection: "column", gap: 22,
    }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 16, fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>Market Snapshot</div>
          <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.2)", letterSpacing: "0.14em", marginTop: 2 }}>FX · MARKETS · CRYPTO · COMMODITIES · RATES</div>
        </div>
        <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.18)", letterSpacing: "0.1em" }}>AUTO-REFRESH 5M</div>
      </div>

      {state === "loading" && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 10 }}>
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)", borderRadius: 14, padding: "16px 18px" }}>
              <div style={{ height: 9, background: "rgba(255,255,255,0.06)", borderRadius: 4, width: "60%" }} />
              <div style={{ height: 22, background: "rgba(255,255,255,0.06)", borderRadius: 4, width: "75%", marginTop: 10 }} />
              <div style={{ height: 9, background: "rgba(255,255,255,0.06)", borderRadius: 4, width: "40%", marginTop: 10 }} />
            </div>
          ))}
        </div>
      )}

      {state === "error" && <p style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: "#f43f5e" }}>Indicators unavailable.</p>}

      {state === "ready" && Object.entries(grouped).map(([cat, items]) => (
        <div key={cat}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.22)" }}>{cat}</span>
            <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.05)" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(160px,1fr))", gap: 10 }}>
            {items.map((item) => <IndicatorCard key={item.key} item={item} />)}
          </div>
        </div>
      ))}
    </div>
  );
}