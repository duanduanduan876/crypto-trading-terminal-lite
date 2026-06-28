import type { WsStatus } from "@/types/market";
import { StatusBar } from "./StatusBar";

type HeaderProps = {
  status: WsStatus;
  lastUpdate: string;
  heartbeatAt: string;
  error: string | null;
  reconnectCount: number;
  onSimulateDisconnect: () => void;
};

export function Header({
  status,
  lastUpdate,
  heartbeatAt,
  error,
  reconnectCount,
  onSimulateDisconnect,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-slate-800 bg-[#0b111c] px-6 py-4">
      <div>
        <h1 className="text-xl font-semibold tracking-wide">
          Crypto Trading Terminal Lite
        </h1>
        <p className="text-sm text-slate-400">
          Mock WebSocket market data · React / Next.js / TypeScript
        </p>
      </div>

      <StatusBar
        status={status}
        lastUpdate={lastUpdate}
        heartbeatAt={heartbeatAt}
        error={error}
        reconnectCount={reconnectCount}
        onSimulateDisconnect={onSimulateDisconnect}
      />
    </header>
  );
}
