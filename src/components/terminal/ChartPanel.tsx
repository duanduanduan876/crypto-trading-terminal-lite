import {
  CandlestickSeries,
  ColorType,
  createChart,
  type IChartApi,
  type ISeriesApi,
} from "lightweight-charts";
import { memo, useEffect, useRef } from "react";
import type { Candle } from "@/types/market";
import { formatPercent, formatPrice } from "@/utils/format";
import { Panel } from "./Panel";

type ChartPanelProps = {
  symbol: string;
  price: number;
  changePercent: number;
  candles: Candle[];
};

function ChartPanelComponent({
  symbol,
  price,
  changePercent,
  candles,
}: ChartPanelProps) {
  const isPositive = changePercent >= 0;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const lastSymbolRef = useRef(symbol);

  useEffect(() => {
    if (!containerRef.current) return;

    const chart = createChart(containerRef.current, {
      autoSize: true,
      layout: {
        background: { type: ColorType.Solid, color: "#080d16" },
        textColor: "#94a3b8",
      },
      grid: {
        vertLines: { color: "#111827" },
        horzLines: { color: "#111827" },
      },
      rightPriceScale: {
        borderColor: "#1e293b",
      },
      timeScale: {
        borderColor: "#1e293b",
        timeVisible: true,
        secondsVisible: false,
      },
      crosshair: {
        mode: 1,
      },
    });

    const series = chart.addSeries(CandlestickSeries, {
      upColor: "#10b981",
      downColor: "#ef4444",
      borderUpColor: "#10b981",
      borderDownColor: "#ef4444",
      wickUpColor: "#10b981",
      wickDownColor: "#ef4444",
    });

    chartRef.current = chart;
    seriesRef.current = series;

    return () => {
      chart.remove();
      chartRef.current = null;
      seriesRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!seriesRef.current || !chartRef.current || candles.length === 0) return;

    const isSymbolChanged = lastSymbolRef.current !== symbol;

    if (isSymbolChanged) {
      seriesRef.current.setData(candles);
      chartRef.current.timeScale().fitContent();
      lastSymbolRef.current = symbol;
      return;
    }

    const latest = candles[candles.length - 1];
    seriesRef.current.update(latest);
  }, [candles, symbol]);

  return (
    <Panel>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">{symbol}</h2>
          <p className="text-sm text-slate-400">
            Live K-line Chart · lightweight-charts
          </p>
        </div>

        <div className="text-right">
          <div
            className={`text-2xl font-semibold ${
              isPositive ? "text-emerald-400" : "text-red-400"
            }`}
          >
            ${formatPrice(price)}
          </div>
          <div
            className={`text-sm ${
              isPositive ? "text-emerald-400" : "text-red-400"
            }`}
          >
            {formatPercent(changePercent)}
          </div>
        </div>
      </div>

      <div
        ref={containerRef}
        className="h-[420px] rounded-lg border border-slate-800 bg-[#080d16]"
      />
    </Panel>
  );
}

export const ChartPanel = memo(ChartPanelComponent);
