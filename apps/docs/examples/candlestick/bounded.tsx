"use client";

import { CandlestickChart, type SeriesConfig } from "@kind-ui/charts";

const data = [
  { at: "2026-10-13", firstBid: 0.42, highestBid: 0.48, lowestBid: 0.4, lastBid: 0.46 },
  { at: "2026-10-14", firstBid: 0.46, highestBid: 0.51, lowestBid: 0.44, lastBid: 0.49 },
  { at: "2026-10-15", firstBid: 0.49, highestBid: 0.54, lowestBid: 0.47, lastBid: 0.52 },
  { at: "2026-10-16", firstBid: 0.52, highestBid: 0.53, lowestBid: 0.45, lastBid: 0.47 },
  { at: "2026-10-17", firstBid: 0.47, highestBid: 0.57, lowestBid: 0.46, lastBid: 0.55 },
  { at: "2026-10-18", firstBid: 0.55, highestBid: 0.61, lowestBid: 0.53, lastBid: 0.59 },
];

type Quote = (typeof data)[number];

const config = {
  bid: { label: "Bid OHLC (USD per contract)", color: "#733bff" },
} satisfies SeriesConfig;

export default function BoundedBidCandlestickChart() {
  return (
    <CandlestickChart<Quote>
      data={data}
      config={config}
      timeMode="business-date"
      accessors={{
        time: "at",
        open: "firstBid",
        high: "highestBid",
        low: "lowestBid",
        close: "lastBid",
      }}
      priceBounds={[0, 1]}
      priceDomain={[0, 1]}
      height={280}
      aria-label="Daily binary contract bid prices in US dollars"
      formatPrice={(value) => `$${value.toFixed(2)}`}
      margin={{ top: 12, right: 8, bottom: 4, left: 0 }}
    >
      <CandlestickChart.Grid vertical={false} strokeDasharray="3 3" strokeOpacity={0.12} />
      <CandlestickChart.XAxis axisLine={false} tickLine={false} tickMargin={10} />
      <CandlestickChart.YAxis
        orientation="right"
        axisLine={false}
        tickLine={false}
        width={64}
        ticks={[0, 0.25, 0.5, 0.75, 1]}
      />
      <CandlestickChart.ReferenceLine
        y={0.5}
        stroke="currentColor"
        strokeOpacity={0.3}
        strokeDasharray="4 4"
      />
      <CandlestickChart.Series seriesKey="bid" maxBarSize={22} />
      <CandlestickChart.Crosshair strokeOpacity={0.5} />
      <CandlestickChart.Tooltip />
      <CandlestickChart.Readout className="sr-only" />
    </CandlestickChart>
  );
}
