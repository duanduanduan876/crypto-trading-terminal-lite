import { memo } from "react";
import type { RecentTrade } from "@/types/market";
import { formatPrice, formatSize } from "@/utils/format";
import { Panel } from "./Panel";

type RecentTradesProps = {
  trades: RecentTrade[];
};

function RecentTradesComponent({ trades }: RecentTradesProps) {
  return (
    <Panel title="Recent Trades">
      <div className="space-y-2">
        {trades.map((trade) => (
          <div key={trade.id} className="grid grid-cols-3 text-sm">
            <span className={trade.side === "buy" ? "text-emerald-400" : "text-red-400"}>
              {formatPrice(trade.price)}
            </span>
            <span className="text-right text-slate-300">{formatSize(trade.size)}</span>
            <span className="text-right text-slate-500">{trade.time}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export const RecentTrades = memo(RecentTradesComponent);
