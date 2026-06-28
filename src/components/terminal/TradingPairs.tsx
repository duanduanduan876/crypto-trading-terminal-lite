import { memo } from "react";
import type { TradingPair } from "@/types/market";
import { formatPercent, formatPrice } from "@/utils/format";
import { Panel } from "./Panel";

type TradingPairsProps = {
  pairs: TradingPair[];
  activeSymbol: string;
  onSelectSymbol: (symbol: string) => void;
};

function TradingPairsComponent({
  pairs,
  activeSymbol,
  onSelectSymbol,
}: TradingPairsProps) {
  return (
    <Panel title="Trading Pairs">
      <div className="space-y-2">
        {pairs.map((pair) => {
          const isActive = pair.symbol === activeSymbol;
          const isPositive = pair.changePercent >= 0;

          return (
            <button
              key={pair.symbol}
              onClick={() => onSelectSymbol(pair.symbol)}
              className={`w-full rounded-lg border px-3 py-3 text-left ${
                isActive
                  ? "border-blue-500 bg-[#132037]"
                  : "border-slate-800 bg-[#101827] hover:border-blue-500"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium">{pair.symbol}</span>
                <span
                  className={isPositive ? "text-emerald-400" : "text-red-400"}
                >
                  {formatPercent(pair.changePercent)}
                </span>
              </div>

              <div className="mt-1 text-sm text-slate-400">
                ${formatPrice(pair.price)}
              </div>
            </button>
          );
        })}
      </div>
    </Panel>
  );
}

export const TradingPairs = memo(TradingPairsComponent);
