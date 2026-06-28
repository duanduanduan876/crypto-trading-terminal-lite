import { memo } from "react";
import type { OrderBookLevel } from "@/types/market";
import { formatPrice, formatSize } from "@/utils/format";
import { Panel } from "./Panel";

type OrderBookProps = {
  asks: OrderBookLevel[];
  bids: OrderBookLevel[];
  midPrice: number;
};

function OrderBookComponent({ asks, bids, midPrice }: OrderBookProps) {
  return (
    <Panel title="Order Book">
      <div className="grid grid-cols-2 border-b border-slate-800 pb-2 text-xs text-slate-500">
        <span>Price</span>
        <span className="text-right">Size</span>
      </div>

      <div className="mt-2 space-y-1">
        {asks.map((level) => (
          <div key={`${level.price}-${level.size}`} className="grid grid-cols-2 text-sm">
            <span className="text-red-400">{formatPrice(level.price)}</span>
            <span className="text-right text-slate-300">{formatSize(level.size)}</span>
          </div>
        ))}

        <div className="py-3 text-center text-lg font-semibold text-emerald-400">
          {formatPrice(midPrice)}
        </div>

        {bids.map((level) => (
          <div key={`${level.price}-${level.size}`} className="grid grid-cols-2 text-sm">
            <span className="text-emerald-400">{formatPrice(level.price)}</span>
            <span className="text-right text-slate-300">{formatSize(level.size)}</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

export const OrderBook = memo(OrderBookComponent);
