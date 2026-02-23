import type { HeartbeatPayload } from "@/lib/types";

type Event = HeartbeatPayload["events"][number];
const impactColor: Record<string, string> = { High: "#f43f5e", Medium: "#f59e0b", Low: "rgba(255,255,255,0.2)" };

export default function EventsPanel({ events }: { events: Event[] }) {
  return (
    <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "18px 20px" }}>
      <div style={{ fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.22)", marginBottom: 12 }}>Economic Calendar</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {events.map((ev, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontFamily: "'DM Mono',monospace", fontSize: 10, color: "rgba(255,255,255,0.28)", width: 38, flexShrink: 0 }}>{ev.time}</span>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: impactColor[ev.impact], flexShrink: 0 }} />
            <span style={{ fontFamily: "'DM Sans',system-ui,sans-serif", fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{ev.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}