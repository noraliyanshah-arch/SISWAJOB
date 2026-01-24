export type UserRole = 'customer' | 'runner' | 'admin'
export type VerificationStatus = 'unverified' | 'pending' | 'verified' | 'rejected'
export type OrderStatus = 'placed' | 'accepted' | 'picked_up' | 'on_the_way' | 'delivered' | 'completed' | 'disputed' | 'cancelled'
export type PaymentStatus = 'held' | 'released' | 'refunded'
export type DisputeStatus = 'open' | 'resolved'
export type ServiceCategory = 'pickup' | 'delivery' | 'freelance'

export interface Profile {
  id: string
  full_name: string
  matric_number: string
  phone_number: string
  email: string
  role: UserRole
  verification_status: VerificationStatus
  wallet_balance: number
  avatar_url?: string
  matric_card_url?: string
  created_at: string
  updated_at: string
}

export interface Service {
  id: string
  runner_id: string
  category: ServiceCategory
  title: string
  description: string
  price: number
  is_active: boolean
  created_at: string
  updated_at: string
  runner?: Profile
}

export interface Order {
  id: string
  customer_id: string
  runner_id: string | null
  service_id: string | null
  status: OrderStatus
  pickup_location: string
  delivery_location: string
  notes: string
  total_amount: number
  platform_fee: number
  payment_status: PaymentStatus
  created_at: string
  accepted_at: string | null
  completed_at: string | null
  customer?: Profile
  runner?: Profile
  service?: Service
}

export interface Dispute {
  id: string
  order_id: string
  reporter_id: string
  reason: string
  status: DisputeStatus
  admin_decision: string | null
  resolved_at: string | null
  created_at: string
  order?: Order
  reporter?: Profile
}

export interface Review {
  id: string
  order_id: string
  reviewer_id: string
  runner_id: string
  rating: number
  comment: string
  created_at: string
  reviewer?: Profile
  runner?: Profile
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile
        Insert: Omit<Profile, 'created_at' | 'updated_at'>
        Update: Partial<Omit<Profile, 'id' | 'created_at' | 'updated_at'>>
      }
      services: {
        Row: Service
        Insert: Omit<Service, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<Service, 'id' | 'created_at' | 'updated_at'>>
      }
      orders: {
        Row: Order
        Insert: Omit<Order, 'id' | 'created_at' | 'accepted_at' | 'completed_at'>
        Update: Partial<Omit<Order, 'id' | 'created_at'>>
      }
      disputes: {
        Row: Dispute
        Insert: Omit<Dispute, 'id' | 'created_at' | 'resolved_at'>
        Update: Partial<Omit<Dispute, 'id' | 'created_at'>>
      }
      reviews: {
        Row: Review
        Insert: Omit<Review, 'id' | 'created_at'>
        Update: Partial<Omit<Review, 'id' | 'created_at'>>
      }
    }
  }
}
