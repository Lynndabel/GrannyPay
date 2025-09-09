'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  History, 
  ArrowUpRight, 
  ArrowDownLeft, 
  ExternalLink, 
  Smartphone,
  User,
  Loader2
} from 'lucide-react'
import { useTransactions } from '@/hooks/useSmartWallet'

type TxStatus = 'completed' | 'pending' | 'failed'

export function TransactionHistory() {
  const { transactions, loading } = useTransactions()
  const [showAll, setShowAll] = useState(false)

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))
    
    if (diffInMinutes < 1) return 'Just now'
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`
    
    const diffInHours = Math.floor(diffInMinutes / 60)
    if (diffInHours < 24) return `${diffInHours} hours ago`
    
    const diffInDays = Math.floor(diffInHours / 24)
    return `${diffInDays} days ago`
  }

  const getStatusColor = (status: TxStatus) => {
    switch (status) {
      case 'completed': return 'text-green-400'
      case 'pending': return 'text-yellow-400'
      case 'failed': return 'text-red-400'
      default: return 'text-gray-400'
    }
  }

  const openTransaction = (txHash: string) => {
    window.open(`https://shannon-explorer.somnia.network/tx/${txHash}`, '_blank')
  }

  const displayedTransactions = showAll ? transactions : transactions.slice(0, 5)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-gradient-to-br from-dark-800/60 to-dark-700/60 backdrop-blur-xl border-2 border-accent-500/30 rounded-3xl p-8 shadow-2xl"
    >
      {/* Header */}
      <div className="text-center mb-12">
        <div className="w-20 h-20 bg-gradient-to-r from-accent-500 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <History className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-4xl font-bold text-white mb-4">Your Money History</h3>
        <p className="text-xl text-gray-300">See all your money transactions</p>
      </div>

      {/* Transaction List */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-16">
            <Loader2 className="w-16 h-16 text-accent-400 animate-spin mx-auto mb-6" />
            <p className="text-2xl text-gray-300">Loading your transactions...</p>
          </div>
        ) : displayedTransactions.length === 0 ? (
          <div className="text-center py-16">
            <History className="w-20 h-20 text-gray-600 mx-auto mb-6" />
            <h4 className="text-3xl font-bold text-gray-400 mb-4">No transactions yet</h4>
            <p className="text-xl text-gray-500">
              Your money transactions will appear here
            </p>
          </div>
        ) : (
          displayedTransactions.map((transaction, index) => (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              onClick={() => openTransaction(transaction.txHash)}
              className="group bg-white/10 hover:bg-white/20 border-2 border-white/20 hover:border-white/30 rounded-2xl p-6 cursor-pointer transition-all duration-200"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                    transaction.type === 'received' 
                      ? 'bg-gold-500/20 text-gold-400' 
                      : 'bg-primary-500/20 text-primary-400'
                  }`}>
                    {transaction.type === 'received' ? (
                      <ArrowDownLeft className="w-8 h-8" />
                    ) : (
                      <ArrowUpRight className="w-8 h-8" />
                    )}
                  </div>

                  {/* Details */}
                  <div>
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-2xl font-bold text-white capitalize">
                        {transaction.type === 'received' ? 'Received Money' : 'Sent Money'}
                      </span>
                      <span className={`px-3 py-1 text-lg font-bold rounded-full ${getStatusColor(transaction.status)}`}>
                        {transaction.status}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-3 text-lg text-gray-300">
                      {transaction.identifierType === 'phone' ? (
                        <Smartphone className="w-6 h-6" />
                      ) : (
                        <User className="w-6 h-6" />
                      )}
                      <span className="text-xl">{transaction.identifier}</span>
                      <span>•</span>
                      <span className="text-lg">{formatTimeAgo(transaction.timestamp)}</span>
                    </div>

                    {transaction.message && (
                      <p className="text-lg text-gray-400 mt-2 italic">
                        "{transaction.message}"
                      </p>
                    )}
                  </div>
                </div>

                {/* Amount */}
                <div className="text-right">
                  <div className={`text-3xl font-bold mb-2 ${
                    transaction.type === 'received' ? 'text-gold-400' : 'text-white'
                  }`}>
                    {transaction.type === 'received' ? '+' : '-'}{transaction.amount} {transaction.token}
                  </div>
                  
                  <div className="flex items-center space-x-2 text-lg text-gray-400">
                    <ExternalLink className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Show More Button */}
      {transactions.length > 5 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
            <button 
              onClick={() => setShowAll(!showAll)}
              className="px-8 py-4 bg-accent-500/20 hover:bg-accent-500/30 border-2 border-accent-500/30 hover:border-accent-500/50 text-accent-200 hover:text-white text-xl font-bold rounded-2xl transition-all duration-200"
            >
            {showAll ? 'Show Less' : `Show All ${transactions.length} Transactions`}
          </button>
        </motion.div>
      )}

      {/* Summary Stats */}
      {transactions.length > 0 && (
        <div className="mt-12 pt-8 border-t-2 border-white/20">
          <h4 className="text-2xl font-bold text-white text-center mb-6">Your Money Summary</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-white/10 rounded-2xl">
              <p className="text-lg text-gray-300 mb-2">Money Sent</p>
              <p className="text-3xl font-bold text-primary-400">
                {transactions
                  .filter(tx => tx.type === 'sent' && tx.status === 'completed')
                  .reduce((sum, tx) => sum + parseFloat(tx.amount), 0)
                  .toFixed(2)} STT
              </p>
            </div>
            
            <div className="text-center p-6 bg-white/10 rounded-2xl">
              <p className="text-lg text-gray-300 mb-2">Money Received</p>
              <p className="text-3xl font-bold text-gold-400">
                {transactions
                  .filter(tx => tx.type === 'received' && tx.status === 'completed')
                  .reduce((sum, tx) => sum + parseFloat(tx.amount), 0)
                  .toFixed(2)} STT
              </p>
            </div>
            
            <div className="text-center p-6 bg-white/10 rounded-2xl">
              <p className="text-lg text-gray-300 mb-2">Total Transactions</p>
              <p className="text-3xl font-bold text-accent-400">
                {transactions.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  )
}