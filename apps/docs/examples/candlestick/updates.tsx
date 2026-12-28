"use client";

import { CandlestickChart, type CandlestickRecord, type SeriesConfig } from "@kind-ui/charts";
import { useId, useState } from "react";

const start = Date.UTC(2026, 9, 13, 8);
const hour = 60 * 60 * 1000;
const initial: CandlestickRecord[] = [
  { time: start, open: 72, high: 75, low: 71, close: 74, state: "final" },
  { time: start + hour, open: 74, high: 76, low: 72, close: 73, state: "final" },
  { time: start + 2 * hour, gap: true, state: "Feed unavailable" },
  { time: start + 3 * hour, open: 73, high: 76, low: 72, close: 75, state: "final" },
  { time: start + 4 * hour, open: 75, high: 79, low: 74, close: 78, state: "partial" },
];

const config = {
  price: { label: "Trade OHLC (USD)", color: "#733bff" },
} satisfies SeriesConfig;

const formatTime = (value: number | string) =>
  new Date(Number(value)).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
  });

export default function UpdatingCandlestickChart() {
  const gapDescriptionId = useId();
  const [data, setData] = useState(initial);

  const replaceLatest = () => {
    setData((rows) =>
      rows.map((row) =>
        !row.gap && row.time === start + 4 * hour
          ? { ...row, high: 80, close: 79, state: "partial replacement" }
          : row,
      ),
    );
  };

  const append = () => {
    setData((rows) => {
      if (rows.length > initial.length) return rows;
      return [
        ...rows.map((row) =>
          !row.gap && row.time === start + 4 * hour ? { ...row, state: "final" } : row,
        ),
        {
          time: start + 5 * hour,
          open: 79,
          high: 81,
          low: 78,
          close: 80,
          state: "partial",
        },
      ];
    });
  };

  return (
    <div className="min-w-0">
      <p id={gapDescriptionId} className="sr-only">
        The 10:00 UTC interval is an explicit gap: Feed unavailable.
      </p>
      <div className="mb-3 flex flex-wrap justify-end gap-2">
        <button
          type="button"
          className="min-h-8 rounded-md border px-3 text-xs hover:bg-fd-accent disabled:opacity-50"
          onClick={replaceLatest}
        >
          Replace latest
        </button>
        <button
          type="button"
          className="min-h-8 rounded-md border px-3 text-xs hover:bg-fd-accent disabled:opacity-50"
          disabled={data.length > initial.length}
          onClick={append}
        >
          Append interval
        </button>
      </div>
      <CandlestickChart
        data={data}
        config={config}
        timeMode="epoch-ms"
        spacing="elapsed"
        followLatest
        height={280}
        aria-label="Trade price intervals with an explicit feed gap"
        frameProps={{ "aria-describedby": gapDescriptionId }}
        formatTime={formatTime}
        formatPrice={(value) => `$${value.toFixed(2)}`}
        margin={{ top: 12, right: 8, bottom: 4, left: 0 }}
      >
        <CandlestickChart.Grid vertical={false} strokeDasharray="3 3" strokeOpacity={0.12} />
        <CandlestickChart.XAxis axisLine={false} tickLine={false} tickMargin={10} />
        <CandlestickChart.YAxis orientation="right" axisLine={false} tickLine={false} width={64} />
        <CandlestickChart.Series seriesKey="price" maxBarSize={22} />
        <CandlestickChart.CurrentPrice seriesKey="price" />
        <CandlestickChart.Crosshair strokeOpacity={0.5} />
        <CandlestickChart.Tooltip />
        <CandlestickChart.Readout className="sr-only" />
      </CandlestickChart>
    </div>
  );
}
