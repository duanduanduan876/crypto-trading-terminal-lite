import { memo } from "react";

const stats = [
  { label: "24h Volume", value: "$1.28B" },
  { label: "24h High", value: "$65,120.80" },
  { label: "24h Low", value: "$62,804.20" },
];

function MarketStatsComponent() {
  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map((item) => (
        <div
          key={item.label}
          className="rounded-xl border border-slate-800 bg-[#0b111c] p-4"
        >
          <p className="text-sm text-slate-400">{item.label}</p>
          <p className="mt-2 text-xl font-semibold">{item.value}</p>
        </div>
      ))}
    </div>
  );
}

export const MarketStats = memo(MarketStatsComponent);
