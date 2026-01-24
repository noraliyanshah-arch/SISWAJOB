import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Wallet, 
  TrendingUp, 
  Package, 
  Star, 
  ChevronRight, 
  Clock,
  MapPin,
  AlertCircle
} from 'lucide-react'
import { useAuthStore } from '@/store'
import { 
  getOrdersByRunner, 
  getAvailableOrders, 
  getRunnerReviews,
  calculateRunnerRating 
} from '@/data/mockData'
import toast from 'react-hot-toast'
import type { Order } from '@/types'

export default function RunnerDashboard() {
  const { user } = useAuthStore()
  const [activeTab, setActiveTab] = useState<'available' | 'active'>('available')

  const myOrders = getOrdersByRunner(user?.id || 'runner-1')
  const availableOrders = getAvailableOrders()
  const activeOrders = myOrders.filter(o => !['completed', 'cancelled'].includes(o.status))
  const completedOrders = myOrders.filter(o => o.status === 'completed')
  const reviews = getRunnerReviews(user?.id || 'runner-1')
  const rating = calculateRunnerRating(user?.id || 'runner-1')

  // Calculate earnings
  const totalEarnings = completedOrders.reduce((sum, o) => sum + (o.total_amount - o.platform_fee), 0)

  const handleAcceptOrder = (_orderId: string) => {
    toast.success('Order accepted! Check your active orders.')
    // In real app, this would update the order in database
  }

  return (
    <div className="space-y-8">
      {/* Verification Warning */}
      {user?.verification_status === 'pending' && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-medium text-yellow-800">Verification Pending</h3>
            <p className="text-sm text-yellow-700 mt-1">
              Your account is being verified. You can browse available orders but cannot accept them until verified.
            </p>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="card p-3 sm:p-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0">
              <Wallet className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm text-gray-500">Wallet</div>
              <div className="font-semibold text-gray-900 text-sm sm:text-base truncate">
                RM {user?.wallet_balance?.toFixed(2) || '0.00'}
              </div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-gray-500">Earnings</div>
              <div className="font-semibold text-gray-900">RM {totalEarnings.toFixed(2)}</div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
              <Package className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-sm text-gray-500">Completed</div>
              <div className="font-semibold text-gray-900">{completedOrders.length}</div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
              <Star className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-sm text-gray-500">Rating</div>
              <div className="font-semibold text-gray-900">
                {rating > 0 ? `${rating.toFixed(1)} (${reviews.length})` : 'No reviews'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Orders Tabs */}
      <section>
        <div className="flex items-center gap-4 mb-4">
          <button
            onClick={() => setActiveTab('available')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'available'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Available ({availableOrders.length})
          </button>
          <button
            onClick={() => setActiveTab('active')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'active'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            My Active ({activeOrders.length})
          </button>
        </div>

        {activeTab === 'available' ? (
          <div className="space-y-3">
            {availableOrders.length === 0 ? (
              <div className="text-center py-12 card">
                <div className="text-4xl mb-4">📭</div>
                <p className="text-gray-500">No available orders right now</p>
                <p className="text-sm text-gray-400 mt-1">Check back later!</p>
              </div>
            ) : (
              availableOrders.map(order => (
                <AvailableOrderCard 
                  key={order.id} 
                  order={order} 
                  onAccept={handleAcceptOrder}
                  disabled={user?.verification_status !== 'verified'}
                />
              ))
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {activeOrders.length === 0 ? (
              <div className="text-center py-12 card">
                <div className="text-4xl mb-4">✨</div>
                <p className="text-gray-500">No active orders</p>
                <p className="text-sm text-gray-400 mt-1">Accept orders to get started!</p>
              </div>
            ) : (
              activeOrders.map(order => (
                <ActiveOrderCard key={order.id} order={order} />
              ))
            )}
          </div>
        )}
      </section>

      {/* Quick Actions */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-4">
          <Link to="/services" className="card hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Package className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Manage Services</div>
                <div className="text-sm text-gray-500">Edit your listings</div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 ml-auto" />
            </div>
          </Link>
          <Link to="/wallet" className="card hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Wallet className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">Withdraw</div>
                <div className="text-sm text-gray-500">Transfer earnings</div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 ml-auto" />
            </div>
          </Link>
        </div>
      </section>
    </div>
  )
}

function AvailableOrderCard({ 
  order, 
  onAccept,
  disabled 
}: { 
  order: Order
  onAccept: (id: string) => void
  disabled: boolean
}) {
  const timeAgo = getTimeAgo(order.created_at)

  return (
    <div className="card">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="badge badge-info">{order.service?.category}</span>
            <span className="text-sm text-gray-500 flex items-center gap-1">
              <Clock className="w-3 h-3" /> {timeAgo}
            </span>
          </div>
          <h3 className="font-medium text-gray-900">{order.service?.title}</h3>
          <div className="mt-2 space-y-1 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
              <span><strong>From:</strong> {order.pickup_location}</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
              <span><strong>To:</strong> {order.delivery_location}</span>
            </div>
          </div>
          {order.notes && (
            <p className="mt-2 text-sm text-gray-500 bg-gray-50 p-2 rounded-lg">
              📝 {order.notes}
            </p>
          )}
        </div>
        <div className="text-right">
          <div className="text-lg font-semibold text-primary-600">
            RM {order.total_amount.toFixed(2)}
          </div>
          <div className="text-xs text-gray-500">
            Earn RM {(order.total_amount - order.platform_fee).toFixed(2)}
          </div>
          <button
            onClick={() => onAccept(order.id)}
            disabled={disabled}
            className="btn-primary mt-3 text-sm"
          >
            Accept Order
          </button>
        </div>
      </div>
    </div>
  )
}

function ActiveOrderCard({ order }: { order: Order }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted':
        return 'bg-blue-100 text-blue-800'
      case 'picked_up':
        return 'bg-purple-100 text-purple-800'
      case 'on_the_way':
        return 'bg-orange-100 text-orange-800'
      case 'delivered':
        return 'bg-green-100 text-green-800'
      case 'disputed':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <Link to={`/orders/${order.id}`} className="card hover:shadow-md transition-shadow block">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`badge ${getStatusColor(order.status)}`}>
              {order.status.replace(/_/g, ' ')}
            </span>
          </div>
          <h3 className="font-medium text-gray-900">{order.service?.title}</h3>
          <div className="mt-2 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary-400" />
              <span>{order.delivery_location}</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="font-semibold text-gray-900">
            RM {order.total_amount.toFixed(2)}
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 ml-auto mt-2" />
        </div>
      </div>
    </Link>
  )
}

function getTimeAgo(dateString: string): string {
  const now = new Date()
  const date = new Date(dateString)
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (seconds < 60) return 'Just now'
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
  return `${Math.floor(seconds / 86400)}d ago`
}
