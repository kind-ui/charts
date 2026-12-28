"use client";

import { FunnelChart, type FunnelDatum, type SeriesConfig } from "@kind-ui/charts";
import { useState } from "react";

const data: readonly FunnelDatum[] = [
  { id: "submitted", label: "Submitted", value: 180 },
  { id: "screened", label: "Screened", value: 120 },
  { id: "interviewed", label: "Interviewed", value: 75 },
  { id: "offered", label: "Offered", value: 45 },
];

const config = {
  submitted: { label: "Submitted", color: "#476da2" },
  screened: { label: "Screened", color: "#5e8d91" },
  interviewed: { label: "Interviewed", color: "#8f85ad" },
  offered: { label: "Offered", color: "#a28b71" },
} satisfies SeriesConfig;

export default function OrientedFunnel() {
  const [orientation, setOrientation] = useState<"vertical" | "horizontal">("horizontal");

  return (
    <div className="min-w-0">
      <fieldset className="mb-3 flex gap-2 border-0 p-0" aria-label="Funnel orientation">
        {(["vertical", "horizontal"] as const).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={orientation === value}
            className="rounded-md border px-3 py-1.5 text-sm capitalize aria-pressed:bg-fd-accent"
            onClick={() => setOrientation(value)}
          >
            {value}
          </button>
        ))}
      </fieldset>
      <FunnelChart
        data={data}
        config={config}
        height={240}
        orientation={orientation}
        aria-label="Application stages"
        denominator="previous"
        ratioLabel="Share of previous stage"
        animate
      >
        <FunnelChart.Stages geometry="trapezoid" />
        <FunnelChart.Tooltip />
        <FunnelChart.Legend />
      </FunnelChart>
    </div>
  );
}
