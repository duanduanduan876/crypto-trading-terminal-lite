import type { UTCTimestamp } from "lightweight-charts";

export type WsStatus = "connecting" | "connected" | "disconnected" | "error";

export type TradingPair = {
  symbol: string;
  price: number;
  changePercent: number;
};

export type OrderBookLevel = {
  price: number;
  size: number;
};

export type RecentTrade = {
  id: string;
  price: number;
  size: number;
  side: "buy" | "sell";
  time: string;
};

export type Candle = {
  time: UTCTimestamp;
  open: number;
  high: number;
  low: number;
  close: number;
};

export type AssetOverviewItem = {
  label: string;
  value: string;
  tone?: "normal" | "positive" | "negative";
};

export type MarketSnapshot = {
  activeSymbol: string;
  pairs: TradingPair[];
  asks: OrderBookLevel[];
  bids: OrderBookLevel[];
  trades: RecentTrade[];
  candles: Candle[];
  lastPrice: number;
  lastUpdate: string;
  heartbeatAt: string;
};
