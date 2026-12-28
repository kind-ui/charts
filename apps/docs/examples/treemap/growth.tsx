"use client";

import { type TreemapAccessors, TreemapChart, type TreemapColorEncoding } from "@kind-ui/charts";

type StorageRecord = {
  key: string;
  name: string;
  storedGb?: number;
  monthlyChangeGb?: number | null;
  children?: readonly StorageRecord[];
};

const data: readonly StorageRecord[] = [
  {
    key: "production",
    name: "Production",
    children: [
      {
        key: "customer",
        name: "Customer services",
        children: [
          { key: "search", name: "Search", storedGb: 180, monthlyChangeGb: 14 },
          { key: "media", name: "Media", storedGb: 320, monthlyChangeGb: 32 },
        ],
      },
      {
        key: "internal",
        name: "Internal services",
        children: [
          { key: "logs", name: "Logs", storedGb: 140, monthlyChangeGb: -8 },
          { key: "audit", name: "Audit", storedGb: 60, monthlyChangeGb: 0 },
        ],
      },
    ],
  },
  {
    key: "archive",
    name: "Archive",
    children: [
      { key: "backups", name: "Backups", storedGb: 240, monthlyChangeGb: null },
      { key: "exports", name: "Exports", storedGb: 80, monthlyChangeGb: -4 },
    ],
  },
];

const accessors: TreemapAccessors<StorageRecord> = {
  id: (record) => record.key,
  label: (record) => record.name,
  children: (record) => record.children,
  value: (record) => {
    if (record.storedGb === undefined) throw new Error(`Missing stored GB for ${record.key}`);
    return record.storedGb;
  },
};

const encoding: TreemapColorEncoding<StorageRecord> = {
  type: "diverging",
  value: (record) => record.monthlyChangeGb,
  aggregate: (values) => {
    const known = values.filter((value): value is number => value !== null);
    return known.length === 0 ? null : known.reduce((total, value) => total + value, 0);
  },
  domain: [-40, 40],
  stops: [
    { offset: 0, color: "light-dark(#fecaca, #991b1b)" },
    { offset: 0.5, color: "light-dark(#e5e7eb, #374151)" },
    { offset: 1, color: "light-dark(#bbf7d0, #166534)" },
  ],
  label: "Monthly change",
  formatValue: (value) => `${value > 0 ? "+" : ""}${value} GB`,
  unknownLabel: "Change unavailable",
};

export default function StorageGrowthTreemap() {
  return (
    <TreemapChart
      data={data}
      accessors={accessors}
      encoding={encoding}
      config={{}}
      aria-label="Storage allocation and monthly change"
      height={340}
      depth={1}
      padding={4}
      layout="stable"
      animate
      formatValue={(value) => `${value} GB`}
    >
      <TreemapChart.Tiles />
      <TreemapChart.Tooltip valueAnimation="shuffle" />
      <TreemapChart.ColorLegend />
      <TreemapChart.Breadcrumbs rootLabel="All storage" />
    </TreemapChart>
  );
}
