"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  appendNextCandle,
  buildInitialCandles,
  buildInitialSnapshot,
  buildInitialTrades,
  buildOrderBook,
} from "@/data/mockMarket";
import type { MarketSnapshot, RecentTrade, TradingPair, WsStatus } from "@/types/market";
import { formatTime } from "@/utils/format";

type UseMockMarketSocketResult = {
  snapshot: MarketSnapshot;
  status: WsStatus;
  error: string | null;
  reconnectCount: number;
  selectSymbol: (symbol: string) => void;
  simulateDisconnect: () => void;
};

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function nextPairs(pairs: TradingPair[], activeSymbol: string): TradingPair[] {
  return pairs.map((pair) => {
    const volatility = pair.symbol === activeSymbol ? 0.0022 : 0.0012;
    const direction = Math.random() > 0.5 ? 1 : -1;
    const nextPrice = pair.price * (1 + direction * randomBetween(0.0001, volatility));

    return {
      ...pair,
      price: nextPrice,
      changePercent: pair.changePercent + direction * randomBetween(0.01, 0.08),
    };
  });
}

function buildTrade(price: number): RecentTrade {
  return {
    id: crypto.randomUUID(),
    price: price + randomBetween(-5, 5),
    size: randomBetween(0.01, 0.95),
    side: Math.random() > 0.5 ? "buy" : "sell",
    time: formatTime(),
  };
}

export function useMockMarketSocket(): UseMockMarketSocketResult {
  const [snapshot, setSnapshot] = useState<MarketSnapshot>(() => buildInitialSnapshot());
  const [status, setStatus] = useState<WsStatus>("connecting");
  const [error, setError] = useState<string | null>(null);
  const [reconnectCount, setReconnectCount] = useState(0);

  const tickTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const flushTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const heartbeatTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingSnapshotRef = useRef<MarketSnapshot | null>(null);

  const stopTimers = useCallback(() => {
    if (tickTimerRef.current) {
      clearInterval(tickTimerRef.current);
      tickTimerRef.current = null;
    }

    if (flushTimerRef.current) {
      clearInterval(flushTimerRef.current);
      flushTimerRef.current = null;
    }

    if (heartbeatTimerRef.current) {
      clearInterval(heartbeatTimerRef.current);
      heartbeatTimerRef.current = null;
    }

    if (reconnectTimerRef.current) {
      clearTimeout(reconnectTimerRef.current);
      reconnectTimerRef.current = null;
    }
  }, []);

  const connect = useCallback(() => {
    stopTimers();
    setStatus("connecting");
    setError(null);

    reconnectTimerRef.current = setTimeout(() => {
      setStatus("connected");

      tickTimerRef.current = setInterval(() => {
        setSnapshot((current) => {
          const pairs = nextPairs(current.pairs, current.activeSymbol);
          const activePair = pairs.find((pair) => pair.symbol === current.activeSymbol) ?? pairs[0];
          const lastPrice = activePair.price;
          const { asks, bids } = buildOrderBook(lastPrice);
          const nextTrade = buildTrade(lastPrice);

          const nextSnapshot: MarketSnapshot = {
            ...current,
            pairs,
            asks,
            bids,
            lastPrice,
            lastUpdate: formatTime(),
            trades: [nextTrade, ...current.trades].slice(0, 18),
            candles: appendNextCandle(current.candles, lastPrice),
          };

          pendingSnapshotRef.current = nextSnapshot;
          return current;
        });
      }, 250);

      flushTimerRef.current = setInterval(() => {
        if (!pendingSnapshotRef.current) return;

        setSnapshot(pendingSnapshotRef.current);
        pendingSnapshotRef.current = null;
      }, 800);

      heartbeatTimerRef.current = setInterval(() => {
        setSnapshot((current) => ({
          ...current,
          heartbeatAt: formatTime(),
        }));
      }, 3000);
    }, 700);
  }, [stopTimers]);

  const simulateDisconnect = useCallback(() => {
    stopTimers();
    pendingSnapshotRef.current = null;
    setStatus("disconnected");
    setError("Mock connection dropped. Reconnecting in 1.5s...");
    setReconnectCount((count) => count + 1);

    reconnectTimerRef.current = setTimeout(() => {
      connect();
    }, 1500);
  }, [connect, stopTimers]);

  const selectSymbol = useCallback((symbol: string) => {
    setSnapshot((current) => {
      const activePair = current.pairs.find((pair) => pair.symbol === symbol);

      if (!activePair || activePair.symbol === current.activeSymbol) {
        return current;
      }

      const { asks, bids } = buildOrderBook(activePair.price);

      return {
        ...current,
        activeSymbol: activePair.symbol,
        asks,
        bids,
        trades: buildInitialTrades(activePair.price),
        candles: buildInitialCandles(activePair.price),
        lastPrice: activePair.price,
        lastUpdate: formatTime(),
      };
    });
  }, []);

  useEffect(() => {
    const bootTimer = setTimeout(() => {
      connect();
    }, 0);

    return () => {
      clearTimeout(bootTimer);
      stopTimers();
      pendingSnapshotRef.current = null;
    };
  }, [connect, stopTimers]);

  return {
    snapshot,
    status,
    error,
    reconnectCount,
    selectSymbol,
    simulateDisconnect,
  };
}
