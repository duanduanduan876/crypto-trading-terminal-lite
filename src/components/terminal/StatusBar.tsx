import { memo } from "react";
import type { WsStatus } from "@/types/market";

type StatusBarProps = {
  status: WsStatus;
  lastUpdate: string;
  heartbeatAt: string;
  error: string | null;
  reconnectCount: number;
  onSimulateDisconnect: () => void;
};

function StatusBarComponent({
  status,
  lastUpdate,
  heartbeatAt,
  error,
  reconnectCount,
  onSimulateDisconnect,
}: StatusBarProps) {
  const statusText = {
    connected: "WebSocket Connected",
    connecting: "WebSocket Connecting",
    disconnected: "WebSocket Disconnected",
    error: "WebSocket Error",
  }[status];

  const dotClass = {
    connected: "bg-emerald-400",
    connecting: "bg-yellow-400",
    disconnected: "bg-slate-500",
    error: "bg-red-400",
  }[status];

  return (
    <div className="flex flex-wrap items-center justify-end gap-3 text-sm">
      <span className={`h-2.5 w-2.5 rounded-full ${dotClass}`} />
      <span className="text-slate-300">{statusText}</span>
      <span className="text-slate-500">Last update: {lastUpdate}</span>
      <span className="text-slate-500">Heartbeat: {heartbeatAt}</span>
      <span className="text-slate-500">Reconnects: {reconnectCount}</span>

      <button
        onClick={onSimulateDisconnect}
        className="rounded-md border border-slate-700 px-2 py-1 text-xs text-slate-300 hover:border-blue-500 hover:text-blue-300"
      >
        Simulate Drop
      </button>

      {error ? <span className="text-xs text-yellow-400">{error}</span> : null}
    </div>
  );
}

export const StatusBar = memo(StatusBarComponent);
