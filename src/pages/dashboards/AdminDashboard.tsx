import { Link } from 'react-router-dom'
import { 
  Users, 
  Shield, 
  AlertTriangle, 
  TrendingUp, 
  ChevronRight,
  Clock,
  CheckCircle
} from 'lucide-react'
import { mockRunners, mockDisputes, mockOrders } from '@/data/mockData'

export default function AdminDashboard() {
  // Calculate stats
  const pendingVerifications = mockRunners.filter(r => r.verification_status === 'pending')
  const openDisputes = mockDisputes.filter(d => d.status === 'open')
  const totalOrders = mockOrders.length
  const totalUsers = mockRunners.length + 5 // mock additional customers

  // Stats are calculated from mock data

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2 text-sm sm:text-base">Monitor platform activity and manage users</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="card hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <Users className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-xs sm:text-sm text-gray-500 font-medium">Total Users</div>
              <div className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">{totalUsers}</div>
            </div>
          </div>
        </div>
        
        <div className="card hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-xs sm:text-sm text-gray-500 font-medium">Pending Verify</div>
              <div className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">{pendingVerifications.length}</div>
            </div>
          </div>
        </div>
        
        <div className="card hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
              <AlertTriangle className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-xs sm:text-sm text-gray-500 font-medium">Open Disputes</div>
              <div className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">{openDisputes.length}</div>
            </div>
          </div>
        </div>
        
        <div className="card hover:shadow-lg transition-all duration-200 hover:-translate-y-1">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-xs sm:text-sm text-gray-500 font-medium">Total Orders</div>
              <div className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">{totalOrders}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Pending Verifications */}
        <section className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">Pending Verifications</h2>
            <Link 
              to="/admin/verifications" 
              className="text-sm sm:text-base text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1 transition-colors"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          
          {pendingVerifications.length === 0 ? (
            <div className="text-center py-8 sm:py-12">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <p className="text-gray-600 font-medium">All verifications completed!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingVerifications.slice(0, 3).map(runner => (
                <div key={runner.id} className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-gradient-to-r from-yellow-50 to-transparent rounded-xl border border-yellow-100 hover:border-yellow-200 transition-all">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center shadow-md">
                    <span className="text-yellow-900 font-bold text-sm">
                      {runner.full_name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 truncate text-sm sm:text-base">{runner.full_name}</div>
                    <div className="text-xs sm:text-sm text-gray-500 mt-0.5">{runner.matric_number}</div>
                  </div>
                  <div className="flex items-center gap-1.5 text-yellow-600 bg-yellow-100 px-3 py-1.5 rounded-full">
                    <Clock className="w-4 h-4" />
                    <span className="text-xs sm:text-sm font-medium">Pending</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Open Disputes */}
        <section className="card hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">Open Disputes</h2>
            <Link 
              to="/admin/disputes" 
              className="text-sm sm:text-base text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1 transition-colors"
            >
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          
          {openDisputes.length === 0 ? (
            <div className="text-center py-8 sm:py-12">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <p className="text-gray-600 font-medium">No open disputes!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {openDisputes.slice(0, 3).map(dispute => (
                <div key={dispute.id} className="p-4 bg-gradient-to-r from-red-50 to-transparent rounded-xl border border-red-100 hover:border-red-200 transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <span className="badge badge-danger font-semibold">Open</span>
                    <span className="text-xs text-gray-500 font-medium">
                      {new Date(dispute.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 line-clamp-2 mb-2">{dispute.reason}</p>
                  <div className="text-xs sm:text-sm text-gray-500 font-medium">
                    Order #{dispute.order_id.slice(-6)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Recent Activity */}
      <section className="card hover:shadow-lg transition-shadow">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 sm:mb-6">Recent Orders</h2>
        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <div className="inline-block min-w-full align-middle">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold text-gray-600 uppercase tracking-wider">Order ID</th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold text-gray-600 uppercase tracking-wider">Service</th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold text-gray-600 uppercase tracking-wider">Amount</th>
                  <th className="px-4 sm:px-6 py-3 text-left text-xs sm:text-sm font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {mockOrders.slice(0, 5).map(order => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span className="font-mono text-xs sm:text-sm text-gray-600 font-medium">#{order.id.slice(-6)}</span>
                    </td>
                    <td className="px-4 sm:px-6 py-4">
                      <div className="text-sm sm:text-base font-medium text-gray-900">{order.service?.title || 'N/A'}</div>
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap">
                      <span className="text-sm sm:text-base font-semibold text-gray-900">RM {order.total_amount.toFixed(2)}</span>
                    </td>
                    <td className="px-4 sm:px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(order.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const getStatusStyle = () => {
    switch (status) {
      case 'completed':
        return 'badge-success'
      case 'cancelled':
        return 'badge-danger'
      case 'disputed':
        return 'badge-danger'
      case 'placed':
        return 'badge-pending'
      default:
        return 'badge-info'
    }
  }

  return (
    <span className={`badge ${getStatusStyle()} font-semibold`}>
      {status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
    </span>
  )
}
