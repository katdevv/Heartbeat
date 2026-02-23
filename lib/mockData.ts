import type { HeartbeatPayload } from "./types";

export function getMockHeartbeat(): HeartbeatPayload {
  const now = new Date();

  return {
    asOf: now.toISOString(),

    highlights: [
      { text: "USD strengthened vs GEL (+0.02) — intraday pressure elevated on import costs.", confidence: "medium" },
      { text: "US equities mixed: S&P 500 +0.5%, NASDAQ slips -0.2% ahead of CPI.", confidence: "high" },
      { text: "BTC leads crypto gains +1.2%; Gold retreats on stronger dollar.", confidence: "high" },
      { text: "Risk watch: regional political headlines driving FX volatility in EM.", confidence: "low" },
    ],

    indicators: [
      { key: "USD_GEL", label: "USD / GEL", value: "2.72",   delta: 0.02,  deltaLabel: "+0.02",  category: "FX",          meta: "2.70 – 2.73",        spark: [2.70,2.705,2.71,2.708,2.715,2.718,2.72] },
      { key: "EUR_GEL", label: "EUR / GEL", value: "2.95",   delta: -0.01, deltaLabel: "-0.01",  category: "FX",          meta: "2.94 – 2.97",        spark: [2.96,2.958,2.955,2.952,2.949,2.948,2.95] },
      { key: "SP500",   label: "S&P 500",   value: "5,100",  delta: 0.5,   deltaLabel: "+0.5%",  category: "Markets",     meta: "Session high: 5,114",spark: [5050,5065,5072,5090,5084,5095,5100] },
      { key: "NASDAQ",  label: "NASDAQ",    value: "17,800", delta: -0.2,  deltaLabel: "-0.2%",  category: "Markets",     meta: "Session low: 17,765",spark: [17920,17880,17840,17820,17810,17805,17800] },
      { key: "DXY",     label: "DXY",       value: "103.4",  delta: 0.1,   deltaLabel: "+0.1%",  category: "Markets",     meta: "USD Index",          spark: [103.1,103.15,103.2,103.25,103.3,103.35,103.4] },
      { key: "BTC",     label: "BTC",       value: "62,000", delta: 1.2,   deltaLabel: "+1.2%",  category: "Crypto",      meta: "60.8k – 62.4k",     spark: [60800,61200,61100,61650,62000,62150,62000] },
      { key: "ETH",     label: "ETH",       value: "3,250",  delta: 0.8,   deltaLabel: "+0.8%",  category: "Crypto",      meta: "3.18k – 3.28k",     spark: [3180,3200,3220,3240,3260,3275,3250] },
      { key: "GOLD",    label: "Gold",      value: "2,035",  delta: -0.3,  deltaLabel: "-0.3%",  category: "Commodities", meta: "Spot USD/oz",        spark: [2048,2042,2038,2036,2032,2034,2035] },
      { key: "OIL",     label: "Brent",     value: "79.4",   delta: 0.6,   deltaLabel: "+0.6%",  category: "Commodities", meta: "USD/bbl",            spark: [78.6,78.9,79.1,79.0,79.2,79.3,79.4] },
      { key: "US10Y",   label: "US 10Y",    value: "4.12%",  delta: 0.03,  deltaLabel: "+3bps",  category: "Rates",       meta: "Treasury yield",     spark: [4.05,4.06,4.08,4.10,4.11,4.12,4.12] },
    ],

    risk: {
      value: "Moderate",
      note: "FX sensitivity elevated; watch regional headlines.",
    },

    events: [
      { time: "10:00", title: "EU CPI — preliminary",  impact: "High" },
      { time: "14:30", title: "US Jobless Claims",      impact: "Medium" },
      { time: "19:00", title: "Fed Speaker Remarks",    impact: "Low" },
    ],

    news: [
      { title: "Central bank commentary puts markets on alert ahead of key data releases",  source: "Reuters",  url: "#", publishedAt: new Date(Date.now() - 3600000).toISOString(),  tag: "Finance" },
      { title: "Regional political developments raise uncertainty in near-term FX outlook",  source: "Bloomberg",url: "#", publishedAt: new Date(Date.now() - 7200000).toISOString(),  tag: "Politics" },
      { title: "Georgia macro update: market participants focus on FX stability signals",    source: "NBG Wire", url: "#", publishedAt: new Date(Date.now() - 10800000).toISOString(), tag: "Georgia" },
      { title: "US futures steady as traders reassess rate path expectations",               source: "FT",       url: "#", publishedAt: new Date(Date.now() - 14400000).toISOString(), tag: "Global" },
      { title: "Bitcoin breaks $62K resistance; institutional flows drive momentum",         source: "CoinDesk", url: "#", publishedAt: new Date(Date.now() - 18000000).toISOString(), tag: "Crypto" },
      { title: "Brent crude rises as OPEC+ supply signals reassessed by traders",           source: "WSJ",      url: "#", publishedAt: new Date(Date.now() - 21600000).toISOString(), tag: "Commodities" },
    ],
  };
}