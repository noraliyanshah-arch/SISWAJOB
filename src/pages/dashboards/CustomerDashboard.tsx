import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Star, ChevronRight, Clock, CheckCircle, Truck, Sparkles, ArrowRight, Scissors, GraduationCap, Wrench, Palette } from 'lucide-react'
import { useAuthStore } from '@/store'
import { mockServices, serviceCategories, getOrdersByCustomer, calculateRunnerRating } from '@/data/mockData'
import type { Service } from '@/types'

// Helper function to get dummy image URL based on service category
const getDummyImageUrl = (category: string, index: number) => {
  const imageMap: Record<string, string[]> = {
    pickup: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=300&fit=crop',
    ],
    delivery: [
      'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    ],
    freelance: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=300&fit=crop',
    ],
  }
  const images = imageMap[category] || imageMap.freelance
  return images[index % images.length]
}

export default function CustomerDashboard() {
  const { user } = useAuthStore()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const recentOrders = getOrdersByCustomer(user?.id || '').slice(0, 3)

  const filteredServices = mockServices.filter(service => {
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || service.category === selectedCategory
    return matchesSearch && matchesCategory && service.is_active
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'on_the_way':
      case 'picked_up':
        return <Truck className="w-4 h-4 text-blue-500" />
      default:
        return <Clock className="w-4 h-4 text-yellow-500" />
    }
  }

  const getStatusText = (status: string) => {
    return status.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())
  }

  // Featured categories for hero section
  const featuredCategories = [
    { id: 'pickup', name: 'Haircutting', icon: Scissors, color: 'bg-purple-600' },
    { id: 'freelance', name: 'Tutoring', icon: GraduationCap, color: 'bg-purple-600/50' },
    { id: 'freelance', name: 'IT Repair', icon: Wrench, color: 'bg-purple-600' },
    { id: 'freelance', name: 'Design', icon: Palette, color: 'bg-purple-600/50' },
  ]

  return (
    <div className="space-y-6 sm:space-y-8 lg:space-y-10">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-purple-700 via-purple-600 to-purple-500 rounded-2xl sm:rounded-3xl overflow-hidden p-6 sm:p-8 lg:p-12 text-white">
        <div className="relative z-10">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4">
            Find student <span className="text-purple-200">talents</span> for anything.
          </h1>
          <p className="text-purple-100 text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 max-w-2xl">
            From room haircuts to engineering tutoring—UTHM students have the skills you need.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6 sm:mb-8">
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 bg-purple-400 hover:bg-purple-300 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <Sparkles className="w-5 h-5" />
              Browse Gigs
            </Link>
            <button className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 border border-white/20">
              How it works
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Featured Categories */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-2xl">
            {featuredCategories.map((category, index) => (
              <div
                key={index}
                className={`${category.color} backdrop-blur-sm rounded-xl p-4 sm:p-5 flex flex-col items-center justify-center text-center transition-transform hover:scale-105 cursor-pointer`}
              >
                <category.icon className="w-6 h-6 sm:w-8 sm:h-8 mb-2 text-white" />
                <span className="text-white text-xs sm:text-sm font-medium">{category.name}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-300/20 rounded-full blur-3xl"></div>
      </div>

      {/* Search Section */}
      <div className="max-w-4xl mx-auto">
        <div className="relative">
          <Search className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="What talent are you looking for? (e.g. Haircut, MATLAB)"
            className="w-full pl-12 sm:pl-16 pr-4 sm:pr-6 py-4 sm:py-5 rounded-xl sm:rounded-2xl text-base sm:text-lg text-gray-900 placeholder-gray-500 bg-white border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent shadow-sm transition-all"
          />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mt-4 sm:mt-6 justify-center">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm sm:text-base font-medium transition-all ${
              selectedCategory === null
                ? 'bg-primary-600 text-white shadow-md'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            All
          </button>
          {serviceCategories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(
                selectedCategory === category.id ? null : category.id
              )}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm sm:text-base font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category.name.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      {recentOrders.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">Recent Orders</h2>
            <Link to="/orders" className="text-sm sm:text-base text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentOrders.map(order => (
              <Link
                key={order.id}
                to={`/orders/${order.id}`}
                className="card hover:shadow-lg transition-all duration-200 hover:-translate-y-1"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-primary-100 rounded-xl flex items-center justify-center text-2xl shrink-0">
                    {order.service?.category === 'pickup' ? '🛒' : order.service?.category === 'delivery' ? '📦' : '💼'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 truncate text-sm sm:text-base">
                      {order.service?.title || 'Service Order'}
                    </div>
                    <div className="text-xs sm:text-sm text-gray-500 truncate mt-1">{order.delivery_location}</div>
                    <div className="flex items-center gap-2 mt-2">
                      {getStatusIcon(order.status)}
                      <span className="text-xs sm:text-sm text-gray-600">{getStatusText(order.status)}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-base sm:text-lg font-bold text-primary-600">RM {order.total_amount.toFixed(2)}</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Available Services */}
      <section>
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            {selectedCategory 
              ? serviceCategories.find(c => c.id === selectedCategory)?.name 
              : 'Available Services'}
          </h2>
          {filteredServices.length > 0 && (
            <span className="text-sm sm:text-base text-gray-500">
              {filteredServices.length} {filteredServices.length === 1 ? 'service' : 'services'} available
            </span>
          )}
        </div>
        {filteredServices.length === 0 ? (
          <div className="text-center py-12 sm:py-16 card">
            <div className="text-5xl sm:text-6xl mb-4">🔍</div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">No services found</h3>
            <p className="text-gray-500 text-sm sm:text-base">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const rating = calculateRunnerRating(service.runner_id)
  const imageUrl = getDummyImageUrl(service.category, index)
  const isPopular = index === 0 // Mark first service as popular

  return (
    <Link
      to={`/services/${service.id}/order`}
      className="group card hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden p-0"
    >
      {/* Service Image */}
      <div className="relative h-40 sm:h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={service.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onError={(e) => {
            // Fallback to a solid color if image fails to load
            const target = e.target as HTMLImageElement
            target.style.display = 'none'
            target.parentElement!.style.backgroundColor = '#e0e7ff'
          }}
        />
        {isPopular && (
          <div className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
            Popular
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
      </div>

      {/* Service Info */}
      <div className="p-4 sm:p-5">
        <h3 className="font-semibold text-gray-900 text-base sm:text-lg mb-2 line-clamp-1 group-hover:text-primary-600 transition-colors">
          {service.title}
        </h3>
        <p className="text-sm sm:text-base text-gray-600 line-clamp-2 mb-4 min-h-[3rem]">
          {service.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary-100 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium text-primary-700">
              {service.runner?.full_name?.charAt(0) || 'U'}
            </div>
            <div>
              <div className="text-xs sm:text-sm font-medium text-gray-900">
                {service.runner?.full_name || 'Unknown'}
              </div>
              {rating > 0 && (
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-xs text-gray-600">{rating.toFixed(1)}</span>
                </div>
              )}
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg sm:text-xl font-bold text-primary-600">
              RM {service.price.toFixed(2)}
            </div>
            <div className="text-xs text-gray-500">per order</div>
          </div>
        </div>
      </div>
    </Link>
  )
}
