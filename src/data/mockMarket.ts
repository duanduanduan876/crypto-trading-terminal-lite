import type {
  AssetOverviewItem,
  Candle,
  MarketSnapshot,
  OrderBookLevel,
  RecentTrade,
  TradingPair,
} from "@/types/market";
import { formatTime } from "@/utils/format";

export const initialPairs: TradingPair[] = [
  { symbol: "BTC/USDT", price: 64238.42, changePercent: 2.18 },
  { symbol: "ETH/USDT", price: 3428.91, changePercent: 1.42 },
  { symbol: "SOL/USDT", price: 142.73, changePercent: -0.86 },
  { symbol: "BNB/USDT", price: 587.12, changePercent: 0.34 },
];

export const assetOverview: AssetOverviewItem[] = [
  { label: "Total Equity", value: "$18,420.52" },
  { label: "Available USDT", value: "8,240.00" },
  { label: "BTC Position", value: "0.158 BTC" },
  { label: "Unrealized PnL", value: "+$342.18", tone: "positive" },
];

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

export function buildOrderBook(midPrice: number): {
  asks: OrderBookLevel[];
  bids: OrderBookLevel[];
} {
  const asks = Array.from({ length: 8 }, (_, index) => ({
    price: midPrice + (index + 1) * randomBetween(1.2, 4.8),
    size: randomBetween(0.05, 1.25),
  })).sort((a, b) => b.price - a.price);

  const bids = Array.from({ length: 8 }, (_, index) => ({
    price: midPrice - (index + 1) * randomBetween(1.2, 4.8),
    size: randomBetween(0.05, 1.25),
  })).sort((a, b) => b.price - a.price);

  return { asks, bids };
}

export function buildInitialTrades(price: number): RecentTrade[] {
  return Array.from({ length: 10 }, (_, index) => ({
    id: `initial-${index}`,
    price: price + randomBetween(-12, 12),
    size: randomBetween(0.02, 0.8),
    side: Math.random() > 0.5 ? "buy" : "sell",
    time: formatTime(),
  }));
}

export function buildInitialCandles(price: number): Candle[] {
  const now = Math.floor(Date.now() / 1000);
  let lastClose = price;

  return Array.from({ length: 80 }, (_, index) => {
    const open = lastClose;
    const close = open + randomBetween(-65, 65);
    const high = Math.max(open, close) + randomBetween(4, 35);
    const low = Math.min(open, close) - randomBetween(4, 35);

    lastClose = close;

    return {
      time: (now - (80 - index) * 60) as Candle["time"],
      open,
      high,
      low,
      close,
    };
  });
}

export function appendNextCandle(candles: Candle[], nextPrice: number): Candle[] {
  const last = candles[candles.length - 1];
  const open = last?.close ?? nextPrice;
  const close = nextPrice;
  const high = Math.max(open, close) + randomBetween(2, 20);
  const low = Math.min(open, close) - randomBetween(2, 20);
  const time = ((last?.time ?? Math.floor(Date.now() / 1000)) + 60) as Candle["time"];

  const next: Candle = {
    time,
    open,
    high,
    low,
    close,
  };

  return [...candles, next].slice(-100);
}

export function buildInitialSnapshot(): MarketSnapshot {
  const lastPrice = initialPairs[0].price;
  const { asks, bids } = buildOrderBook(lastPrice);

  return {
    activeSymbol: "BTC/USDT",
    pairs: initialPairs,
    asks,
    bids,
    trades: buildInitialTrades(lastPrice),
    candles: buildInitialCandles(lastPrice),
    lastPrice,
    lastUpdate: formatTime(),
    heartbeatAt: formatTime(),
  };
}
