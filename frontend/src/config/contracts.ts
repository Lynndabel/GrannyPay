// Contract addresses deployed on Somnia Testnet
export const CONTRACT_ADDRESSES = {
  USER_REGISTRY: "0xB889766B1e7456cFC8C7C42D0B2AFFBDbF5f97F3",
  SMART_WALLET_FACTORY: "0x3909c2d5BADf3FBd90D42CB74afF1F50468b051C",
  SMART_WALLET_IMPLEMENTATION: "0x0000000000000000000000000000000000000000", // Will be set by factory
  PAYMENT_PROCESSOR: "0xcb9833225e624d8977351Bbb6335A324C464ff53",
}

export const NETWORK_CONFIG = {
  name: "Somnia Testnet",
  rpcUrl: "https://dream-rpc.somnia.network",
  blockExplorer: "https://shannon-explorer.somnia.network",
  chainId: 50312,
}

// Deployment info
export const DEPLOYMENT_INFO = {
  deployerAddress: "0x1804c8AB1F12E6bbf3894d4083f33e07309d1f38", // Update with your actual deployer address
  deployedAt: 1754125712,
  deploymentFee: "1000000000000000", // wei
  reservedUsernames: 8,
} as const;
