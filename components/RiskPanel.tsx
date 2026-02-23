import type { HeartbeatPayload } from "@/lib/types";

type Props = { risk: HeartbeatPayload["risk"] };

const colors: Record<string, string> = { Low: "#10b981", Moderate: "#f59e0b", High: "#f43f5e" };
const widths: Record<string, string> = { Low: "25%", Moderate: "55%", High: "88%" };

export default function RiskPanel({ risk }: Props) {
  const c = colors[risk.value] ?? "#6366f1";
  return (
    <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "18px 20px" }}>
      <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.22)", marginBottom: 12 }}>Risk Signal</div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: c, boxShadow: `0 0 10px ${c}` }} />
        <span style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 20, fontWeight: 700, color: c }}>{risk.value}</span>
      </div>
      <p style={{ fontFamily: "'DM Sans',system-ui,sans-serif", fontSize: 11, color: "rgba(255,255,255,0.32)", lineHeight: 1.6, marginBottom: 12 }}>{risk.note}</p>
      <div style={{ height: 3, background: "rgba(255,255,255,0.06)", borderRadius: 3, overflow: "hidden" }}>
        <div style={{ height: "100%", borderRadius: 3, background: `linear-gradient(90deg,#10b981,${c})`, width: widths[risk.value] ?? "50%", transition: "width 1s ease" }} />
      </div>
    </div>
  );
}