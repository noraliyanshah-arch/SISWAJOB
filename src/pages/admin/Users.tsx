import { useState } from 'react'
import { 
  Users, 
  Search, 
  Shield, 
  ShoppingBag, 
  Star,
  MoreVertical,
  User,
  Mail,
  Phone
} from 'lucide-react'
import { mockRunners } from '@/data/mockData'
import type { Profile, UserRole } from '@/types'

// Combined mock users for admin view
const mockUsers: Profile[] = [
  ...mockRunners,
  {
    id: 'customer-1',
    full_name: 'Ahmad Bin Ali',
    matric_number: 'AI220001',
    phone_number: '+60123456789',
    email: 'ahmad@uthm.edu.my',
    role: 'customer',
    verification_status: 'verified',
    wallet_balance: 50.00,
    created_at: '2024-01-01T08:00:00Z',
    updated_at: '2024-01-01T08:00:00Z',
  },
  {
    id: 'customer-2',
    full_name: 'Siti Aminah',
    matric_number: 'AI220005',
    phone_number: '+60128765432',
    email: 'siti@uthm.edu.my',
    role: 'customer',
    verification_status: 'verified',
    wallet_balance: 25.00,
    created_at: '2024-01-05T08:00:00Z',
    updated_at: '2024-01-05T08:00:00Z',
  },
]

export default function AdminUsers() {
  const [searchQuery, setSearchQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState<UserRole | 'all'>('all')
  const [selectedUser, setSelectedUser] = useState<Profile | null>(null)

  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = 
      user.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.matric_number.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = roleFilter === 'all' || user.role === roleFilter
    return matchesSearch && matchesRole
  })

  const stats = {
    total: mockUsers.length,
    customers: mockUsers.filter(u => u.role === 'customer').length,
    runners: mockUsers.filter(u => u.role === 'runner').length,
    verifiedRunners: mockUsers.filter(u => u.role === 'runner' && u.verification_status === 'verified').length,
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
        <p className="text-gray-600 mt-1">View and manage all platform users</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="text-sm text-gray-500">Total Users</div>
              <div className="text-xl font-bold text-gray-900">{stats.total}</div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <div className="text-sm text-gray-500">Customers</div>
              <div className="text-xl font-bold text-gray-900">{stats.customers}</div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <Star className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <div className="text-sm text-gray-500">Talents</div>
              <div className="text-xl font-bold text-gray-900">{stats.runners}</div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
              <Shield className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <div className="text-sm text-gray-500">Verified</div>
              <div className="text-xl font-bold text-gray-900">{stats.verifiedRunners}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, matric, or email..."
            className="input-field pl-10"
          />
        </div>
        <div className="flex gap-2">
          {(['all', 'customer', 'runner'] as const).map(role => (
            <button
              key={role}
              onClick={() => setRoleFilter(role)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                roleFilter === role
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {role === 'all' ? 'All' : role === 'runner' ? 'Talents' : role.charAt(0).toUpperCase() + role.slice(1) + 's'}
            </button>
          ))}
        </div>
      </div>

      {/* Users Table */}
      <div className="card overflow-hidden p-0">
        <div className="overflow-x-auto -mx-4 sm:mx-0">
          <table className="w-full">
            <thead>
              <tr className="text-left text-xs sm:text-sm text-gray-500 border-b border-gray-200">
                <th className="pb-3 px-4 font-medium">User</th>
                <th className="pb-3 px-2 sm:px-4 font-medium hidden sm:table-cell">Matric</th>
                <th className="pb-3 px-2 sm:px-4 font-medium">Role</th>
                <th className="pb-3 px-2 sm:px-4 font-medium">Status</th>
                <th className="pb-3 px-2 sm:px-4 font-medium hidden md:table-cell">Joined</th>
                <th className="pb-3 px-4 font-medium"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredUsers.map(user => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="py-3 sm:py-4 px-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary-100 rounded-full flex items-center justify-center shrink-0">
                        <span className="text-primary-600 font-medium text-xs sm:text-sm">
                          {user.full_name.charAt(0)}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <div className="font-medium text-gray-900 text-sm sm:text-base truncate">{user.full_name}</div>
                        <div className="text-xs sm:text-sm text-gray-500 truncate">{user.email}</div>
                        <div className="text-xs text-gray-400 sm:hidden mt-0.5">{user.matric_number}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 sm:py-4 px-2 sm:px-4 text-gray-600 text-xs sm:text-sm hidden sm:table-cell">{user.matric_number}</td>
                  <td className="py-3 sm:py-4 px-2 sm:px-4">
                    <span className={`badge text-xs ${
                      user.role === 'runner' ? 'badge-info' : 'badge-pending'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 sm:py-4 px-2 sm:px-4">
                    {user.role === 'runner' ? (
                      <span className={`badge text-xs ${
                        user.verification_status === 'verified' 
                          ? 'badge-success' 
                          : user.verification_status === 'pending'
                          ? 'badge-pending'
                          : 'badge-danger'
                      }`}>
                        {user.verification_status}
                      </span>
                    ) : (
                      <span className="badge badge-success text-xs">active</span>
                    )}
                  </td>
                  <td className="py-3 sm:py-4 px-2 sm:px-4 text-gray-500 text-xs sm:text-sm hidden md:table-cell">
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-3 sm:py-4 px-4">
                    <button 
                      onClick={() => setSelectedUser(user)}
                      className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg"
                    >
                      <MoreVertical className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredUsers.length === 0 && (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No users found</p>
          </div>
        )}
      </div>

      {/* User Detail Modal */}
      {selectedUser && (
        <UserDetailModal 
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </div>
  )
}

function UserDetailModal({ user, onClose }: { user: Profile, onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-3 sm:p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 max-w-md w-full my-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">User Details</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            ×
          </button>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center">
              <User className="w-8 h-8 text-primary-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{user.full_name}</h3>
              <span className={`badge ${user.role === 'runner' ? 'badge-info' : 'badge-pending'}`}>
                {user.role}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-gray-600">
              <Mail className="w-5 h-5 text-gray-400" />
              <span>{user.email}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Phone className="w-5 h-5 text-gray-400" />
              <span>{user.phone_number}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Shield className="w-5 h-5 text-gray-400" />
              <span>{user.matric_number}</span>
            </div>
          </div>

          {user.role === 'runner' && (
            <div className="p-4 bg-gray-50 rounded-xl">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Wallet Balance</span>
                <span className="font-semibold text-green-600">
                  RM {user.wallet_balance.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-gray-600">Verification</span>
                <span className={`badge ${
                  user.verification_status === 'verified' 
                    ? 'badge-success' 
                    : 'badge-pending'
                }`}>
                  {user.verification_status}
                </span>
              </div>
            </div>
          )}

          <div className="text-sm text-gray-500">
            Joined: {new Date(user.created_at).toLocaleDateString('en-MY', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}
          </div>

          <button onClick={onClose} className="btn-primary w-full">
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
