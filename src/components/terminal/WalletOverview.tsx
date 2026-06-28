"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";
import { memo } from "react";
import { useAccount, useBalance, useChainId } from "wagmi";
import { Panel } from "./Panel";

function shortAddress(address: string) {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function WalletOverviewComponent() {
  const { address, isConnected, connector } = useAccount();
  const chainId = useChainId();

  const { data: balance, isLoading } = useBalance({
    address,
    query: {
      enabled: Boolean(address),
    },
  });

  return (
    <Panel title="Wallet Overview">
      <div className="space-y-4">
        <ConnectButton />

        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-400">Connection</span>
            <span
              className={
                isConnected
                  ? "font-medium text-emerald-400"
                  : "font-medium text-slate-300"
              }
            >
              {isConnected ? "Connected" : "Not connected"}
            </span>
          </div>

          <div className="flex justify-between gap-4">
            <span className="text-slate-400">Address</span>
            <span className="max-w-[160px] truncate font-medium">
              {address ? shortAddress(address) : "--"}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-400">Chain ID</span>
            <span className="font-medium">{isConnected ? chainId : "--"}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-400">Connector</span>
            <span className="font-medium">
              {connector?.name ?? "--"}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-400">ETH Balance</span>
            <span className="font-medium">
              {isLoading
                ? "Loading..."
                : balance
                  ? `${Number(balance.formatted).toFixed(4)} ${balance.symbol}`
                  : "--"}
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-slate-800 bg-[#080d16] p-3 text-xs leading-relaxed text-slate-500">
          Wallet data is separated from market data. The terminal can combine
          wallet identity, chain context, token balance and real-time market
          prices for portfolio dashboards.
        </div>
      </div>
    </Panel>
  );
}

export const WalletOverview = memo(WalletOverviewComponent);
