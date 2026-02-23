export type Indicator = {
  key: string;
  label: string;
  value: number | string;
  delta: number;
  deltaLabel: string;
  unit?: string;
  spark?: number[];
  meta?: string;
  category?: "FX" | "Markets" | "Crypto" | "Commodities" | "Rates";
};

export type NewsItem = {
  title: string;
  source: string;
  url: string;
  publishedAt: string;
  tag?: "Finance" | "Politics" | "Georgia" | "Global" | "Crypto" | "Commodities";
};

export type HighlightItem = {
  text: string;
  confidence?: "high" | "medium" | "low";
};

export type HeartbeatPayload = {
  asOf: string;
  highlights: HighlightItem[];
  indicators: Indicator[];
  news: NewsItem[];
  risk: {
    value: "Low" | "Moderate" | "High";
    note: string;
  };
  events: Array<{
    time: string;
    title: string;
    impact: "Low" | "Medium" | "High";
  }>;
};