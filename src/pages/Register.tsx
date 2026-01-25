import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, User, Phone, CreditCard, UserPlus, CheckCircle } from 'lucide-react'
import { useAuthStore } from '@/store'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import toast from 'react-hot-toast'
import type { UserRole } from '@/types'

export default function Register() {
  const navigate = useNavigate()
  const { setUser } = useAuthStore()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    fullName: '',
    matricNumber: '',
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'customer' as UserRole,
    agreeToTerms: false,
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const updateForm = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const validateStep1 = () => {
    if (!formData.fullName.trim()) {
      toast.error('Please enter your full name')
      return false
    }
    if (!formData.matricNumber.trim() || !/^[A-Z]{2}\d{6}$/i.test(formData.matricNumber)) {
      toast.error('Please enter a valid matric number (e.g., AI220001)')
      return false
    }
    if (!formData.phoneNumber.trim() || !/^(\+60|0)\d{9,10}$/.test(formData.phoneNumber.replace(/\s/g, ''))) {
      toast.error('Please enter a valid Malaysian phone number')
      return false
    }
    return true
  }

  const validateStep2 = () => {
    if (!formData.email.trim() || !formData.email.includes('@')) {
      toast.error('Please enter a valid email address')
      return false
    }
    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters')
      return false
    }
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match')
      return false
    }
    if (!formData.agreeToTerms) {
      toast.error('Please agree to the Terms & Conditions')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (step === 1) {
      if (validateStep1()) setStep(2)
      return
    }

    if (!validateStep2()) return

    setIsLoading(true)

    try {
      if (isSupabaseConfigured()) {
        // Register with Supabase
        const { data, error } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
          options: {
            data: {
              full_name: formData.fullName,
              matric_number: formData.matricNumber,
              phone_number: formData.phoneNumber,
              role: formData.role,
            }
          }
        })

        if (error) {
          console.error('Auth signup error:', error)
          throw new Error(error.message || 'Failed to create account')
        }

        if (!data.user) {
          throw new Error('User creation failed - no user data returned')
        }

        // Wait for the trigger to create the profile (trigger uses SECURITY DEFINER so it bypasses RLS)
        await new Promise(resolve => setTimeout(resolve, 1500))
        
        // Check if profile exists (trigger should have created it)
        let profileExists = false
        let retries = 3
        
        while (!profileExists && retries > 0) {
          const { data: existingProfile, error: checkError } = await supabase
            .from('profiles')
            .select('id')
            .eq('id', data.user.id)
            .single()

          if (existingProfile && !checkError) {
            profileExists = true
            // Update profile with complete information
            const { error: updateError } = await supabase
              .from('profiles')
              // @ts-expect-error - Database type mismatch with Supabase inferred types
              .update({
                full_name: formData.fullName,
                matric_number: formData.matricNumber,
                phone_number: formData.phoneNumber,
                email: formData.email,
                role: formData.role,
                verification_status: formData.role === 'runner' ? 'pending' : 'verified',
              })
              .eq('id', data.user.id)

            if (updateError) {
              console.error('Profile update error:', updateError)
              // Don't throw - profile exists, update is optional
            }
            break
          }
          
          retries--
          if (retries > 0) {
            await new Promise(resolve => setTimeout(resolve, 500))
          }
        }

        // If profile still doesn't exist after retries, the trigger should have created it
        // If it didn't, that's okay - the user can complete their profile after email verification
        if (!profileExists) {
          console.warn('Profile was not created by trigger. It will be created when user verifies email and logs in.')
          // Don't throw error - let the user proceed to email verification
          // The trigger will create the profile when they verify and log in
        }

        toast.success('Account created! Please check your email to verify.')
        navigate('/login')
      } else {
        // Demo mode - create local user
        const newUser = {
          id: `demo-${Date.now()}`,
          full_name: formData.fullName,
          matric_number: formData.matricNumber.toUpperCase(),
          phone_number: formData.phoneNumber,
          email: formData.email,
          role: formData.role,
          verification_status: formData.role === 'runner' ? 'pending' as const : 'verified' as const,
          wallet_balance: formData.role === 'customer' ? 100 : 0,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }

        setUser(newUser)
        toast.success('Account created! (Demo Mode)')
        navigate('/dashboard')
      }
    } catch (error) {
      console.error('Registration error:', error)
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'Registration failed. Please check the browser console for details.'
      toast.error(errorMessage)
      
      // Show more details in console for debugging
      if (error instanceof Error) {
        console.error('Error details:', {
          message: error.message,
          stack: error.stack,
          name: error.name
        })
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50 px-3 sm:px-4 py-4 sm:py-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 rounded-2xl mb-4">
            <span className="text-2xl font-bold text-white">SJ</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">Create Account</h1>
          <p className="text-gray-600 mt-2">Join SiswaJob today</p>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
              {step > 1 ? <CheckCircle className="w-5 h-5" /> : '1'}
            </div>
            <div className={`w-16 h-1 ${step >= 2 ? 'bg-primary-600' : 'bg-gray-200'}`} />
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
              2
            </div>
          </div>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => updateForm('fullName', e.target.value)}
                      className="input-field pl-10"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Matric Number
                  </label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={formData.matricNumber}
                      onChange={(e) => updateForm('matricNumber', e.target.value.toUpperCase())}
                      className="input-field pl-10"
                      placeholder="e.g., AI220001"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      value={formData.phoneNumber}
                      onChange={(e) => updateForm('phoneNumber', e.target.value)}
                      className="input-field pl-10"
                      placeholder="+60123456789"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    I want to be a
                  </label>
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <button
                      type="button"
                      onClick={() => updateForm('role', 'customer')}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        formData.role === 'customer'
                          ? 'border-primary-600 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-2xl mb-2">🛒</div>
                      <div className="font-medium">Customer</div>
                      <div className="text-xs text-gray-500 mt-1">Order services</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateForm('role', 'runner')}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        formData.role === 'runner'
                          ? 'border-primary-600 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-2xl mb-2">⭐</div>
                      <div className="font-medium">Talent</div>
                      <div className="text-xs text-gray-500 mt-1">Earn money</div>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    UTHM Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateForm('email', e.target.value)}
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
                      value={formData.password}
                      onChange={(e) => updateForm('password', e.target.value)}
                      className="input-field pl-10 pr-10"
                      placeholder="Create a password"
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

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={formData.confirmPassword}
                      onChange={(e) => updateForm('confirmPassword', e.target.value)}
                      className="input-field pl-10"
                      placeholder="Confirm your password"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={formData.agreeToTerms}
                    onChange={(e) => updateForm('agreeToTerms', e.target.checked)}
                    className="mt-1 w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                  />
                  <label htmlFor="terms" className="text-sm text-gray-600">
                    I agree to the{' '}
                    <a href="#" className="text-primary-600 hover:underline">Terms & Conditions</a>
                    {' '}and{' '}
                    <a href="#" className="text-primary-600 hover:underline">Privacy Policy</a>
                  </label>
                </div>
              </>
            )}

            <div className="flex gap-3">
              {step === 2 && (
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-secondary flex-1"
                >
                  Back
                </button>
              )}
              <button
                type="submit"
                disabled={isLoading}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : step === 1 ? (
                  'Continue'
                ) : (
                  <>
                    <UserPlus className="w-5 h-5" />
                    Create Account
                  </>
                )}
              </button>
            </div>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 hover:text-primary-700 font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
