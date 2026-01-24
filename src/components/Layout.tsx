import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { 
  Home, 
  User, 
  ShoppingBag, 
  Briefcase, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Wallet,
  Bell,
  Shield,
  Users,
  AlertTriangle
} from 'lucide-react'
import { useAuthStore } from '@/store'
import toast from 'react-hot-toast'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully')
    navigate('/login')
  }

  const customerNav = [
    { path: '/dashboard', icon: Home, label: 'Home' },
    { path: '/orders', icon: ShoppingBag, label: 'My Orders' },
    { path: '/profile', icon: User, label: 'Profile' },
  ]

  const runnerNav = [
    { path: '/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/services', icon: Briefcase, label: 'My Services' },
    { path: '/orders', icon: ShoppingBag, label: 'Orders' },
    { path: '/wallet', icon: Wallet, label: 'Wallet' },
    { path: '/profile', icon: User, label: 'Profile' },
  ]

  const adminNav = [
    { path: '/dashboard', icon: Home, label: 'Dashboard' },
    { path: '/admin/verifications', icon: Shield, label: 'Verifications' },
    { path: '/admin/disputes', icon: AlertTriangle, label: 'Disputes' },
    { path: '/admin/users', icon: Users, label: 'Users' },
    { path: '/profile', icon: Settings, label: 'Settings' },
  ]

  const getNavItems = () => {
    switch (user?.role) {
      case 'admin':
        return adminNav
      case 'runner':
        return runnerNav
      default:
        return customerNav
    }
  }

  const navItems = getNavItems()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-40 px-4 flex items-center justify-between">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          <Menu className="w-6 h-6" />
        </button>
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <span className="text-sm font-bold text-white">SJ</span>
          </div>
          <span className="font-semibold text-gray-900">SiswaJob</span>
        </Link>
        <button className="p-2 hover:bg-gray-100 rounded-lg relative">
          <Bell className="w-6 h-6" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </header>

      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 sm:w-72 bg-white border-r border-gray-200 z-50 transform transition-transform duration-200 lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
              <span className="text-lg font-bold text-white">SJ</span>
            </div>
            <span className="font-semibold text-gray-900">SiswaJob</span>
          </Link>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
              <span className="text-primary-600 font-medium">
                {user?.full_name?.charAt(0) || 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-gray-900 truncate">
                {user?.full_name || 'User'}
              </div>
              <div className="text-sm text-gray-500 capitalize">{user?.role}</div>
            </div>
          </div>
          {user?.role === 'runner' && (
            <div className="mt-3 p-3 bg-green-50 rounded-lg">
              <div className="text-xs text-green-600 font-medium">Wallet Balance</div>
              <div className="text-lg font-semibold text-green-700">
                RM {user.wallet_balance?.toFixed(2) || '0.00'}
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="p-4 flex-1">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path
              return (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setIsSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-primary-50 text-primary-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-600 hover:bg-red-50 w-full transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-64 pt-16 lg:pt-0 min-h-screen pb-4 lg:pb-0">
        <div className="p-3 sm:p-4 lg:p-6 xl:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
