"use client";

import { TreemapChart, type TreemapNode } from "@kind-ui/charts";

const data: readonly TreemapNode[] = [
  {
    id: "compute",
    label: "Compute",
    children: [
      { id: "api", label: "API", value: 18400 },
      { id: "workers", label: "Workers", value: 11800 },
      { id: "functions", label: "Functions", value: 4200 },
    ],
  },
  {
    id: "data",
    label: "Data",
    children: [
      { id: "postgresql", label: "PostgreSQL", value: 14600 },
      { id: "warehouse", label: "Warehouse", value: 8900 },
      { id: "cache", label: "Cache", value: 3100 },
    ],
  },
  {
    id: "storage",
    label: "Storage",
    children: [
      { id: "objects", label: "Objects", value: 5700 },
      { id: "backups", label: "Backups", value: 2200 },
    ],
  },
  {
    id: "network",
    label: "Network",
    children: [
      { id: "egress", label: "Egress", value: 4800 },
      { id: "cdn", label: "CDN", value: 2600 },
    ],
  },
];

const config = {
  compute: { label: "Compute", color: "light-dark(#bfdbfe, #1d4ed8)" },
  data: { label: "Data", color: "light-dark(#ddd6fe, #6d28d9)" },
  storage: { label: "Storage", color: "light-dark(#a7f3d0, #047857)" },
  network: { label: "Network", color: "light-dark(#fde68a, #b45309)" },
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function CloudSpendTreemap() {
  return (
    <TreemapChart
      data={data}
      config={config}
      aria-label="Monthly cloud spend by service"
      height={340}
      animate
      padding={6}
      formatValue={(value) => currency.format(value)}
    >
      <TreemapChart.Tiles />
      <TreemapChart.Tooltip valueAnimation="shuffle" />
      <TreemapChart.Legend />
    </TreemapChart>
  );
}
