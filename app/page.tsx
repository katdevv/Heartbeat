"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { HeartbeatPayload } from "@/lib/types";

import LoadingScreen from "@/components/LoadingScreen";
import Header from "@/components/Header";
import TickerBar from "@/components/TickerBar";
import Highlights from "@/components/Highlights";
import Indicators from "@/components/Indicators";
import RiskPanel from "@/components/RiskPanel";
import EventsPanel from "@/components/EventsPanel";
import NewsFeed from "@/components/NewsFeed";

type LoadState = "loading" | "ready" | "error";

const MIN_LOADING_MS = 1800; // make it visible; adjust 1400–2400
const PROGRESS_INTERVAL_MS = 120;

export default function Home() {
  const [state, setState] = useState<LoadState>("loading");
  const [data, setData] = useState<HeartbeatPayload | null>(null);

  const [overlayVisible, setOverlayVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  // used to cancel in-flight refreshes (prevents race conditions)
  const reqId = useRef(0);

  async function load() {
    const myId = ++reqId.current;

    const start = Date.now();
    setState("loading");
    setOverlayVisible(true);
    setProgress(0);

    // Progress simulation that always moves
    const t = setInterval(() => {
      setProgress((p) => {
        // move until ~92% while waiting
        const next = Math.min(92, p + Math.random() * 14);
        return next;
      });
    }, PROGRESS_INTERVAL_MS);

    try {
      const res = await fetch("/api/heartbeat", { cache: "no-store" });
      if (!res.ok) throw new Error("API failed");

      const json = (await res.json()) as HeartbeatPayload;

      // if a newer refresh started, ignore this response
      if (myId !== reqId.current) return;

      setData(json);

      const elapsed = Date.now() - start;
      const remaining = Math.max(0, MIN_LOADING_MS - elapsed);
      if (remaining) await new Promise((r) => setTimeout(r, remaining));

      if (myId !== reqId.current) return;

      setProgress(100);
      setState("ready");

      // let progress hit 100, then fade out
      setTimeout(() => setOverlayVisible(false), 250);
    } catch (e) {
      if (myId !== reqId.current) return;

      const elapsed = Date.now() - start;
      const remaining = Math.max(0, MIN_LOADING_MS - elapsed);
      if (remaining) await new Promise((r) => setTimeout(r, remaining));

      if (myId !== reqId.current) return;

      setProgress(100);
      setState("error");
      setTimeout(() => setOverlayVisible(false), 250);
    } finally {
      clearInterval(t);
    }
  }

  useEffect(() => {
    load();
    const id = setInterval(load, 5 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  const asOf = useMemo(() => (data?.asOf ? new Date(data.asOf) : null), [data]);

  return (
    <>
      {/* key forces fresh mount each time loader is shown */}
      <LoadingScreen visible={overlayVisible} progress={progress} />

      <div
        style={{
          minHeight: "100vh",
          background: "#080c12",
          color: "white",
          opacity: overlayVisible ? 0 : 1,
          transition: "opacity 0.35s ease",
        }}
      >
        <Header asOf={asOf} status={state} onRefresh={load} />
        <TickerBar indicators={data?.indicators ?? []} />

        <div style={{ maxWidth: 1320, margin: "0 auto", padding: "28px 24px", display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20 }}>
            <Highlights state={state} highlights={data?.highlights ?? []} />
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <RiskPanel risk={data?.risk ?? { value: "Moderate", note: "Loading…" }} />
              <EventsPanel events={data?.events ?? []} />
            </div>
          </div>

          <Indicators state={state} indicators={data?.indicators ?? []} />
          <NewsFeed state={state} news={data?.news ?? []} />
        </div>
      </div>
    </>
  );
}
