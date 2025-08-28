import { defineChain } from 'viem';

export const ShakaLaka_chain = defineChain({
  id: 1313161895,
  name: 'ShakaLaka Chain',
  network: 'shakalaka-chain', // lowercased and kebab-case recommended for compatibility
  nativeCurrency: {
    decimals: 18,
    name: 'ShakaLaka Token',
    symbol: 'LAKA',
  },
  rpcUrls: {
    default: {
      http: ['https://0x4e4542a7.rpc.aurora-cloud.dev'],
      webSocket: ['wss://0x4e4542a7.rpc.aurora-cloud.dev'],
    },
    public: {
      http: ['https://0x4e4542a7.rpc.aurora-cloud.dev'],
    },
  },
  blockExplorers: {
    default: {
      name: 'Explorer',
      url: 'https://0x4e4542a7.explorer.aurora-cloud.dev',
    },
  },
});

const scaffoldConfig = {
  // Only your custom ShakaLaka chain; excludes sepolia or others
  targetNetworks: [ShakaLaka_chain],
  pollingInterval: 30000,
  alchemyApiKey:
    process.env.NEXT_PUBLIC_ALCHEMY_API_KEY || 'oKxs-03sij-U_N0iOlrSsZFr29-IqbuF',
  rpcOverrides: {},
  walletConnectProjectId:
    process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID ||
    '3a8170812b534d0ff9d794f19a901d64',
  onlyLocalBurnerWallet: false,
} as const;

export default scaffoldConfig;
