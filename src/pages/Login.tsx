import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, LogIn } from 'lucide-react'
import { useAuthStore } from '@/store'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import toast from 'react-hot-toast'

// Demo users for testing without Supabase
const DEMO_USERS = {
  customer: {
    id: 'demo-customer-1',
    email: 'customer@uthm.edu.my',
    full_name: 'Ahmad Bin Ali',
    matric_number: 'AI220001',
    phone_number: '+60123456789',
    role: 'customer' as const,
    verification_status: 'verified' as const,
    wallet_balance: 50.00,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  runner: {
    id: 'demo-runner-1',
    email: 'runner@uthm.edu.my',
    full_name: 'Muhammad Hafiz',
    matric_number: 'AI220002',
    phone_number: '+60129876543',
    role: 'runner' as const,
    verification_status: 'verified' as const,
    wallet_balance: 150.00,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  admin: {
    id: 'demo-admin-1',
    email: 'admin@uthm.edu.my',
    full_name: 'Admin UTHM',
    matric_number: 'ADMIN001',
    phone_number: '+60121234567',
    role: 'admin' as const,
    verification_status: 'verified' as const,
    wallet_balance: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
}

export default function Login() {
  console.log('Login.tsx: Component rendering...')
  const navigate = useNavigate()
  const { setUser } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      if (isSupabaseConfigured()) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        if (error) throw error

        // Fetch user profile
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .single()

        if (profileError) throw profileError

        setUser(profile)
        toast.success('Welcome back!')
        navigate('/dashboard')
      } else {
        // Demo mode - check against demo users
        const demoUser = Object.values(DEMO_USERS).find(u => u.email === email)
        if (demoUser && password === 'demo123') {
          setUser(demoUser)
          toast.success('Welcome back! (Demo Mode)')
          navigate('/dashboard')
        } else {
          throw new Error('Invalid credentials. Try demo accounts: customer@uthm.edu.my, talent@uthm.edu.my, or admin@uthm.edu.my with password: demo123')
        }
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Login failed')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDemoLogin = (role: keyof typeof DEMO_USERS) => {
    setUser(DEMO_USERS[role])
    toast.success(`Logged in as demo ${role}`)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50 px-3 sm:px-4 py-6 sm:py-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-2xl mb-4">
            <span className="text-2xl font-bold text-white">SJ</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Welcome Back</h1>
          <p className="text-gray-600 mt-2">Sign in to your SiswaJob account</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-field pl-10"
                  placeholder="your.email@uthm.edu.my"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-field pl-10 pr-10"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  Sign In
                </>
              )}
            </button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">Or try demo accounts</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <button
                onClick={() => handleDemoLogin('customer')}
                className="btn-secondary text-xs sm:text-sm py-2 px-2 sm:px-3"
              >
                Customer
              </button>
              <button
                onClick={() => handleDemoLogin('runner')}
                className="btn-secondary text-xs sm:text-sm py-2 px-2 sm:px-3"
              >
                Talent
              </button>
              <button
                onClick={() => handleDemoLogin('admin')}
                className="btn-secondary text-xs sm:text-sm py-2 px-2 sm:px-3"
              >
                Admin
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-600 hover:text-primary-700 font-medium">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
