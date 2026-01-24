import { useState } from 'react'
import { 
  Wallet as WalletIcon, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Clock,
  TrendingUp,
  CreditCard,
  Building
} from 'lucide-react'
import { useAuthStore } from '@/store'
import toast from 'react-hot-toast'

interface Transaction {
  id: string
  type: 'earning' | 'withdrawal' | 'refund'
  amount: number
  description: string
  date: string
  status: 'completed' | 'pending'
}

const mockTransactions: Transaction[] = [
  {
    id: '1',
    type: 'earning',
    amount: 14.50,
    description: 'Order #ABC123 - Cafe Food Pickup',
    date: '2024-01-18T12:45:00Z',
    status: 'completed',
  },
  {
    id: '2',
    type: 'earning',
    amount: 7.50,
    description: 'Order #DEF456 - KK Mart Run',
    date: '2024-01-17T15:30:00Z',
    status: 'completed',
  },
  {
    id: '3',
    type: 'withdrawal',
    amount: 50.00,
    description: 'Bank Transfer to Maybank ***4521',
    date: '2024-01-15T10:00:00Z',
    status: 'completed',
  },
  {
    id: '4',
    type: 'earning',
    amount: 5.50,
    description: 'Order #GHI789 - Document Printing',
    date: '2024-01-14T14:20:00Z',
    status: 'completed',
  },
]

export default function Wallet() {
  const { user } = useAuthStore()
  const [showWithdrawModal, setShowWithdrawModal] = useState(false)

  const totalEarnings = mockTransactions
    .filter(t => t.type === 'earning' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalWithdrawn = mockTransactions
    .filter(t => t.type === 'withdrawal' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0)

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900">Wallet</h1>

      {/* Balance Card */}
      <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-xl sm:rounded-2xl p-4 sm:p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0">
            <WalletIcon className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div className="min-w-0">
            <div className="text-primary-100 text-xs sm:text-sm">Available Balance</div>
            <div className="text-2xl sm:text-3xl font-bold truncate">
              RM {user?.wallet_balance?.toFixed(2) || '0.00'}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-4 sm:mt-6">
          <div className="bg-white/10 rounded-xl p-3">
            <div className="flex items-center gap-2 text-primary-100 text-sm">
              <TrendingUp className="w-4 h-4" />
              Total Earned
            </div>
            <div className="text-xl font-semibold mt-1">
              RM {totalEarnings.toFixed(2)}
            </div>
          </div>
          <div className="bg-white/10 rounded-xl p-3">
            <div className="flex items-center gap-2 text-primary-100 text-sm">
              <ArrowUpRight className="w-4 h-4" />
              Withdrawn
            </div>
            <div className="text-xl font-semibold mt-1">
              RM {totalWithdrawn.toFixed(2)}
            </div>
          </div>
        </div>

        <button 
          onClick={() => setShowWithdrawModal(true)}
          className="w-full mt-6 bg-white text-primary-600 font-semibold py-3 rounded-xl hover:bg-primary-50 transition-colors"
        >
          Withdraw Funds
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <ArrowDownLeft className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-sm text-gray-500">This Month</div>
              <div className="font-semibold text-gray-900">RM 27.50</div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-gray-500">Pending</div>
              <div className="font-semibold text-gray-900">RM 12.00</div>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction History */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Transaction History</h2>
        
        {mockTransactions.length === 0 ? (
          <div className="text-center py-8">
            <WalletIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No transactions yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {mockTransactions.map(transaction => (
              <TransactionItem key={transaction.id} transaction={transaction} />
            ))}
          </div>
        )}
      </div>

      {/* Withdraw Modal */}
      {showWithdrawModal && (
        <WithdrawModal 
          balance={user?.wallet_balance || 0}
          onClose={() => setShowWithdrawModal(false)} 
        />
      )}
    </div>
  )
}

function TransactionItem({ transaction }: { transaction: Transaction }) {
  const isEarning = transaction.type === 'earning'
  const isRefund = transaction.type === 'refund'
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-MY', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
        isEarning || isRefund ? 'bg-green-100' : 'bg-red-100'
      }`}>
        {isEarning || isRefund ? (
          <ArrowDownLeft className={`w-5 h-5 ${isEarning ? 'text-green-600' : 'text-blue-600'}`} />
        ) : (
          <ArrowUpRight className="w-5 h-5 text-red-600" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-medium text-gray-900 truncate">{transaction.description}</div>
        <div className="text-sm text-gray-500">{formatDate(transaction.date)}</div>
      </div>
      <div className="text-right">
        <div className={`font-semibold ${
          isEarning || isRefund ? 'text-green-600' : 'text-red-600'
        }`}>
          {isEarning || isRefund ? '+' : '-'}RM {transaction.amount.toFixed(2)}
        </div>
        <div className={`text-xs ${
          transaction.status === 'completed' ? 'text-gray-500' : 'text-yellow-600'
        }`}>
          {transaction.status === 'completed' ? 'Completed' : 'Pending'}
        </div>
      </div>
    </div>
  )
}

function WithdrawModal({ balance, onClose }: { balance: number, onClose: () => void }) {
  const [amount, setAmount] = useState('')
  const [bankAccount, setBankAccount] = useState('')
  const [bankName, setBankName] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const withdrawAmount = parseFloat(amount)
    if (withdrawAmount > balance) {
      toast.error('Insufficient balance')
      return
    }
    if (withdrawAmount < 10) {
      toast.error('Minimum withdrawal is RM 10.00')
      return
    }

    setIsLoading(true)
    setTimeout(() => {
      toast.success('Withdrawal request submitted!')
      onClose()
    }, 1000)
  }

  const quickAmounts = [20, 50, 100]

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-3 sm:p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 max-w-md w-full my-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Withdraw Funds</h2>
        
        <div className="bg-primary-50 rounded-xl p-4 mb-6">
          <div className="text-sm text-primary-600">Available Balance</div>
          <div className="text-2xl font-bold text-primary-700">
            RM {balance.toFixed(2)}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Amount (RM)
            </label>
            <input
              type="number"
              step="0.01"
              min="10"
              max={balance}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="input-field"
              placeholder="0.00"
              required
            />
            <div className="flex gap-2 mt-2">
              {quickAmounts.map(amt => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setAmount(amt.toString())}
                  disabled={amt > balance}
                  className="flex-1 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  RM {amt}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Building className="w-4 h-4 inline mr-1" />
              Bank Name
            </label>
            <select
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              className="input-field"
              required
            >
              <option value="">Select Bank</option>
              <option value="maybank">Maybank</option>
              <option value="cimb">CIMB Bank</option>
              <option value="rhb">RHB Bank</option>
              <option value="publicbank">Public Bank</option>
              <option value="hongLeong">Hong Leong Bank</option>
              <option value="ambank">AmBank</option>
              <option value="bankislam">Bank Islam</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <CreditCard className="w-4 h-4 inline mr-1" />
              Bank Account Number
            </label>
            <input
              type="text"
              value={bankAccount}
              onChange={(e) => setBankAccount(e.target.value)}
              className="input-field"
              placeholder="Enter account number"
              required
            />
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 text-sm text-yellow-800">
            Withdrawals are processed within 1-3 business days. Minimum withdrawal: RM 10.00
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={isLoading} className="btn-primary flex-1">
              {isLoading ? 'Processing...' : 'Withdraw'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
