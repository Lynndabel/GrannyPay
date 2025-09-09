// Smart Contract Addresses for Somnia Testnet
// Update these addresses after deployment

// Attempt to load addresses from on-chain broadcast file, fallback to static
type Addresses = {
  USER_REGISTRY: `0x${string}`
  SMART_WALLET: `0x${string}`
  WALLET_FACTORY: `0x${string}`
  SMART_WALLET_IMPLEMENTATION: `0x${string}`
  PAYMENT_PROCESSOR: `0x${string}`
}

// TODO: Uncomment this section after deploying contracts to Somnia Testnet
// let DYNAMIC_ADDRESSES: Partial<Addresses> | undefined
// try {
//   // eslint-disable-next-line @typescript-eslint/no-var-requires
//   const broadcast = require('../../../../contracts/broadcast/Deploy.s.sol/50312/run-latest.json')
//   const txs: Array<{ contractName?: string; contractAddress?: string }> = broadcast?.transactions || []
//   const map = new Map<string, string>()
//   for (const tx of txs) {
//     if (tx.contractName && tx.contractAddress) {
//       map.set(tx.contractName, tx.contractAddress)
//     }
//   }
//   DYNAMIC_ADDRESSES = {
//     USER_REGISTRY: map.get('UserRegistry') as `0x${string}` | undefined,
//     SMART_WALLET: map.get('SmartWallet') as `0x${string}` | undefined,
//     WALLET_FACTORY: map.get('WalletFactory') as `0x${string}` | undefined,
//     SMART_WALLET_IMPLEMENTATION: map.get('SmartWallet') as `0x${string}` | undefined,
//     PAYMENT_PROCESSOR: map.get('PaymentProcessor') as `0x${string}` | undefined,
//   }
// } catch (_e) {
//   // ignore; fall back to static
// }

const STATIC_ADDRESSES: Addresses = {
  USER_REGISTRY: '0x11245A2f91E54E69C3ABC468C5bCF95D84370a54' as `0x${string}`,
  SMART_WALLET: '0x0000000000000000000000000000000000000000' as `0x${string}`, // Not deployed directly
  WALLET_FACTORY: '0x7362590653c42A647aA3B83166cc38D786AD060F' as `0x${string}`,
  SMART_WALLET_IMPLEMENTATION: '0x0000000000000000000000000000000000000000' as `0x${string}`, // Will be set by factory
  PAYMENT_PROCESSOR: '0xf50B3F2dc886BEB539aBD5bEeb5acb332a601462' as `0x${string}`,
}

export const CONTRACT_ADDRESSES: Addresses = STATIC_ADDRESSES
  
  // Network configuration
  export const SOMNIA_TESTNET_CONFIG = {
    id: 50312,
    name: 'Somnia Testnet',
    network: 'somnia-testnet',
    nativeCurrency: {
      decimals: 18,
      name: 'Somnia',
      symbol: 'STT',
    },
    rpcUrls: {
      default: {
        http: ['https://dream-rpc.somnia.network'],
      },
      public: {
        http: ['https://dream-rpc.somnia.network'],
      },
    },
    blockExplorers: {
      default: {
        name: 'Somnia Explorer',
        url: 'https://shannon-explorer.somnia.network',
      },
    },
    testnet: true,
  }
  
  // Token addresses on Somnia Testnet
  // TODO: Populate with verified bridged token addresses once confirmed on Somnia Testnet explorer
  // Example:
  // USDC: '0x...' as `0x${string}`,
  // USDT: '0x...' as `0x${string}`,
  // DAI:  '0x...' as `0x${string}`,
  export const TOKEN_ADDRESSES = {
    USDC: '0x0000000000000000000000000000000000000000' as `0x${string}`,
    USDT: '0x0000000000000000000000000000000000000000' as `0x${string}`,
  } as const
  
  // Contract deployment info
  export const DEPLOYMENT_INFO = {
    network: 'somnia-testnet',
    deployedAt: '2025-01-08T22:35:00.000Z',
    deployer: '0x1804c8AB1F12E6bbf3894d4083f33e07309d1f38', // Update with your actual deployer address
    version: '1.0.0',
  } as const
  
  // Utility function to get contract address with type safety
  export function getContractAddress(contractName: keyof Addresses): `0x${string}` {
    const address = CONTRACT_ADDRESSES[contractName]
    if (!address) {
      throw new Error(`Contract address not found for ${String(contractName)}`)
    }
    return address
  }
  
  // Utility function to get token address
  export function getTokenAddress(tokenSymbol: keyof typeof TOKEN_ADDRESSES): `0x${string}` {
    const address = TOKEN_ADDRESSES[tokenSymbol]
    if (!address) {
      throw new Error(`Token address not found for ${String(tokenSymbol)}`)
    }
    return address
  }
  
  // Utility function to get explorer URL for a given chain ID
  export function getExplorerUrl(chainId: number): string {
    if (chainId === SOMNIA_TESTNET_CONFIG.id) {
      return SOMNIA_TESTNET_CONFIG.blockExplorers.default.url
    }
    return 'https://etherscan.io'
  }
  
  // Utility function to get explorer URL for a given address
  export function getExplorerAddressUrl(address: string, chainId: number): string {
    const baseUrl = SOMNIA_TESTNET_CONFIG.blockExplorers.default.url
    return `${baseUrl}/address/${address}`
  }