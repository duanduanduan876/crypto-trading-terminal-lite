"use client";

import { useMemo } from "react";
import { AssetOverview } from "@/components/terminal/AssetOverview";
import { ChartPanel } from "@/components/terminal/ChartPanel";
import { Header } from "@/components/terminal/Header";
import { MarketStats } from "@/components/terminal/MarketStats";
import { OrderBook } from "@/components/terminal/OrderBook";
import { RecentTrades } from "@/components/terminal/RecentTrades";
import { SystemMonitor } from "@/components/terminal/SystemMonitor";
import { TradingPairs } from "@/components/terminal/TradingPairs";
import { WalletOverview } from "@/components/terminal/WalletOverview";
import { assetOverview } from "@/data/mockMarket";
import { useMockMarketSocket } from "@/hooks/useMockMarketSocket";

export default function Home() {
  const {
    snapshot,
    status,
    error,
    reconnectCount,
    selectSymbol,
    simulateDisconnect,
  } = useMockMarketSocket();

  const activePair = useMemo(() => {
    return (
      snapshot.pairs.find((pair) => pair.symbol === snapshot.activeSymbol) ??
      snapshot.pairs[0]
    );
  }, [snapshot.activeSymbol, snapshot.pairs]);

  return (
    <main className="min-h-screen bg-[#070b12] text-slate-100">
      <Header
        status={status}
        lastUpdate={snapshot.lastUpdate}
        heartbeatAt={snapshot.heartbeatAt}
        error={error}
        reconnectCount={reconnectCount}
        onSimulateDisconnect={simulateDisconnect}
      />

      <section className="grid grid-cols-[260px_1fr_320px] gap-4 p-4">
        <aside>
          <TradingPairs
            pairs={snapshot.pairs}
            activeSymbol={snapshot.activeSymbol}
            onSelectSymbol={selectSymbol}
          />
        </aside>

        <section className="space-y-4">
          <ChartPanel
            symbol={activePair.symbol}
            price={snapshot.lastPrice}
            changePercent={activePair.changePercent}
            candles={snapshot.candles}
          />
          <MarketStats />
        </section>

        <aside className="space-y-4">
          <OrderBook
            asks={snapshot.asks}
            bids={snapshot.bids}
            midPrice={snapshot.lastPrice}
          />
          <RecentTrades trades={snapshot.trades} />
          <AssetOverview items={assetOverview} />
          <WalletOverview />
          <SystemMonitor
            status={status}
            reconnectCount={reconnectCount}
            tradesCount={snapshot.trades.length}
            candlesCount={snapshot.candles.length}
            lastUpdate={snapshot.lastUpdate}
            heartbeatAt={snapshot.heartbeatAt}
          />
        </aside>
      </section>
    </main>
  );
}
