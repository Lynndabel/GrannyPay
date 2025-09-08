// Contract addresses deployed on Somnia Testnet
export const CONTRACT_ADDRESSES = {
  // Add your deployed contract addresses here
  USER_REGISTRY: "0x...", // Replace with actual address
  SMART_WALLET_FACTORY: "0x...", // Replace with actual address
  SMART_WALLET_IMPLEMENTATION: "0x...", // Replace with actual address
  PAYMENT_PROCESSOR: "0x...", // Replace with actual address
}

export const NETWORK_CONFIG = {
  name: "Somnia Testnet",
  rpcUrl: "https://dream-rpc.somnia.network",
  blockExplorer: "https://shannon-explorer.somnia.network",
  chainId: 50312,
}

// Deployment info
export const DEPLOYMENT_INFO = {
  deployerAddress: "0x1804c8AB1F12E6bbf3894d4083f33e07309d1f38",
  deployedAt: 1754125712,
  deploymentFee: "1000000000000000", // wei
  reservedUsernames: 8,
} as const;
