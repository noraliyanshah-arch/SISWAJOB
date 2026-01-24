import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  CheckCircle, 
  Phone, 
  MessageCircle,
  AlertTriangle,
  Star,
  Truck,
  Package,
  User
} from 'lucide-react'
import { useAuthStore } from '@/store'
import { mockOrders } from '@/data/mockData'
import toast from 'react-hot-toast'
import type { OrderStatus } from '@/types'

export default function OrderDetail() {
  const { orderId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuthStore()
  
  const order = mockOrders.find(o => o.id === orderId)
  const [showReportModal, setShowReportModal] = useState(false)
  const [showReviewModal, setShowReviewModal] = useState(false)

  if (!order) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-gray-900">Order not found</h2>
        <button onClick={() => navigate('/orders')} className="btn-primary mt-4">
          Back to Orders
        </button>
      </div>
    )
  }

  const isRunner = user?.role === 'runner'
  const isCustomer = user?.role === 'customer'

  const handleUpdateStatus = (newStatus: OrderStatus) => {
    toast.success(`Order status updated to ${newStatus.replace(/_/g, ' ')}`)
  }

  const statusSteps = [
    { status: 'placed', label: 'Order Placed', icon: Clock },
    { status: 'accepted', label: 'Accepted', icon: CheckCircle },
    { status: 'picked_up', label: 'Picked Up', icon: Package },
    { status: 'on_the_way', label: 'On The Way', icon: Truck },
    { status: 'delivered', label: 'Delivered', icon: MapPin },
    { status: 'completed', label: 'Completed', icon: CheckCircle },
  ]

  const getCurrentStepIndex = () => {
    return statusSteps.findIndex(s => s.status === order.status)
  }

  const getNextStatus = (): OrderStatus | null => {
    const currentIndex = getCurrentStepIndex()
    if (currentIndex < statusSteps.length - 1 && !['completed', 'cancelled', 'disputed'].includes(order.status)) {
      return statusSteps[currentIndex + 1].status as OrderStatus
    }
    return null
  }

  return (
    <div className="space-y-4 sm:space-y-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 sm:gap-4">
        <button onClick={() => navigate('/orders')} className="p-2 hover:bg-gray-100 rounded-lg shrink-0">
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
        <div className="min-w-0">
          <h1 className="text-lg sm:text-xl font-bold text-gray-900 truncate">Order Details</h1>
          <p className="text-xs sm:text-sm text-gray-500">#{order.id.slice(-8)}</p>
        </div>
      </div>

      {/* Status Progress */}
      {!['cancelled', 'disputed'].includes(order.status) && (
        <div className="card">
          <h2 className="font-semibold text-gray-900 mb-4">Order Status</h2>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200" />
            {statusSteps.map((step, index) => {
              const isCompleted = index <= getCurrentStepIndex()
              const isCurrent = step.status === order.status
              return (
                <div key={step.status} className="relative flex items-center gap-4 pb-6 last:pb-0">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${
                    isCompleted ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-400'
                  }`}>
                    <step.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <div className={`font-medium ${isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>
                      {step.label}
                    </div>
                    {isCurrent && (
                      <div className="text-sm text-primary-600">Current Status</div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Disputed Status */}
      {order.status === 'disputed' && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center gap-2 text-red-800 font-medium">
            <AlertTriangle className="w-5 h-5" />
            Order Disputed
          </div>
          <p className="text-sm text-red-700 mt-1">
            This order is under review. Payment is held until resolved by admin.
          </p>
        </div>
      )}

      {/* Service Details */}
      <div className="card">
        <h2 className="font-semibold text-gray-900 mb-4">Service Details</h2>
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-2xl">
            {order.service?.category === 'pickup' ? '🛒' : order.service?.category === 'delivery' ? '📦' : '💼'}
          </div>
          <div>
            <h3 className="font-medium text-gray-900">{order.service?.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{order.service?.description}</p>
          </div>
        </div>
      </div>

      {/* Locations */}
      <div className="card">
        <h2 className="font-semibold text-gray-900 mb-4">Locations</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
              <MapPin className="w-4 h-4 text-gray-500" />
            </div>
            <div>
              <div className="text-sm text-gray-500">Pickup</div>
              <div className="font-medium">{order.pickup_location}</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary-600" />
            </div>
            <div>
              <div className="text-sm text-gray-500">Delivery</div>
              <div className="font-medium">{order.delivery_location}</div>
            </div>
          </div>
        </div>
        {order.notes && (
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <div className="text-sm text-gray-500 mb-1">Notes</div>
            <p className="text-gray-700">{order.notes}</p>
          </div>
        )}
      </div>

      {/* Talent/Customer Info */}
      <div className="card">
        <h2 className="font-semibold text-gray-900 mb-4">
          {isRunner ? 'Customer' : 'Talent'}
        </h2>
        {order.runner_id || isRunner ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-gray-500" />
              </div>
              <div>
                <div className="font-medium text-gray-900">
                  {isRunner ? 'Customer Name' : order.runner?.full_name || 'Waiting for talent...'}
                </div>
                {order.runner_id && (
                  <div className="text-sm text-gray-500">
                    {isRunner ? 'AI220001' : order.runner?.matric_number}
                  </div>
                )}
              </div>
            </div>
            {order.runner_id && order.status !== 'completed' && order.status !== 'cancelled' && (
              <div className="flex gap-2">
                <button className="p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200">
                  <Phone className="w-5 h-5" />
                </button>
                <button className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200">
                  <MessageCircle className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-4 text-gray-500">
            Waiting for a talent to accept the order...
          </div>
        )}
      </div>

      {/* Payment */}
      <div className="card">
        <h2 className="font-semibold text-gray-900 mb-4">Payment</h2>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Service Fee</span>
            <span>RM {(order.total_amount - order.platform_fee).toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Platform Fee</span>
            <span>RM {order.platform_fee.toFixed(2)}</span>
          </div>
          <div className="border-t pt-2 flex justify-between font-semibold">
            <span>Total</span>
            <span>RM {order.total_amount.toFixed(2)}</span>
          </div>
        </div>
        <div className={`mt-4 p-3 rounded-lg text-sm ${
          order.payment_status === 'released' 
            ? 'bg-green-50 text-green-700' 
            : order.payment_status === 'refunded'
            ? 'bg-red-50 text-red-700'
            : 'bg-yellow-50 text-yellow-700'
        }`}>
          {order.payment_status === 'released' && '✓ Payment released to talent'}
          {order.payment_status === 'refunded' && '↩ Payment refunded to customer'}
          {order.payment_status === 'held' && '🔒 Payment held in escrow'}
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        {/* Talent Actions */}
        {isRunner && getNextStatus() && (
          <button
            onClick={() => handleUpdateStatus(getNextStatus()!)}
            className="btn-primary w-full"
          >
            Mark as {getNextStatus()?.replace(/_/g, ' ')}
          </button>
        )}

        {/* Customer Actions */}
        {isCustomer && order.status === 'delivered' && (
          <button
            onClick={() => handleUpdateStatus('completed')}
            className="btn-success w-full"
          >
            <CheckCircle className="w-5 h-5 mr-2 inline" />
            Confirm Receipt
          </button>
        )}

        {isCustomer && order.status === 'completed' && (
          <button
            onClick={() => setShowReviewModal(true)}
            className="btn-primary w-full"
          >
            <Star className="w-5 h-5 mr-2 inline" />
            Leave a Review
          </button>
        )}

        {isCustomer && !['completed', 'cancelled', 'disputed'].includes(order.status) && (
          <button
            onClick={() => setShowReportModal(true)}
            className="btn-danger w-full"
          >
            <AlertTriangle className="w-5 h-5 mr-2 inline" />
            Report Issue
          </button>
        )}
      </div>

      {/* Report Modal */}
      {showReportModal && (
        <ReportModal 
          orderId={order.id} 
          onClose={() => setShowReportModal(false)} 
        />
      )}

      {/* Review Modal */}
      {showReviewModal && (
        <ReviewModal 
          orderId={order.id}
          runnerId={order.runner_id!}
          onClose={() => setShowReviewModal(false)} 
        />
      )}
    </div>
  )
}

function ReportModal({ onClose }: { orderId: string, onClose: () => void }) {
  const [reason, setReason] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      toast.success('Issue reported. Our team will review it shortly.')
      onClose()
    }, 1000)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Report Issue</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              What happened?
            </label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="input-field min-h-[120px]"
              placeholder="Describe the issue in detail..."
              required
            />
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={isLoading} className="btn-danger flex-1">
              {isLoading ? 'Submitting...' : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function ReviewModal({ onClose }: { orderId: string, runnerId: string, onClose: () => void }) {
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setTimeout(() => {
      toast.success('Review submitted. Thank you!')
      onClose()
    }, 1000)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-3 sm:p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 max-w-md w-full my-auto">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Leave a Review</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating
            </label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1"
                >
                  <Star 
                    className={`w-8 h-8 ${
                      star <= rating 
                        ? 'text-yellow-400 fill-yellow-400' 
                        : 'text-gray-300'
                    }`} 
                  />
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Comment (optional)
            </label>
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="input-field min-h-[100px]"
              placeholder="Share your experience..."
            />
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={onClose} className="btn-secondary flex-1">
              Cancel
            </button>
            <button type="submit" disabled={isLoading} className="btn-primary flex-1">
              {isLoading ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
