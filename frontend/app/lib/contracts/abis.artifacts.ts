import UserRegistryArtifact from '../../../../smart-contract/src/artifacts/contracts/UserRegistry.sol/UserRegistry.json'
import SmartWalletArtifact from '../../../../smart-contract/src/artifacts/contracts/SmartWallet.sol/SmartWallet.json'
import WalletFactoryArtifact from '../../../../smart-contract/src/artifacts/contracts/WalletFactory.sol/WalletFactory.json'
import PaymentProcessorArtifact from '../../../../smart-contract/src/artifacts/contracts/PaymentProcessor.sol/PaymentProcessor.json'

export const UserRegistryABI = UserRegistryArtifact.abi as const
export const SmartWalletABI = SmartWalletArtifact.abi as const
export const WalletFactoryABI = WalletFactoryArtifact.abi as const
export const PaymentProcessorABI = PaymentProcessorArtifact.abi as const

// Minimal ERC20 ABI for approvals/balances
export const ERC20ABI = [
  {
    constant: false,
    inputs: [
      { name: '_spender', type: 'address' },
      { name: '_value', type: 'uint256' },
    ],
    name: 'approve',
    outputs: [{ name: '', type: 'bool' }],
    type: 'function',
    stateMutability: 'nonpayable',
  },
  {
    constant: true,
    inputs: [{ name: '_owner', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: '', type: 'uint256' }],
    type: 'function',
    stateMutability: 'view',
  },
  {
    constant: true,
    inputs: [],
    name: 'decimals',
    outputs: [{ name: '', type: 'uint8' }],
    type: 'function',
    stateMutability: 'view',
  },
  {
    constant: true,
    inputs: [],
    name: 'symbol',
    outputs: [{ name: '', type: 'string' }],
    type: 'function',
    stateMutability: 'view',
  },
] as const


