import { memo } from "react";
import type { AssetOverviewItem } from "@/types/market";
import { Panel } from "./Panel";

type AssetOverviewProps = {
  items: AssetOverviewItem[];
};

function AssetOverviewComponent({ items }: AssetOverviewProps) {
  return (
    <Panel title="Asset Overview">
      <div className="space-y-3 text-sm">
        {items.map((item) => (
          <div key={item.label} className="flex justify-between">
            <span className="text-slate-400">{item.label}</span>
            <span
              className={
                item.tone === "positive"
                  ? "font-medium text-emerald-400"
                  : item.tone === "negative"
                    ? "font-medium text-red-400"
                    : "font-medium"
              }
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export const AssetOverview = memo(AssetOverviewComponent);
