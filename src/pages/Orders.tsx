import { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  ChevronRight,
  Filter,
  Package
} from 'lucide-react'
import { useAuthStore } from '@/store'
import { getOrdersByCustomer, getOrdersByRunner } from '@/data/mockData'
import type { Order, OrderStatus } from '@/types'

export default function Orders() {
  const { user } = useAuthStore()
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all')

  // Get orders based on user role
  const orders = user?.role === 'runner' 
    ? getOrdersByRunner(user?.id || 'runner-1')
    : getOrdersByCustomer(user?.id || 'demo-customer-1')

  const filteredOrders = statusFilter === 'all' 
    ? orders 
    : orders.filter(o => o.status === statusFilter)

  const statusOptions: { value: OrderStatus | 'all', label: string }[] = [
    { value: 'all', label: 'All Orders' },
    { value: 'placed', label: 'Pending' },
    { value: 'accepted', label: 'Accepted' },
    { value: 'on_the_way', label: 'On The Way' },
    { value: 'completed', label: 'Completed' },
    { value: 'disputed', label: 'Disputed' },
    { value: 'cancelled', label: 'Cancelled' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {user?.role === 'runner' ? 'My Orders' : 'Order History'}
          </h1>
          <p className="text-gray-600 mt-1">
            {filteredOrders.length} order{filteredOrders.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        <Filter className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 shrink-0" />
        {statusOptions.map(option => (
          <button
            key={option.value}
            onClick={() => setStatusFilter(option.value)}
            className={`px-2.5 sm:px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors shrink-0 ${
              statusFilter === option.value
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-12 card">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No orders found</h3>
          <p className="text-gray-500 mt-1">
            {statusFilter === 'all' 
              ? "You haven't made any orders yet"
              : `No ${statusFilter.replace(/_/g, ' ')} orders`}
          </p>
          {user?.role === 'customer' && (
            <Link to="/dashboard" className="btn-primary mt-4 inline-block">
              Browse Services
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => (
            <OrderCard key={order.id} order={order} userRole={user?.role || 'customer'} />
          ))}
        </div>
      )}
    </div>
  )
}

function OrderCard({ order, userRole }: { order: Order, userRole: string }) {
  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      case 'disputed':
        return 'bg-red-100 text-red-800'
      case 'on_the_way':
      case 'picked_up':
        return 'bg-blue-100 text-blue-800'
      case 'delivered':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-yellow-100 text-yellow-800'
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-MY', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <Link to={`/orders/${order.id}`} className="card block hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-2xl shrink-0">
          {order.service?.category === 'pickup' ? '🛒' : order.service?.category === 'delivery' ? '📦' : '💼'}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-medium text-gray-900">{order.service?.title || 'Service Order'}</h3>
            <span className={`badge ${getStatusColor(order.status)}`}>
              {order.status.replace(/_/g, ' ')}
            </span>
          </div>
          
          <div className="mt-2 text-sm text-gray-600 space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-gray-400">From:</span>
              <span className="truncate">{order.pickup_location}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-400">To:</span>
              <span className="truncate">{order.delivery_location}</span>
            </div>
          </div>

          {order.notes && (
            <p className="mt-2 text-sm text-gray-500 bg-gray-50 p-2 rounded-lg truncate">
              {order.notes}
            </p>
          )}

          <div className="mt-3 flex items-center justify-between text-sm">
            <span className="text-gray-500">{formatDate(order.created_at)}</span>
            {userRole === 'runner' && order.runner_id && (
              <span className={`badge ${order.payment_status === 'released' ? 'badge-success' : 'badge-pending'}`}>
                {order.payment_status === 'released' ? 'Paid' : 'Payment Held'}
              </span>
            )}
          </div>
        </div>

        <div className="text-right shrink-0">
          <div className="text-lg font-semibold text-gray-900">
            RM {order.total_amount.toFixed(2)}
          </div>
          <ChevronRight className="w-5 h-5 text-gray-400 ml-auto mt-2" />
        </div>
      </div>
    </Link>
  )
}
