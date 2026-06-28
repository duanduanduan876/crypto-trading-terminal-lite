import { memo } from "react";
import type { WsStatus } from "@/types/market";
import { Panel } from "./Panel";

type SystemMonitorProps = {
  status: WsStatus;
  reconnectCount: number;
  tradesCount: number;
  candlesCount: number;
  lastUpdate: string;
  heartbeatAt: string;
};

const configItems = [
  { label: "Mock tick interval", value: "250ms" },
  { label: "UI flush interval", value: "800ms" },
  { label: "Max recent trades", value: "18" },
  { label: "Max candles", value: "100" },
];

function SystemMonitorComponent({
  status,
  reconnectCount,
  tradesCount,
  candlesCount,
  lastUpdate,
  heartbeatAt,
}: SystemMonitorProps) {
  return (
    <Panel title="System Monitor">
      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-slate-400">Socket status</span>
          <span className="font-medium text-emerald-400">{status}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-slate-400">Reconnect count</span>
          <span className="font-medium">{reconnectCount}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-slate-400">Recent trades</span>
          <span className="font-medium">{tradesCount}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-slate-400">Candles cached</span>
          <span className="font-medium">{candlesCount}</span>
        </div>

        <div className="border-t border-slate-800 pt-3">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Performance Rules
          </div>

          <div className="space-y-2">
            {configItems.map((item) => (
              <div key={item.label} className="flex justify-between">
                <span className="text-slate-400">{item.label}</span>
                <span className="font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-800 pt-3 text-xs text-slate-500">
          <div>Last update: {lastUpdate}</div>
          <div>Heartbeat: {heartbeatAt}</div>
        </div>
      </div>
    </Panel>
  );
}

export const SystemMonitor = memo(SystemMonitorComponent);
