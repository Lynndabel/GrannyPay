'use client'

import { motion } from 'framer-motion'
import { toast } from 'react-hot-toast'
import { 
  Send, 
  ArrowDownToLine, 
  ArrowUpFromLine, 
  Users, 
  Clock, 
  CreditCard,
  Smartphone,
  Zap
} from 'lucide-react'

interface QuickActionsProps {
  onSend: () => void
  onDeposit: () => void
  onWithdraw: () => void
  onBatch?: () => void
  onSchedule?: () => void
  onRequest?: () => void
}

const actions = [
  {
    id: 'send',
    title: 'Send Money',
    description: 'Send money using phone numbers',
    icon: Send,
    color: 'bg-gradient-to-r from-gold-600 to-gold-700 hover:from-gold-500 hover:to-gold-600',
    textColor: 'text-white'
  },
  {
    id: 'deposit',
    title: 'Add Money',
    description: 'Put money into your account',
    icon: ArrowDownToLine,
    color: 'bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-500 hover:to-primary-600',
    textColor: 'text-white'
  },
  {
    id: 'withdraw',
    title: 'Take Out Money',
    description: 'Move money to your bank',
    icon: ArrowUpFromLine,
    color: 'bg-gradient-to-r from-secondary-600 to-secondary-700 hover:from-secondary-500 hover:to-secondary-600',
    textColor: 'text-white'
  }
]

export function QuickActions({ onSend, onDeposit, onWithdraw, onBatch, onSchedule, onRequest }: QuickActionsProps) {

  const handleActionClick = (actionId: string) => {
    switch (actionId) {
      case 'send':
        onSend()
        break
      case 'deposit':
        onDeposit()
        break
      case 'withdraw':
        onWithdraw()
        break
      case 'batch':
        onBatch && onBatch()
        break
      case 'schedule':
        onSchedule && onSchedule()
        break
      case 'request':
        onRequest && onRequest()
        break
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="bg-gradient-to-br from-dark-800/60 to-dark-700/60 backdrop-blur-xl border-2 border-primary-500/30 rounded-3xl p-8 shadow-2xl"
    >
      {/* Header */}
      <div className="text-center mb-12">
        <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <Zap className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-4xl font-bold text-white mb-4">What would you like to do?</h3>
        <p className="text-xl text-gray-300">Choose an action below</p>
      </div>

      {/* Big Action Buttons */}
      <div className="space-y-6">
        {actions.map((action, index) => {
          const Icon = action.icon
          return (
            <motion.button
              key={action.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleActionClick(action.id)}
              className={`w-full p-8 ${action.color} ${action.textColor} text-2xl font-bold rounded-2xl transition-all duration-300 flex items-center justify-center space-x-4 shadow-lg`}
            >
              <Icon className="w-10 h-10" />
              <div className="text-left">
                <div className="text-2xl font-bold">{action.title}</div>
                <div className="text-lg opacity-90">{action.description}</div>
              </div>
            </motion.button>
          )
        })}
      </div>

      {/* Featured Action */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="mt-12 p-8 bg-gold-500/20 border-2 border-gold-500/30 rounded-2xl text-center"
      >
        <div className="w-16 h-16 bg-gradient-to-r from-gold-500 to-gold-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <Smartphone className="w-8 h-8 text-white" />
        </div>
        <h4 className="text-2xl font-bold text-white mb-4">Send Money with Phone Numbers</h4>
        <p className="text-lg text-gray-300 mb-6">
          The easiest way to send money - just use a phone number!
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onSend}
          className="px-8 py-4 bg-gradient-to-r from-gold-600 to-gold-700 hover:from-gold-500 hover:to-gold-600 text-white text-xl font-bold rounded-xl transition-all duration-200"
        >
          Try It Now
        </motion.button>
      </motion.div>
    </motion.div>
  )
}