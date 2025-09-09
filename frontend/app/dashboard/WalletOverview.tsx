'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { useAccount, useChainId, useBalance, useSwitchNetwork } from 'wagmi'
import { 
  Eye, 
  EyeOff, 
  Copy, 
  ExternalLink, 
  TrendingUp, 
  Wallet,
  Plus,
  RefreshCw,
  AlertCircle,
  Loader2,
  AlertTriangle
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useSmartWallet, useWalletBalances, useUserIdentifiers } from '@/hooks/useSmartWallet'
import { getExplorerUrl, SOMNIA_TESTNET_CONFIG } from '@/lib/contracts/address'

interface WalletOverviewProps {
  onDeposit: () => void
}

export function WalletOverview({ onDeposit }: WalletOverviewProps) {
  const { address, isConnected } = useAccount()
  const chainId = useChainId()
  const { data: balance } = useBalance({ address })
  const { switchNetwork } = useSwitchNetwork()
  const { smartWalletAddress, hasWallet, loading: walletLoading, createWallet, refreshWallet } = useSmartWallet()
  const { balances, totalUsdValue, loading: balancesLoading, refreshBalances } = useWalletBalances()
  const { refreshIdentifiers } = useUserIdentifiers()
  const [balanceVisible, setBalanceVisible] = useState(true)
  const [creatingWallet, setCreatingWallet] = useState(false)
  const [debugInfo, setDebugInfo] = useState(false)

  // Check if on correct network
  const isCorrectNetwork = chainId === SOMNIA_TESTNET_CONFIG.id
  const hasEnoughGas = balance && parseFloat(balance.formatted) > 0.001 // Need at least 0.001 ETH for gas

  const copyAddress = () => {
    if (smartWalletAddress) {
      navigator.clipboard.writeText(smartWalletAddress)
      toast.success('Address copied!')
    } else if (address) {
      navigator.clipboard.writeText(address)
      toast.success('Address copied!')
    }
  }

  const openExplorer = (addressToOpen: string) => {
    if (addressToOpen) {
      window.open(getExplorerUrl(5003), '_blank')
    }
  }

  const handleCreateWallet = async () => {
    console.log('🚀 Starting wallet creation...')
    console.log('📍 User Address:', address)
    console.log('🌐 Chain ID:', chainId)
    console.log('💰 Balance:', balance?.formatted, balance?.symbol)
    console.log('✅ Correct Network:', isCorrectNetwork)
    console.log('⛽ Has Gas:', hasEnoughGas)

    // Pre-flight checks
    if (!address) {
      toast.error('Please connect your wallet first')
      return
    }

    if (!isCorrectNetwork) {
      toast.error(`Please switch to Somnia Testnet (Chain ID: ${SOMNIA_TESTNET_CONFIG.id})`)
      return
    }

    if (!hasEnoughGas) {
      toast.error('Insufficient STT for gas fees. Need at least 0.001 STT')
      return
    }

    try {
      setCreatingWallet(true)
      console.log('📞 Calling createWallet...')
      
      const result = await createWallet()
      console.log('✅ Wallet creation result:', result)
      
      // Refresh all data after successful wallet creation
      console.log('🔄 Refreshing wallet data...')
      await Promise.all([
        refreshWallet(),
        refreshBalances(),
        refreshIdentifiers()
      ])
      console.log('✅ Data refreshed successfully!')
      
      toast.success('Smart wallet created successfully!')
    } catch (error: any) {
      console.error('❌ Wallet creation failed:', error)
      console.error('Error message:', error?.message)
      console.error('Error cause:', error?.cause)
      console.error('Error stack:', error?.stack)
      
      // More specific error messages
      if (error?.message?.includes('User rejected')) {
        toast.error('Transaction cancelled by user')
      } else if (error?.message?.includes('insufficient funds')) {
        toast.error('Insufficient funds for gas')
      } else if (error?.message?.includes('network')) {
        toast.error('Network error - check your connection')
      } else if (error?.message?.includes('revert')) {
        toast.error('Contract reverted - check contract state')
      } else {
        toast.error(`Failed to create wallet: ${error?.message || 'Unknown error'}`)
      }
    } finally {
      setCreatingWallet(false)
    }
  }

  // Show network warning if wrong network
  if (!isCorrectNetwork) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-br from-red-500/20 to-orange-500/20 backdrop-blur-xl border-2 border-red-500/30 rounded-3xl p-12 shadow-2xl text-center"
      >
        <div className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-8">
          <AlertTriangle className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-4xl font-bold text-white mb-6">Wrong Network</h2>
        <p className="text-2xl text-gray-200 mb-8">
          Please switch to Somnia Testnet to continue
        </p>
        
        <button
          onClick={async () => {
            try {
              if (switchNetwork) {
                await switchNetwork(SOMNIA_TESTNET_CONFIG.id)
              }
            } catch (error) {
              console.error('Failed to switch network:', error)
              toast.error('Please manually switch to Somnia Testnet in your wallet')
            }
          }}
          className="px-12 py-6 bg-red-500 hover:bg-red-400 text-white text-2xl font-bold rounded-2xl transition-colors duration-200"
        >
          Switch Network
        </button>
      </motion.div>
    )
  }

  // Show loading state
  if (walletLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-xl border-2 border-blue-500/30 rounded-3xl p-12 shadow-2xl text-center"
      >
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-16 h-16 text-blue-400 animate-spin" />
          <span className="ml-6 text-2xl text-white">Loading your wallet...</span>
        </div>
      </motion.div>
    )
  }

  // Show create wallet if user doesn't have one
  if (!hasWallet) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-gradient-to-br from-green-500/20 to-blue-500/20 backdrop-blur-xl border-2 border-green-500/30 rounded-3xl p-12 shadow-2xl text-center"
      >
        <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
          <Wallet className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-5xl font-bold text-white mb-6">Create Your Digital Wallet</h2>
        <p className="text-2xl text-gray-200 mb-12 max-w-2xl mx-auto">
          Get started by creating your digital wallet to send and receive money using phone numbers.
        </p>

        {/* Pre-flight check warnings */}
        {!hasEnoughGas && (
          <div className="mb-8 p-6 bg-orange-500/20 border-2 border-orange-500/30 rounded-2xl">
            <div className="flex items-center space-x-3 text-orange-200">
              <AlertTriangle className="w-8 h-8" />
              <span className="text-2xl font-bold">Low Balance Warning</span>
            </div>
            <p className="text-xl text-orange-100 mt-3">
              You have {balance?.formatted || '0'} STT. You may need more for transaction fees.
            </p>
          </div>
        )}
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleCreateWallet}
          disabled={creatingWallet || !hasEnoughGas}
          className="px-16 py-8 bg-gradient-to-r from-gold-600 to-gold-700 hover:from-gold-500 hover:to-gold-600 disabled:bg-gray-500 text-white text-3xl font-bold rounded-2xl transition-all duration-200 disabled:cursor-not-allowed mx-auto shadow-gold hover:shadow-gold-lg"
        >
          {creatingWallet ? (
            <>
              <Loader2 className="w-8 h-8 animate-spin inline mr-4" />
              Creating Wallet...
            </>
          ) : (
            <>
              <Plus className="w-8 h-8 inline mr-4" />
              Create My Wallet
            </>
          )}
        </motion.button>

        {/* Connected Account Info */}
        {address && (
          <div className="mt-12 p-6 bg-gray-700/30 rounded-2xl border border-gray-600/50">
            <p className="text-xl text-gray-300 mb-4">Connected Account</p>
            <div className="flex items-center justify-center space-x-4">
              <code className="text-lg text-gray-200 font-mono">
                {`${address.slice(0, 8)}...${address.slice(-8)}`}
              </code>
              <button
                onClick={copyAddress}
                className="p-3 hover:bg-gray-600/50 rounded-xl"
                title="Copy address"
              >
                <Copy className="w-6 h-6 text-gray-400 hover:text-white transition-colors" />
              </button>
            </div>
          </div>
        )}
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-br from-dark-800/60 to-dark-700/60 backdrop-blur-xl border-2 border-gold-500/30 rounded-3xl p-12 shadow-2xl"
    >
      {/* Grandma-Friendly Header */}
      <div className="text-center mb-16">
        <div className="w-24 h-24 bg-gradient-to-r from-gold-500 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-2xl">
          <Wallet className="w-12 h-12 text-white" />
        </div>
        <h1 className="text-5xl font-bold text-white mb-4">Your Money</h1>
        <p className="text-2xl text-gray-300">Send money to anyone with just their phone number</p>
      </div>

      {/* Big, Clear Balance */}
      <div className="text-center mb-16 bg-gradient-to-r from-gold-500/10 to-gold-600/10 rounded-3xl p-12 border-2 border-gold-500/20">
        <p className="text-2xl text-gray-300 mb-6">Total Money in Your Account</p>
        {balanceVisible ? (
          <h2 className="text-8xl font-bold bg-gradient-to-r from-gold-400 to-gold-500 bg-clip-text text-transparent mb-6">
            ${totalUsdValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </h2>
        ) : (
          <h2 className="text-8xl font-bold text-gray-400 mb-6">••••••</h2>
        )}
        
        <button
          onClick={() => setBalanceVisible(!balanceVisible)}
          className="text-2xl text-gray-300 hover:text-white transition-colors bg-dark-700/50 px-8 py-4 rounded-2xl"
        >
          {balanceVisible ? '👁️ Hide Money' : '👁️ Show Money'}
        </button>
      </div>

      {/* Simple Token Display - Only show if there are tokens */}
      {balances.length > 0 && (
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-white text-center mb-8">Your Money Types</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {balances.map((token, index) => (
              <motion.div
                key={token.symbol}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white/10 rounded-2xl p-8 border-2 border-white/20 text-center"
              >
                <div className="text-4xl mb-4">{token.symbol[0]}</div>
                <h4 className="text-2xl font-bold text-white mb-2">{token.name}</h4>
                {balanceVisible ? (
                  <p className="text-3xl font-bold text-green-400">
                    {token.balance} {token.symbol}
                  </p>
                ) : (
                  <p className="text-3xl font-bold text-gray-400">••••••</p>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Big Action Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onDeposit}
          className="py-12 bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600 text-white text-3xl font-bold rounded-2xl transition-all duration-200 flex items-center justify-center space-x-4"
        >
          <Plus className="w-10 h-10" />
          <span>Add Money</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="py-12 bg-gradient-to-r from-gold-600 to-gold-700 hover:from-gold-500 hover:to-gold-600 text-white text-3xl font-bold rounded-2xl transition-all duration-200 flex items-center justify-center space-x-4"
        >
          <Wallet className="w-10 h-10" />
          <span>Send Money</span>
        </motion.button>
      </div>

      {/* Simple Address Display */}
      <div className="mt-12 p-6 bg-gray-700/30 rounded-2xl border border-gray-600/50 text-center">
        <p className="text-lg text-gray-300 mb-4">Your Wallet Address</p>
        <div className="flex items-center justify-center space-x-4">
          <code className="text-lg text-gray-200 font-mono">
            {smartWalletAddress ? 
              `${smartWalletAddress.slice(0, 10)}...${smartWalletAddress.slice(-10)}` : 
              'Loading...'
            }
          </code>
          <button
            onClick={copyAddress}
            className="p-3 hover:bg-gray-600/50 rounded-xl"
            title="Copy address"
          >
            <Copy className="w-6 h-6 text-gray-400 hover:text-white transition-colors" />
          </button>
        </div>
      </div>
    </motion.div>
  )
}