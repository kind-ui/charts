"use client";

import { CandlestickChart, type CandlestickRecord, type SeriesConfig } from "@kind-ui/charts";

const hour = 60 * 60 * 1000;
const start = Date.UTC(2026, 9, 13, 8);
const prices: Array<[number, number, number, number, number]> = [
  [2360, 2364, 2357, 2362, 820],
  [2362, 2366, 2359, 2365, 940],
  [2365, 2368, 2361, 2363, 760],
  [2363, 2367, 2358, 2360, 1050],
  [2360, 2362, 2354, 2356, 1210],
  [2356, 2361, 2353, 2359, 890],
  [2359, 2365, 2357, 2364, 1120],
  [2364, 2369, 2362, 2367, 980],
  [2367, 2371, 2363, 2365, 870],
  [2365, 2368, 2360, 2361, 1080],
  [2361, 2366, 2359, 2364, 930],
  [2364, 2370, 2362, 2369, 1260],
  [2369, 2373, 2366, 2371, 1180],
  [2371, 2374, 2367, 2368, 1020],
  [2368, 2372, 2364, 2366, 910],
  [2366, 2371, 2363, 2370, 1150],
  [2370, 2375, 2368, 2373, 1320],
  [2373, 2376, 2369, 2371, 840],
];

const data: CandlestickRecord[] = prices.map(([open, high, low, close, volume], index) => ({
  time: start + index * hour,
  open,
  high,
  low,
  close,
  volume,
  state: index === prices.length - 1 ? "partial" : "final",
}));

const config = {
  price: { label: "ETH / USD", color: "#16a34a" },
  volume: { label: "Volume (ETH)", color: "#64748b" },
} satisfies SeriesConfig;

const timeFormatter = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  timeZone: "UTC",
});
const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const volumeFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export default function MarketCandlestickChart() {
  return (
    <CandlestickChart
      data={data}
      config={config}
      timeMode="epoch-ms"
      defaultViewport={{ from: 5.5, to: 17.5 }}
      height={360}
      animate
      aria-label="Hourly ETH to US dollar prices with volume"
      formatTime={(value) => timeFormatter.format(new Date(Number(value)))}
      formatPrice={(value) => priceFormatter.format(value)}
      formatVolume={(value) => `${volumeFormatter.format(value)} ETH`}
      margin={{ top: 12, right: 8, bottom: 4, left: 0 }}
    >
      <CandlestickChart.Grid vertical={false} strokeDasharray="3 3" strokeOpacity={0.12} />
      <CandlestickChart.XAxis axisLine={false} tickLine={false} tickMargin={10} minTickGap={24} />
      <CandlestickChart.YAxis orientation="right" axisLine={false} tickLine={false} width={72} />
      <CandlestickChart.Series seriesKey="price" maxBarSize={18} />
      <CandlestickChart.Volume seriesKey="volume" fillOpacity={0.72} axisProps={{ hide: true }} />
      <CandlestickChart.CurrentPrice seriesKey="price" />
      <CandlestickChart.Crosshair strokeOpacity={0.5} />
      <CandlestickChart.Tooltip />
      <CandlestickChart.Legend />
      <CandlestickChart.Readout className="sr-only" />
      <CandlestickChart.Controls />
      <CandlestickChart.HistoryNavigator />
    </CandlestickChart>
  );
}
