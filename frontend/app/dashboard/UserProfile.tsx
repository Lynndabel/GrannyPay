'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useAccount } from 'wagmi'
import { 
  User, 
  Smartphone, 
  Plus, 
  Copy, 
  ExternalLink, 
  CheckCircle,
  AlertCircle,
  Shield,
  Loader2
} from 'lucide-react'
import toast from 'react-hot-toast'
import { useUserIdentifiers, useSmartWallet } from '@/hooks/useSmartWallet'

interface UserProfileProps {
  onRegister: () => void
}

export function UserProfile({ onRegister }: UserProfileProps) {
  const { address } = useAccount()
  const { smartWalletAddress, hasWallet } = useSmartWallet()
  const { identifiers, loading } = useUserIdentifiers()
  const [selectedShareId, setSelectedShareId] = useState<string | null>(null)

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    toast.success(`${label} copied!`)
  }

  const openExplorer = (a: string) => {
    if (a) window.open(`https://shannon-explorer.somnia.network/address/${a}`, '_blank')
  }

  const copyPayLink = (identifier: string) => {
    const origin = typeof window !== 'undefined' ? window.location.origin : ''
    const link = `${origin}/pay?id=${encodeURIComponent(identifier)}`
    navigator.clipboard.writeText(link)
    toast.success('Pay link copied!')
  }

  // Initialize default share identifier
  if (selectedShareId === null && identifiers.length > 0) {
    const def = identifiers.find(i => i.isDefault) || identifiers[0]
    setSelectedShareId(def.id)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-gradient-to-br from-dark-800/60 to-dark-700/60 backdrop-blur-xl border-2 border-secondary-500/30 rounded-3xl p-8 shadow-2xl"
    >
      {/* Header */}
      <div className="text-center mb-12">
        <div className="w-20 h-20 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <User className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-4xl font-bold text-white mb-4">Your Profile</h3>
        <p className="text-xl text-gray-300">Manage your contact information</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white/10 rounded-2xl p-8 mb-8 border-2 border-white/20">
        {/* Avatar */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-3xl">
              {address ? address.slice(2, 4).toUpperCase() : 'A'}
            </span>
          </div>
          <h4 className="text-3xl font-bold text-white mb-2">Your Account</h4>
          {identifiers.length > 0 && (
            <p className="text-xl text-gray-300">You have {identifiers.length} contact methods</p>
          )}
        </div>

        {/* Wallet Address */}
        <div className="bg-gray-700/30 rounded-xl p-6 mb-6 border border-gray-600/30">
          <div className="text-center">
            <p className="text-lg text-gray-300 mb-4">Your Wallet Address</p>
            <div className="flex items-center justify-center space-x-4">
              <code className="text-lg text-white font-mono">
                {smartWalletAddress 
                  ? `${smartWalletAddress.slice(0, 10)}...${smartWalletAddress.slice(-10)}` 
                  : hasWallet === false 
                    ? 'No wallet yet'
                    : 'Loading...'}
              </code>
              <button
                onClick={() => copyToClipboard(smartWalletAddress || '', 'Wallet Address')}
                className="p-3 hover:bg-gray-600/50 rounded-xl"
                disabled={!smartWalletAddress}
                title="Copy address"
              >
                <Copy className="w-6 h-6 text-gray-400 hover:text-white transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-2xl font-bold text-white">Your Contact Methods</h4>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRegister}
            className="flex items-center space-x-3 px-6 py-3 bg-gradient-to-r from-secondary-600 to-secondary-700 hover:from-secondary-500 hover:to-secondary-600 text-white text-lg font-bold rounded-xl transition-all duration-200"
          >
            <Plus className="w-6 h-6" />
            <span>Add New</span>
          </motion.button>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <Loader2 className="w-12 h-12 text-secondary-400 animate-spin mx-auto mb-4" />
            <p className="text-xl text-gray-300">Loading your contacts...</p>
          </div>
        ) : identifiers.length === 0 ? (
          <div className="text-center py-12 bg-white/10 rounded-2xl border-2 border-dashed border-white/20">
            <User className="w-16 h-16 text-gray-600 mx-auto mb-6" />
            <h5 className="text-2xl font-bold text-gray-400 mb-4">No contact methods yet</h5>
            <p className="text-lg text-gray-500 mb-6">
              Add a phone number or username so people can send you money
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRegister}
              className="px-8 py-4 bg-gradient-to-r from-secondary-600 to-secondary-700 hover:from-secondary-500 hover:to-secondary-600 text-white text-xl font-bold rounded-xl transition-colors"
            >
              Add Contact Method
            </motion.button>
          </div>
        ) : (
          <div className="space-y-4">
            {identifiers.map((identifier, index) => (
              <motion.div
                key={identifier.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="group bg-white/10 hover:bg-white/20 border-2 border-white/20 hover:border-white/30 rounded-2xl p-6 transition-all duration-200"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                      identifier.type === 'phone' 
                        ? 'bg-primary-500/20 text-primary-400' 
                        : 'bg-accent-500/20 text-accent-400'
                    }`}>
                      {identifier.type === 'phone' ? (
                        <Smartphone className="w-8 h-8" />
                      ) : (
                        <User className="w-8 h-8" />
                      )}
                    </div>

                    <div>
                      <div className="flex items-center space-x-3 mb-2">
                        <span className="text-2xl font-bold text-white">
                          {identifier.identifier}
                        </span>
                        {identifier.verified && (
                          <CheckCircle className="w-6 h-6 text-gold-400" />
                        )}
                        {identifier.isDefault && (
                          <span className="px-3 py-1 bg-secondary-500/20 text-secondary-300 text-sm font-bold rounded-full border border-secondary-500/30">
                            Main
                          </span>
                        )}
                      </div>
                      <div className="flex items-center space-x-3 text-lg text-gray-300">
                        <span className="capitalize">{identifier.type}</span>
                        <span>•</span>
                        <span>Added {identifier.registeredAt.toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => copyToClipboard(identifier.identifier, 'Contact')}
                      className="p-3 hover:bg-gray-600/50 rounded-xl transition-colors"
                      title="Copy contact"
                    >
                      <Copy className="w-6 h-6 text-gray-400 hover:text-white" />
                    </button>
                    <button
                      onClick={() => copyPayLink(identifier.identifier)}
                      className="p-3 hover:bg-gray-600/50 rounded-xl transition-colors"
                      title="Copy pay link"
                    >
                      <ExternalLink className="w-6 h-6 text-gray-400 hover:text-white" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Share Pay Link */}
      {identifiers.length > 0 && (
        <div className="bg-white/10 rounded-2xl p-6 border-2 border-white/20 mb-8">
          <h5 className="text-2xl font-bold text-white text-center mb-6">Share Your Pay Link</h5>
          <div className="space-y-4">
            <div className="text-center">
              <label className="text-lg text-gray-300 mb-3 block">Choose Contact Method</label>
              <select
                value={selectedShareId || ''}
                onChange={(e) => setSelectedShareId(e.target.value)}
                className="bg-gray-700/50 border-2 border-gray-600 rounded-xl px-4 py-3 text-lg text-white text-center"
                title="Select contact method to share"
              >
                {identifiers.map(idf => (
                  <option key={idf.id} value={idf.id}>
                    {idf.identifier}
                  </option>
                ))}
              </select>
            </div>
            <div className="text-center">
              <label className="text-lg text-gray-300 mb-3 block">Your Pay Link</label>
              <div className="flex items-center space-x-3">
                <input
                  readOnly
                  value={`${typeof window !== 'undefined' ? window.location.origin : ''}/pay?id=${encodeURIComponent((identifiers.find(i => i.id === selectedShareId) || identifiers[0]).identifier)}`}
                  className="flex-1 bg-gray-700/50 border-2 border-gray-600 rounded-xl px-4 py-3 text-lg text-white font-mono"
                  title="Your payment link"
                />
                <button
                  onClick={() => copyPayLink((identifiers.find(i => i.id === selectedShareId) || identifiers[0]).identifier)}
                  className="px-6 py-3 bg-gradient-to-r from-secondary-600 to-secondary-700 hover:from-secondary-500 hover:to-secondary-600 border border-secondary-600 rounded-xl text-white text-lg font-bold"
                  title="Copy pay link"
                >
                  Copy
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Security Status */}
      <div className="bg-white/10 rounded-2xl p-6 border-2 border-white/20">
        <div className="flex items-center space-x-4 mb-6">
          <Shield className="w-8 h-8 text-gold-400" />
          <h5 className="text-2xl font-bold text-white">Account Security</h5>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-lg text-gray-300">Wallet Connected</span>
            <CheckCircle className="w-6 h-6 text-gold-400" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-lg text-gray-300">Phone Number Added</span>
            {identifiers.some(i => i.type === 'phone') ? (
              <CheckCircle className="w-6 h-6 text-gold-400" />
            ) : (
              <AlertCircle className="w-6 h-6 text-yellow-400" />
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}