import type { Service, Order, Profile, Dispute, Review } from '@/types'

// Mock runners
export const mockRunners: Profile[] = [
  {
    id: 'runner-1',
    full_name: 'Muhammad Hafiz',
    matric_number: 'AI220002',
    phone_number: '+60129876543',
    email: 'hafiz@uthm.edu.my',
    role: 'runner',
    verification_status: 'verified',
    wallet_balance: 150.00,
    created_at: '2024-01-15T08:00:00Z',
    updated_at: '2024-01-15T08:00:00Z',
  },
  {
    id: 'runner-2',
    full_name: 'Nur Aisyah',
    matric_number: 'AI220003',
    phone_number: '+60121234567',
    email: 'aisyah@uthm.edu.my',
    role: 'runner',
    verification_status: 'verified',
    wallet_balance: 280.50,
    created_at: '2024-01-10T08:00:00Z',
    updated_at: '2024-01-10T08:00:00Z',
  },
  {
    id: 'runner-3',
    full_name: 'Ahmad Danial',
    matric_number: 'AI220004',
    phone_number: '+60127654321',
    email: 'danial@uthm.edu.my',
    role: 'runner',
    verification_status: 'pending',
    wallet_balance: 0,
    created_at: '2024-01-20T08:00:00Z',
    updated_at: '2024-01-20T08:00:00Z',
  },
]

// Mock services
export const mockServices: Service[] = [
  {
    id: 'service-1',
    runner_id: 'runner-1',
    category: 'pickup',
    title: 'Cafe Food Pickup',
    description: 'Will pick up food from any cafe in Pagoh campus area. Fast and reliable service!',
    price: 3.00,
    is_active: true,
    created_at: '2024-01-15T09:00:00Z',
    updated_at: '2024-01-15T09:00:00Z',
    runner: mockRunners[0],
  },
  {
    id: 'service-2',
    runner_id: 'runner-1',
    category: 'delivery',
    title: 'Parcel Delivery',
    description: 'Door-to-door parcel delivery within campus. Secure handling guaranteed.',
    price: 5.00,
    is_active: true,
    created_at: '2024-01-15T09:30:00Z',
    updated_at: '2024-01-15T09:30:00Z',
    runner: mockRunners[0],
  },
  {
    id: 'service-3',
    runner_id: 'runner-2',
    category: 'pickup',
    title: 'KK Mart & 99 Speedmart Run',
    description: 'Quick runs to convenience stores. Just tell me what you need!',
    price: 2.50,
    is_active: true,
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z',
    runner: mockRunners[1],
  },
  {
    id: 'service-4',
    runner_id: 'runner-2',
    category: 'freelance',
    title: 'Assignment Printing',
    description: 'Print your assignments and documents. Color or B&W available.',
    price: 1.00,
    is_active: true,
    created_at: '2024-01-10T11:00:00Z',
    updated_at: '2024-01-10T11:00:00Z',
    runner: mockRunners[1],
  },
  {
    id: 'service-5',
    runner_id: 'runner-1',
    category: 'delivery',
    title: 'Late Night Food Delivery',
    description: 'Available 8PM-12AM for food delivery from nearby restaurants.',
    price: 4.00,
    is_active: true,
    created_at: '2024-01-16T08:00:00Z',
    updated_at: '2024-01-16T08:00:00Z',
    runner: mockRunners[0],
  },
  {
    id: 'service-6',
    runner_id: 'runner-2',
    category: 'freelance',
    title: 'Laundry Pickup & Delivery',
    description: 'Will collect your laundry and deliver it back clean and fresh!',
    price: 6.00,
    is_active: true,
    created_at: '2024-01-12T08:00:00Z',
    updated_at: '2024-01-12T08:00:00Z',
    runner: mockRunners[1],
  },
]

// Mock orders
export const mockOrders: Order[] = [
  {
    id: 'order-1',
    customer_id: 'demo-customer-1',
    runner_id: 'runner-1',
    service_id: 'service-1',
    status: 'completed',
    pickup_location: 'Cafe FKAAB',
    delivery_location: 'KK KTDI Block A Room 205',
    notes: 'Nasi Goreng Ayam, Teh Tarik',
    total_amount: 15.00,
    platform_fee: 0.50,
    payment_status: 'released',
    created_at: '2024-01-18T12:00:00Z',
    accepted_at: '2024-01-18T12:05:00Z',
    completed_at: '2024-01-18T12:45:00Z',
    service: mockServices[0],
    runner: mockRunners[0],
  },
  {
    id: 'order-2',
    customer_id: 'demo-customer-1',
    runner_id: 'runner-2',
    service_id: 'service-3',
    status: 'on_the_way',
    pickup_location: 'KK Mart Pagoh',
    delivery_location: 'KK KTDI Block B Room 112',
    notes: 'Maggi cup, Milo tin, bread',
    total_amount: 12.50,
    platform_fee: 0.50,
    payment_status: 'held',
    created_at: '2024-01-19T18:30:00Z',
    accepted_at: '2024-01-19T18:35:00Z',
    completed_at: null,
    service: mockServices[2],
    runner: mockRunners[1],
  },
  {
    id: 'order-3',
    customer_id: 'demo-customer-1',
    runner_id: null,
    service_id: 'service-4',
    status: 'placed',
    pickup_location: 'Print Shop FKAAB',
    delivery_location: 'Library UTHM Pagoh',
    notes: '10 pages, color, double-sided',
    total_amount: 5.00,
    platform_fee: 0.50,
    payment_status: 'held',
    created_at: '2024-01-20T09:00:00Z',
    accepted_at: null,
    completed_at: null,
    service: mockServices[3],
  },
  {
    id: 'order-4',
    customer_id: 'customer-2',
    runner_id: 'runner-1',
    service_id: 'service-2',
    status: 'disputed',
    pickup_location: 'Post Office Pagoh',
    delivery_location: 'KK KTDI Block C Room 301',
    notes: 'Small parcel from Shopee',
    total_amount: 8.00,
    platform_fee: 0.50,
    payment_status: 'held',
    created_at: '2024-01-17T14:00:00Z',
    accepted_at: '2024-01-17T14:10:00Z',
    completed_at: null,
    service: mockServices[1],
    runner: mockRunners[0],
  },
]

// Mock disputes
export const mockDisputes: Dispute[] = [
  {
    id: 'dispute-1',
    order_id: 'order-4',
    reporter_id: 'customer-2',
    reason: 'Item delivered to wrong room. Runner claims it was delivered but I never received it.',
    status: 'open',
    admin_decision: null,
    resolved_at: null,
    created_at: '2024-01-17T16:00:00Z',
    order: mockOrders[3],
  },
]

// Mock reviews
export const mockReviews: Review[] = [
  {
    id: 'review-1',
    order_id: 'order-1',
    reviewer_id: 'demo-customer-1',
    runner_id: 'runner-1',
    rating: 5,
    comment: 'Very fast delivery! Food was still hot. Recommended!',
    created_at: '2024-01-18T13:00:00Z',
  },
  {
    id: 'review-2',
    order_id: 'order-prev-1',
    reviewer_id: 'customer-2',
    runner_id: 'runner-2',
    rating: 4,
    comment: 'Good service, just slightly late but still acceptable.',
    created_at: '2024-01-16T15:00:00Z',
  },
]

// Service categories
export const serviceCategories = [
  { id: 'pickup', name: 'Pick-up Services', icon: '🛒', description: 'Food & item pickup from cafes and stores' },
  { id: 'delivery', name: 'Door-to-Door Delivery', icon: '📦', description: 'Parcel and package delivery' },
  { id: 'freelance', name: 'Student Services', icon: '💼', description: 'Printing, laundry, and more' },
]

// Helper functions
export const getServicesByCategory = (category: string) => {
  return mockServices.filter(s => s.category === category && s.is_active)
}

export const getOrdersByCustomer = (customerId: string) => {
  return mockOrders.filter(o => o.customer_id === customerId)
}

export const getOrdersByRunner = (runnerId: string) => {
  return mockOrders.filter(o => o.runner_id === runnerId)
}

export const getAvailableOrders = () => {
  return mockOrders.filter(o => o.status === 'placed' && !o.runner_id)
}

export const getRunnerReviews = (runnerId: string) => {
  return mockReviews.filter(r => r.runner_id === runnerId)
}

export const calculateRunnerRating = (runnerId: string) => {
  const reviews = getRunnerReviews(runnerId)
  if (reviews.length === 0) return 0
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
}
