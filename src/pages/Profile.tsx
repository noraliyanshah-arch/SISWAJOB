import { useState } from 'react'
import { 
  User, 
  Mail, 
  Phone, 
  CreditCard, 
  Shield, 
  Camera,
  Save,
  Bell,
  Lock,
  LogOut
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store'
import toast from 'react-hot-toast'

export default function Profile() {
  const navigate = useNavigate()
  const { user, setUser, logout } = useAuthStore()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    full_name: user?.full_name || '',
    phone_number: user?.phone_number || '',
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSave = async () => {
    setIsLoading(true)
    setTimeout(() => {
      if (user) {
        setUser({
          ...user,
          full_name: formData.full_name,
          phone_number: formData.phone_number,
        })
      }
      toast.success('Profile updated!')
      setIsEditing(false)
      setIsLoading(false)
    }, 500)
  }

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/login')
  }

  const getVerificationBadge = () => {
    if (user?.role !== 'runner') return null
    
    switch (user.verification_status) {
      case 'verified':
        return (
          <span className="badge badge-success flex items-center gap-1">
            <Shield className="w-3 h-3" />
            Verified Talent
          </span>
        )
      case 'pending':
        return (
          <span className="badge badge-pending">
            Verification Pending
          </span>
        )
      case 'rejected':
        return (
          <span className="badge badge-danger">
            Verification Rejected
          </span>
        )
      default:
        return (
          <span className="badge bg-gray-100 text-gray-600">
            Not Verified
          </span>
        )
    }
  }

  return (
    <div className="space-y-4 sm:space-y-6 max-w-2xl mx-auto">
      <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Profile</h1>

      {/* Profile Card */}
      <div className="card">
        <div className="flex items-start gap-4">
          <div className="relative">
            <div className="w-20 h-20 bg-primary-100 rounded-2xl flex items-center justify-center">
              <span className="text-3xl font-bold text-primary-600">
                {user?.full_name?.charAt(0) || 'U'}
              </span>
            </div>
            <button className="absolute -bottom-1 -right-1 p-1.5 bg-primary-600 text-white rounded-full hover:bg-primary-700">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-semibold text-gray-900">{user?.full_name}</h2>
              {getVerificationBadge()}
            </div>
            <p className="text-gray-500 capitalize">{user?.role}</p>
            {user?.role === 'runner' && (
              <div className="mt-2 p-3 bg-green-50 rounded-lg inline-block">
                <div className="text-xs text-green-600 font-medium">Wallet Balance</div>
                <div className="text-lg font-semibold text-green-700">
                  RM {user.wallet_balance?.toFixed(2) || '0.00'}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Personal Information</h2>
          {!isEditing ? (
            <button 
              onClick={() => setIsEditing(true)}
              className="text-primary-600 hover:text-primary-700 font-medium text-sm"
            >
              Edit
            </button>
          ) : (
            <button 
              onClick={() => {
                setIsEditing(false)
                setFormData({
                  full_name: user?.full_name || '',
                  phone_number: user?.phone_number || '',
                })
              }}
              className="text-gray-500 hover:text-gray-600 font-medium text-sm"
            >
              Cancel
            </button>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <User className="w-5 h-5 text-gray-500" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-gray-500">Full Name</div>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.full_name}
                  onChange={(e) => setFormData(prev => ({ ...prev, full_name: e.target.value }))}
                  className="input-field mt-1"
                />
              ) : (
                <div className="font-medium text-gray-900">{user?.full_name}</div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <Mail className="w-5 h-5 text-gray-500" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-gray-500">Email</div>
              <div className="font-medium text-gray-900">{user?.email}</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <Phone className="w-5 h-5 text-gray-500" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-gray-500">Phone Number</div>
              {isEditing ? (
                <input
                  type="tel"
                  value={formData.phone_number}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone_number: e.target.value }))}
                  className="input-field mt-1"
                />
              ) : (
                <div className="font-medium text-gray-900">{user?.phone_number}</div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-gray-500" />
            </div>
            <div className="flex-1">
              <div className="text-sm text-gray-500">Matric Number</div>
              <div className="font-medium text-gray-900">{user?.matric_number}</div>
            </div>
          </div>
        </div>

        {isEditing && (
          <button 
            onClick={handleSave}
            disabled={isLoading}
            className="btn-primary w-full mt-6 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <Save className="w-5 h-5" />
                Save Changes
              </>
            )}
          </button>
        )}
      </div>

      {/* Talent Verification */}
      {user?.role === 'runner' && user.verification_status !== 'verified' && (
        <div className="card bg-yellow-50 border-yellow-200">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-yellow-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-yellow-800">Complete Your Verification</h3>
              <p className="text-sm text-yellow-700 mt-1">
                Upload your Matric Card or IC to get verified and start accepting orders.
              </p>
              <button className="btn-primary mt-3 text-sm">
                Upload Documents
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Settings */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Settings</h2>
        <div className="space-y-2">
          <button className="w-full flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <Bell className="w-5 h-5 text-gray-500" />
            </div>
            <div className="flex-1 text-left">
              <div className="font-medium text-gray-900">Notifications</div>
              <div className="text-sm text-gray-500">Manage notification preferences</div>
            </div>
          </button>

          <button className="w-full flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <Lock className="w-5 h-5 text-gray-500" />
            </div>
            <div className="flex-1 text-left">
              <div className="font-medium text-gray-900">Change Password</div>
              <div className="text-sm text-gray-500">Update your password</div>
            </div>
          </button>

          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 p-3 hover:bg-red-50 rounded-lg transition-colors"
          >
            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
              <LogOut className="w-5 h-5 text-red-500" />
            </div>
            <div className="flex-1 text-left">
              <div className="font-medium text-red-600">Logout</div>
              <div className="text-sm text-gray-500">Sign out of your account</div>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
