"use client";
import { useState } from "react";
import type { NewsItem } from "@/lib/types";

const tagColors: Record<string, string> = {
  Finance: "#6366f1", Politics: "#f59e0b", Georgia: "#10b981",
  Global: "rgba(255,255,255,0.3)", Crypto: "#8b5cf6", Commodities: "#f43f5e",
};

function ago(iso: string) {
  const m = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  return m < 60 ? `${m}m ago` : `${Math.round(m / 60)}h ago`;
}

export default function NewsFeed({ state, news }: { state: "loading" | "ready" | "error"; news: NewsItem[] }) {
  const [active, setActive] = useState("All");
  const tags = ["All", ...Array.from(new Set(news.map((n) => n.tag).filter(Boolean)))];
  const filtered = active === "All" ? news : news.filter((n) => n.tag === active);

  return (
    <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: "20px 24px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, flexWrap: "wrap", gap: 10 }}>
        <span style={{ fontFamily: "'Playfair Display',Georgia,serif", fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.9)" }}>Market Intelligence</span>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {tags.map((t) => (
            <button key={t} onClick={() => setActive(t!)} style={{
              fontFamily: "'DM Mono',monospace", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase",
              padding: "4px 10px", borderRadius: 6, cursor: "pointer", transition: "all 0.15s",
              background: active === t ? "rgba(255,255,255,0.1)" : "transparent",
              border: `1px solid ${active === t ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.07)"}`,
              color: active === t ? "rgba(255,255,255,0.8)" : "rgba(255,255,255,0.3)",
            }}>{t}</button>
          ))}
        </div>
      </div>

      {state === "loading" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[90, 75, 82, 68, 78].map((w, i) => (
            <div key={i} style={{ height: 13, background: "rgba(255,255,255,0.05)", borderRadius: 6, width: `${w}%` }} />
          ))}
        </div>
      )}

      {state === "error" && <p style={{ fontFamily: "'DM Mono',monospace", fontSize: 11, color: "#f43f5e" }}>News unavailable.</p>}

      {state === "ready" && (
        <div>
          {filtered.map((n, i) => (
            <div key={i} style={{
              display: "flex", alignItems: "flex-start", gap: 14, padding: "14px 0",
              borderBottom: i < filtered.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
            }}>
              <div style={{
                marginTop: 3, padding: "2px 7px", borderRadius: 4, flexShrink: 0,
                background: `${tagColors[n.tag!] || "#6366f1"}22`,
                border: `1px solid ${tagColors[n.tag!] || "#6366f1"}44`,
                fontFamily: "'DM Mono',monospace", fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase",
                color: tagColors[n.tag!] || "#6366f1", whiteSpace: "nowrap",
              }}>{n.tag}</div>
              <div style={{ flex: 1 }}>
                <a href={n.url} target="_blank" rel="noreferrer" style={{ fontFamily: "'DM Sans',system-ui,sans-serif", fontSize: 13, color: "rgba(255,255,255,0.68)", lineHeight: 1.5, textDecoration: "none" }}>
                  {n.title}
                </a>
                <div style={{ marginTop: 4, fontFamily: "'DM Mono',monospace", fontSize: 9, color: "rgba(255,255,255,0.2)", letterSpacing: "0.05em" }}>
                  {n.source} · {ago(n.publishedAt)}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}