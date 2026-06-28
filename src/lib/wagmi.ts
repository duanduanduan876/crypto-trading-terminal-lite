import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { mainnet, sepolia } from "wagmi/chains";

export const wagmiConfig = getDefaultConfig({
  appName: "Crypto Trading Terminal Lite",
  projectId: "crypto-trading-terminal-lite-demo",
  chains: [mainnet, sepolia],
  ssr: true,
});
