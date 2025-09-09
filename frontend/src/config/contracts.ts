// Contract addresses deployed on Somnia Testnet
export const CONTRACT_ADDRESSES = {
  USER_REGISTRY: "0x11245A2f91E54E69C3ABC468C5bCF95D84370a54",
  SMART_WALLET_FACTORY: "0x7362590653c42A647aA3B83166cc38D786AD060F",
  SMART_WALLET_IMPLEMENTATION: "0x0000000000000000000000000000000000000000", // Will be set by factory
  PAYMENT_PROCESSOR: "0xf50B3F2dc886BEB539aBD5bEeb5acb332a601462",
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
