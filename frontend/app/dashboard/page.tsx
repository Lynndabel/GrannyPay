'use client'

import { useAccount } from 'wagmi'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Wallet, 
  Send, 
  Download, 
  History, 
  User, 
  Plus,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Home,
  CreditCard,
  Users
} from 'lucide-react'
import { WalletOverview } from './WalletOverview'
import { QuickActions } from './QuickActions'
import { TransactionHistory } from './TransactionHistory'
import { UserProfile } from './UserProfile'
import { DepositModal } from './Deposite'
import { SendPaymentModal } from './SendPaymentModal'
import { WithdrawModal } from './WithdrawModal'
import { RegisterIdentifierModal } from './RegisterIdentifierModal'

export default function DashboardPage() {
  const { isConnected } = useAccount()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  
  // Sidebar state
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeSection, setActiveSection] = useState('overview')
  
  // Modal states
  const [showDepositModal, setShowDepositModal] = useState(false)
  const [showSendModal, setShowSendModal] = useState(false)
  const [showWithdrawModal, setShowWithdrawModal] = useState(false)
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  const [showBatchModal, setShowBatchModal] = useState(false)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [showRequestModal, setShowRequestModal] = useState(false)
  
  // Navigation items
  const navigationItems = [
    { id: 'overview', label: 'Overview', icon: Home, component: WalletOverview },
    { id: 'identifier', label: 'Add Identifier', icon: Users, action: () => setShowRegisterModal(true) },
    { id: 'send', label: 'Send Money', icon: Send, action: () => setShowSendModal(true) },
    { id: 'receive', label: 'Receive Money', icon: Download, action: () => setShowDepositModal(true) },
    { id: 'transactions', label: 'Transaction History', icon: History, component: TransactionHistory },
    { id: 'profile', label: 'Profile', icon: User, component: UserProfile },
    { id: 'batch', label: 'Batch Payments', icon: CreditCard, action: () => setShowBatchModal(true) },
 
  ]

  // Modal handlers
  const handleDeposit = () => setShowDepositModal(true)
  const handleSend = () => setShowSendModal(true)
  const handleWithdraw = () => setShowWithdrawModal(true)
  const handleRegister = () => setShowRegisterModal(true)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted && !isConnected) {
      router.push('/')
    }
  }, [mounted, isConnected, router])

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500 mx-auto"></div>
          <p className="text-gray-300 mt-4">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">
            Please connect your wallet
          </h1>
          <p className="text-gray-300">
            You need to connect your wallet to access the dashboard.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900 flex">
      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 80 }}
        className="bg-dark-800/60 backdrop-blur-xl border-r border-dark-600/30 flex flex-col"
      >
        {/* Sidebar Header */}
        <div className="p-6 border-b border-dark-600/30">
          <div className="flex items-center justify-between">
            {sidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center space-x-3"
              >
                <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                  <Wallet className="w-6 h-6 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">EaziPay</h2>
              </motion.div>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-dark-700/50 rounded-lg transition-colors"
            >
              {sidebarOpen ? (
                <ChevronLeft className="w-5 h-5 text-gray-400" />
              ) : (
                <ChevronRight className="w-5 h-5 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          {navigationItems.map((item) => {
            const Icon = item.icon
            const isActive = activeSection === item.id
            
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.action) {
                    item.action()
                  } else {
                    setActiveSection(item.id)
                  }
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-500/20 text-primary-400 border border-primary-500/30'
                    : 'text-gray-400 hover:text-white hover:bg-dark-700/50'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {sidebarOpen && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="font-medium"
                  >
                    {item.label}
                  </motion.span>
                )}
              </button>
            )
          })}
        </nav>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-dark-600/30">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">
                {navigationItems.find(item => item.id === activeSection)?.label || 'Dashboard'}
              </h1>
              <p className="text-gray-300 mt-1">
                {activeSection === 'overview' && 'Manage your smart wallet and transactions'}
                {activeSection === 'identifier' && 'Manage your contacts and identifiers'}
                {activeSection === 'send' && 'Send money to anyone with phone numbers'}
                {activeSection === 'receive' && 'Receive money and manage deposits'}
                {activeSection === 'transactions' && 'View your transaction history'}
                {activeSection === 'profile' && 'Manage your profile and settings'}
                {activeSection === 'batch' && 'Send multiple payments at once'}
              </p>
            </div>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 hover:bg-dark-700/50 rounded-lg transition-colors"
              aria-label="Toggle sidebar"
            >
              <Menu className="w-6 h-6 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 overflow-auto">
          <AnimatePresence mode="wait">
            {activeSection === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <WalletOverview onDeposit={handleDeposit} />
                <QuickActions 
                  onSend={handleSend}
                  onDeposit={handleDeposit}
                  onWithdraw={handleWithdraw}
                  onBatch={() => setShowBatchModal(true)}
                  onSchedule={() => setShowScheduleModal(true)}
                  onRequest={() => setShowRequestModal(true)}
                />
              </motion.div>
            )}
            
            {activeSection === 'transactions' && (
              <motion.div
                key="transactions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <TransactionHistory />
              </motion.div>
            )}
            
            {activeSection === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <UserProfile onRegister={handleRegister} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Modals */}
        {showDepositModal && (
          <DepositModal onClose={() => setShowDepositModal(false)} />
        )}
        {showSendModal && (
          <SendPaymentModal 
           // isOpen={showSendModal}
            onClose={() => setShowSendModal(false)}
          />
        )}
        {showWithdrawModal && (
          <WithdrawModal 
          //  isOpen={showWithdrawModal}
            onClose={() => setShowWithdrawModal(false)}
          />
        )}
        {showBatchModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-dark-800 border border-dark-600 rounded-2xl p-6 text-white">
              <p>Batch Payment coming soon (wired to PaymentProcessor).</p>
              <button className="mt-4 px-4 py-2 bg-dark-600 rounded" onClick={() => setShowBatchModal(false)}>Close</button>
            </div>
          </div>
        )}
        {showScheduleModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-dark-800 border border-dark-600 rounded-2xl p-6 text-white">
              <p>Schedule Payment coming soon (wired to PaymentProcessor).</p>
              <button className="mt-4 px-4 py-2 bg-dark-600 rounded" onClick={() => setShowScheduleModal(false)}>Close</button>
            </div>
          </div>
        )}
        {showRequestModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="bg-dark-800 border border-dark-600 rounded-2xl p-6 text-white">
              <p>Request Payment coming soon (wired to PaymentProcessor).</p>
              <button className="mt-4 px-4 py-2 bg-dark-600 rounded" onClick={() => setShowRequestModal(false)}>Close</button>
            </div>
          </div>
        )}
        {showRegisterModal && (
          <RegisterIdentifierModal 
        //    isOpen={showRegisterModal}
            onClose={() => setShowRegisterModal(false)}
          />
        )}
    </div>
  )
}
