import { supabase } from './supabase'
import type { Profile, Service, Order, Dispute, Review } from '@/types'

// Profile operations
export const profileQueries = {
  // Get profile by ID
  getById: async (id: string): Promise<Profile | null> => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching profile:', error)
      return null
    }
    return data
  },

  // Update profile
  update: async (id: string, updates: Partial<Profile>): Promise<Profile | null> => {
    const { data, error } = await supabase
      .from('profiles')
      // @ts-expect-error - Database type mismatch with Supabase inferred types
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating profile:', error)
      return null
    }
    return data
  },

  // Get verified runners
  getVerifiedRunners: async (): Promise<Profile[]> => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('role', 'runner')
      .eq('verification_status', 'verified')
    
    if (error) {
      console.error('Error fetching runners:', error)
      return []
    }
    return data || []
  },

  // Get pending verifications
  getPendingVerifications: async (): Promise<Profile[]> => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('role', 'runner')
      .eq('verification_status', 'pending')
    
    if (error) {
      console.error('Error fetching pending verifications:', error)
      return []
    }
    return data || []
  },
}

// Service operations
export const serviceQueries = {
  // Get all active services
  getAll: async (): Promise<Service[]> => {
    const { data, error } = await supabase
      .from('services')
      .select(`
        *,
        runner:profiles!services_runner_id_fkey(*)
      `)
      .eq('is_active', true)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching services:', error)
      return []
    }
    return data || []
  },

  // Get services by category
  getByCategory: async (category: string): Promise<Service[]> => {
    const { data, error } = await supabase
      .from('services')
      .select(`
        *,
        runner:profiles!services_runner_id_fkey(*)
      `)
      .eq('category', category)
      .eq('is_active', true)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching services by category:', error)
      return []
    }
    return data || []
  },

  // Get services by runner
  getByRunner: async (runnerId: string): Promise<Service[]> => {
    const { data, error } = await supabase
      .from('services')
      .select(`
        *,
        runner:profiles!services_runner_id_fkey(*)
      `)
      .eq('runner_id', runnerId)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching runner services:', error)
      return []
    }
    return data || []
  },

  // Get service by ID
  getById: async (id: string): Promise<Service | null> => {
    const { data, error } = await supabase
      .from('services')
      .select(`
        *,
        runner:profiles!services_runner_id_fkey(*)
      `)
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching service:', error)
      return null
    }
    return data
  },

  // Create service
  create: async (service: Omit<Service, 'id' | 'created_at' | 'updated_at'>): Promise<Service | null> => {
    const { data, error } = await supabase
      .from('services')
      // @ts-expect-error - Database type mismatch with Supabase inferred types
      .insert(service)
      .select(`
        *,
        runner:profiles!services_runner_id_fkey(*)
      `)
      .single()
    
    if (error) {
      console.error('Error creating service:', error)
      return null
    }
    return data
  },

  // Update service
  update: async (id: string, updates: Partial<Service>): Promise<Service | null> => {
    const { data, error } = await supabase
      .from('services')
      // @ts-expect-error - Database type mismatch with Supabase inferred types
      .update(updates)
      .eq('id', id)
      .select(`
        *,
        runner:profiles!services_runner_id_fkey(*)
      `)
      .single()
    
    if (error) {
      console.error('Error updating service:', error)
      return null
    }
    return data
  },

  // Delete service
  delete: async (id: string): Promise<boolean> => {
    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting service:', error)
      return false
    }
    return true
  },
}

// Order operations
export const orderQueries = {
  // Get all orders for a customer
  getByCustomer: async (customerId: string): Promise<Order[]> => {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        customer:profiles!orders_customer_id_fkey(*),
        runner:profiles!orders_runner_id_fkey(*),
        service:services(*)
      `)
      .eq('customer_id', customerId)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching customer orders:', error)
      return []
    }
    return data || []
  },

  // Get all orders for a runner
  getByRunner: async (runnerId: string): Promise<Order[]> => {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        customer:profiles!orders_customer_id_fkey(*),
        runner:profiles!orders_runner_id_fkey(*),
        service:services(*)
      `)
      .eq('runner_id', runnerId)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching runner orders:', error)
      return []
    }
    return data || []
  },

  // Get available orders (placed but not assigned)
  getAvailable: async (): Promise<Order[]> => {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        customer:profiles!orders_customer_id_fkey(*),
        runner:profiles!orders_runner_id_fkey(*),
        service:services(*)
      `)
      .eq('status', 'placed')
      .is('runner_id', null)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching available orders:', error)
      return []
    }
    return data || []
  },

  // Get order by ID
  getById: async (id: string): Promise<Order | null> => {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        *,
        customer:profiles!orders_customer_id_fkey(*),
        runner:profiles!orders_runner_id_fkey(*),
        service:services(*)
      `)
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching order:', error)
      return null
    }
    return data
  },

  // Create order
  create: async (order: Omit<Order, 'id' | 'created_at' | 'accepted_at' | 'completed_at'>): Promise<Order | null> => {
    const { data, error } = await supabase
      .from('orders')
      // @ts-expect-error - Database type mismatch with Supabase inferred types
      .insert(order)
      .select(`
        *,
        customer:profiles!orders_customer_id_fkey(*),
        runner:profiles!orders_runner_id_fkey(*),
        service:services(*)
      `)
      .single()
    
    if (error) {
      console.error('Error creating order:', error)
      return null
    }
    return data
  },

  // Update order
  update: async (id: string, updates: Partial<Order>): Promise<Order | null> => {
    const { data, error } = await supabase
      .from('orders')
      // @ts-expect-error - Database type mismatch with Supabase inferred types
      .update(updates)
      .eq('id', id)
      .select(`
        *,
        customer:profiles!orders_customer_id_fkey(*),
        runner:profiles!orders_runner_id_fkey(*),
        service:services(*)
      `)
      .single()
    
    if (error) {
      console.error('Error updating order:', error)
      return null
    }
    return data
  },
}

// Dispute operations
export const disputeQueries = {
  // Get all disputes
  getAll: async (): Promise<Dispute[]> => {
    const { data, error } = await supabase
      .from('disputes')
      .select(`
        *,
        order:orders(*)
      `)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching disputes:', error)
      return []
    }
    return data || []
  },

  // Get open disputes
  getOpen: async (): Promise<Dispute[]> => {
    const { data, error } = await supabase
      .from('disputes')
      .select(`
        *,
        order:orders(*)
      `)
      .eq('status', 'open')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching open disputes:', error)
      return []
    }
    return data || []
  },

  // Create dispute
  create: async (dispute: Omit<Dispute, 'id' | 'created_at' | 'resolved_at'>): Promise<Dispute | null> => {
    const { data, error } = await supabase
      .from('disputes')
      // @ts-expect-error - Database type mismatch with Supabase inferred types
      .insert(dispute)
      .select(`
        *,
        order:orders(*)
      `)
      .single()
    
    if (error) {
      console.error('Error creating dispute:', error)
      return null
    }
    return data
  },

  // Update dispute
  update: async (id: string, updates: Partial<Dispute>): Promise<Dispute | null> => {
    const { data, error } = await supabase
      .from('disputes')
      // @ts-expect-error - Database type mismatch with Supabase inferred types
      .update(updates)
      .eq('id', id)
      .select(`
        *,
        order:orders(*)
      `)
      .single()
    
    if (error) {
      console.error('Error updating dispute:', error)
      return null
    }
    return data
  },
}

// Review operations
export const reviewQueries = {
  // Get reviews for a runner
  getByRunner: async (runnerId: string): Promise<Review[]> => {
    const { data, error } = await supabase
      .from('reviews')
      .select(`
        *,
        reviewer:profiles!reviews_reviewer_id_fkey(*),
        runner:profiles!reviews_runner_id_fkey(*)
      `)
      .eq('runner_id', runnerId)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching reviews:', error)
      return []
    }
    return data || []
  },

  // Calculate average rating for a runner
  getAverageRating: async (runnerId: string): Promise<number> => {
    const { data, error } = await supabase
      .from('reviews')
      .select('rating')
      .eq('runner_id', runnerId)
    
    if (error || !data || data.length === 0) {
      return 0
    }
    
    const reviews = data as { rating: number }[]
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0)
    return sum / reviews.length
  },

  // Create review
  create: async (review: Omit<Review, 'id' | 'created_at'>): Promise<Review | null> => {
    const { data, error } = await supabase
      .from('reviews')
      // @ts-expect-error - Database type mismatch with Supabase inferred types
      .insert(review)
      .select(`
        *,
        reviewer:profiles!reviews_reviewer_id_fkey(*),
        runner:profiles!reviews_runner_id_fkey(*)
      `)
      .single()
    
    if (error) {
      console.error('Error creating review:', error)
      return null
    }
    return data
  },
}
