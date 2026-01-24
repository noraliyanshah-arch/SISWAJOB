import { useState } from 'react'
import { 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  User,
  MapPin,
  DollarSign,
  MessageSquare,
  ArrowRight
} from 'lucide-react'
import { mockDisputes, mockOrders } from '@/data/mockData'
import toast from 'react-hot-toast'
import type { Dispute, DisputeStatus } from '@/types'

export default function AdminDisputes() {
  const [statusFilter, setStatusFilter] = useState<DisputeStatus | 'all'>('all')
  const [selectedDispute, setSelectedDispute] = useState<Dispute | null>(null)

  const filteredDisputes = mockDisputes.filter(d => 
    statusFilter === 'all' || d.status === statusFilter
  )

  const handleResolve = (_disputeId: string, decision: 'refund' | 'release') => {
    const message = decision === 'refund' 
      ? 'Refund issued to customer'
      : 'Payment released to talent'
    toast.success(message)
    setSelectedDispute(null)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dispute Resolution</h1>
        <p className="text-gray-600 mt-1">Review and resolve order disputes</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <div className="text-sm text-gray-500">Open</div>
              <div className="text-2xl font-bold text-gray-900">
                {mockDisputes.filter(d => d.status === 'open').length}
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-sm text-gray-500">Resolved</div>
              <div className="text-2xl font-bold text-gray-900">
                {mockDisputes.filter(d => d.status === 'resolved').length}
              </div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-gray-500">Amount Held</div>
              <div className="text-2xl font-bold text-gray-900">RM 8.00</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2">
        {(['all', 'open', 'resolved'] as const).map(status => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              statusFilter === status
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {status === 'all' ? 'All Disputes' : status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Disputes List */}
      {filteredDisputes.length === 0 ? (
        <div className="text-center py-12 card">
          <CheckCircle className="w-16 h-16 text-green-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No disputes found</h3>
          <p className="text-gray-500 mt-1">
            {statusFilter === 'open' 
              ? 'All disputes have been resolved!' 
              : 'No disputes match the selected filter'}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredDisputes.map(dispute => {
            const order = mockOrders.find(o => o.id === dispute.order_id)
            return (
              <div key={dispute.id} className="card">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`badge ${
                        dispute.status === 'open' ? 'badge-danger' : 'badge-success'
                      }`}>
                        {dispute.status === 'open' ? 'Open' : 'Resolved'}
                      </span>
                      <span className="text-sm text-gray-500">
                        {new Date(dispute.created_at).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <p className="text-gray-900 font-medium mb-2">
                      {dispute.reason}
                    </p>

                    {order && (
                      <div className="bg-gray-50 rounded-lg p-3 mt-3">
                        <div className="text-sm text-gray-600">
                          <strong>Order:</strong> #{order.id.slice(-6)} - {order.service?.title}
                        </div>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {order.delivery_location}
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-4 h-4" />
                            RM {order.total_amount.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedDispute(dispute)}
                      className="btn-primary"
                    >
                      {dispute.status === 'open' ? 'Resolve' : 'View Details'}
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Resolution Modal */}
      {selectedDispute && (
        <ResolveModal 
          dispute={selectedDispute}
          onClose={() => setSelectedDispute(null)}
          onResolve={handleResolve}
        />
      )}
    </div>
  )
}

function ResolveModal({ 
  dispute, 
  onClose, 
  onResolve 
}: { 
  dispute: Dispute
  onClose: () => void
  onResolve: (id: string, decision: 'refund' | 'release') => void
}) {
  const [decision, setDecision] = useState<'refund' | 'release' | null>(null)
  const [notes, setNotes] = useState('')
  
  const order = mockOrders.find(o => o.id === dispute.order_id)

  const handleSubmit = () => {
    if (!decision) {
      toast.error('Please select a resolution')
      return
    }
    onResolve(dispute.id, decision)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-3 sm:p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto my-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Resolve Dispute</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <XCircle className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Dispute Details */}
          <div className="bg-red-50 border border-red-200 rounded-xl p-4">
            <div className="flex items-center gap-2 text-red-800 font-medium mb-2">
              <AlertTriangle className="w-5 h-5" />
              Dispute Reason
            </div>
            <p className="text-red-700">{dispute.reason}</p>
            <div className="text-sm text-red-600 mt-2">
              Reported on {new Date(dispute.created_at).toLocaleDateString()}
            </div>
          </div>

          {/* Order Details */}
          {order && (
            <div className="card border border-gray-200">
              <h3 className="font-medium text-gray-900 mb-3">Order Information</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Order ID</span>
                  <div className="font-medium">#{order.id.slice(-8)}</div>
                </div>
                <div>
                  <span className="text-gray-500">Service</span>
                  <div className="font-medium">{order.service?.title}</div>
                </div>
                <div>
                  <span className="text-gray-500">Amount</span>
                  <div className="font-medium text-primary-600">
                    RM {order.total_amount.toFixed(2)}
                  </div>
                </div>
                <div>
                  <span className="text-gray-500">Status</span>
                  <div className="font-medium capitalize">{order.status}</div>
                </div>
                <div className="col-span-2">
                  <span className="text-gray-500">Delivery Location</span>
                  <div className="font-medium">{order.delivery_location}</div>
                </div>
              </div>
            </div>
          )}

          {/* Parties Involved */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 rounded-xl">
              <div className="text-sm text-gray-500 mb-2">Customer</div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <div className="font-medium">Customer Name</div>
                  <div className="text-sm text-gray-500">AI220001</div>
                </div>
              </div>
            </div>
            <div className="p-4 bg-gray-50 rounded-xl">
              <div className="text-sm text-gray-500 mb-2">Talent</div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <div className="font-medium">{order?.runner?.full_name || 'Talent'}</div>
                  <div className="text-sm text-gray-500">{order?.runner?.matric_number}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Decision */}
          {dispute.status === 'open' && (
            <>
              <div>
                <h3 className="font-medium text-gray-900 mb-3">Resolution Decision</h3>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => setDecision('refund')}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      decision === 'refund'
                        ? 'border-red-500 bg-red-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-red-600 font-medium">
                      <ArrowRight className="w-5 h-5 rotate-180" />
                      Refund Customer
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Return RM {order?.total_amount.toFixed(2)} to customer
                    </p>
                  </button>
                  <button
                    onClick={() => setDecision('release')}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      decision === 'release'
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-green-600 font-medium">
                      <ArrowRight className="w-5 h-5" />
                      Release to Talent
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Release payment to talent's wallet
                    </p>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MessageSquare className="w-4 h-4 inline mr-1" />
                  Admin Notes (Optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="input-field min-h-[100px]"
                  placeholder="Add notes about this resolution..."
                />
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <button onClick={onClose} className="btn-secondary flex-1">
                  Cancel
                </button>
                <button 
                  onClick={handleSubmit}
                  disabled={!decision}
                  className="btn-primary flex-1"
                >
                  Confirm Resolution
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
