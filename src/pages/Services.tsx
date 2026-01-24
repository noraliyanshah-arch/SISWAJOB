import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Package, 
  ToggleLeft, 
  ToggleRight,
  ArrowLeft,
  MapPin,
  FileText,
  DollarSign
} from 'lucide-react'
import { useAuthStore } from '@/store'
import { mockServices, serviceCategories } from '@/data/mockData'
import toast from 'react-hot-toast'
import type { Service, ServiceCategory } from '@/types'

export default function Services() {
  const { serviceId } = useParams()
  const { user } = useAuthStore()

  // If serviceId is provided, show order form
  if (serviceId) {
    const service = mockServices.find(s => s.id === serviceId)
    if (service) {
      return <CreateOrder service={service} />
    }
  }

  // Show runner's services management or service listing for customers
  if (user?.role === 'runner') {
    return <RunnerServices />
  }

  return <ServiceListing />
}

function RunnerServices() {
  const { user } = useAuthStore()
  const [showForm, setShowForm] = useState(false)
  const [editingService, setEditingService] = useState<Service | null>(null)

  // Filter services by current runner
  const myServices = mockServices.filter(s => s.runner_id === user?.id || s.runner_id === 'runner-1')

  const handleToggleActive = (_serviceId: string) => {
    toast.success('Service status updated')
  }

  const handleDelete = (_serviceId: string) => {
    if (confirm('Are you sure you want to delete this service?')) {
      toast.success('Service deleted')
    }
  }

  if (showForm || editingService) {
    return (
      <ServiceForm 
        service={editingService} 
        onClose={() => {
          setShowForm(false)
          setEditingService(null)
        }}
      />
    )
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">My Services</h1>
          <p className="text-gray-600 mt-1 text-sm sm:text-base">Manage your service listings</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center justify-center gap-2 w-full sm:w-auto">
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-sm sm:text-base">Add Service</span>
        </button>
      </div>

      {myServices.length === 0 ? (
        <div className="text-center py-12 card">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No services yet</h3>
          <p className="text-gray-500 mt-1">Create your first service to start earning!</p>
          <button onClick={() => setShowForm(true)} className="btn-primary mt-4">
            Create Service
          </button>
        </div>
      ) : (
        <div className="grid gap-4">
          {myServices.map(service => (
            <div key={service.id} className="card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-2xl">
                  {service.category === 'pickup' ? '🛒' : service.category === 'delivery' ? '📦' : '💼'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-gray-900">{service.title}</h3>
                    <span className={`badge ${service.is_active ? 'badge-success' : 'badge-danger'}`}>
                      {service.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{service.description}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <span className="text-sm text-gray-500">
                      Category: <span className="capitalize">{service.category}</span>
                    </span>
                    <span className="text-lg font-semibold text-primary-600">
                      RM {service.price.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleActive(service.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    title={service.is_active ? 'Deactivate' : 'Activate'}
                  >
                    {service.is_active ? (
                      <ToggleRight className="w-6 h-6 text-green-500" />
                    ) : (
                      <ToggleLeft className="w-6 h-6 text-gray-400" />
                    )}
                  </button>
                  <button
                    onClick={() => setEditingService(service)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="w-5 h-5 text-gray-500" />
                  </button>
                  <button
                    onClick={() => handleDelete(service.id)}
                    className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-5 h-5 text-red-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function ServiceForm({ service, onClose }: { service: Service | null, onClose: () => void }) {
  const [formData, setFormData] = useState({
    title: service?.title || '',
    description: service?.description || '',
    category: service?.category || 'pickup',
    price: service?.price?.toString() || '',
    is_active: service?.is_active ?? true,
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      toast.success(service ? 'Service updated!' : 'Service created!')
      setIsLoading(false)
      onClose()
    }, 500)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          {service ? 'Edit Service' : 'Create Service'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Service Title
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            className="input-field"
            placeholder="e.g., Cafe Food Pickup"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
            className="input-field min-h-[100px]"
            placeholder="Describe your service..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <div className="grid grid-cols-3 gap-3">
            {serviceCategories.map(cat => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFormData(prev => ({ ...prev, category: cat.id as ServiceCategory }))}
                className={`p-4 rounded-xl border-2 text-center transition-all ${
                  formData.category === cat.id
                    ? 'border-primary-600 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl mb-1">{cat.icon}</div>
                <div className="text-sm font-medium">{cat.name.split(' ')[0]}</div>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Price (RM)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">RM</span>
            <input
              type="number"
              step="0.50"
              min="0"
              value={formData.price}
              onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
              className="input-field pl-12"
              placeholder="0.00"
              required
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="is_active"
            checked={formData.is_active}
            onChange={(e) => setFormData(prev => ({ ...prev, is_active: e.target.checked }))}
            className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
          />
          <label htmlFor="is_active" className="text-sm text-gray-700">
            Make this service active and visible to customers
          </label>
        </div>

        <div className="flex gap-3 pt-4">
          <button type="button" onClick={onClose} className="btn-secondary flex-1">
            Cancel
          </button>
          <button type="submit" disabled={isLoading} className="btn-primary flex-1">
            {isLoading ? 'Saving...' : service ? 'Update Service' : 'Create Service'}
          </button>
        </div>
      </form>
    </div>
  )
}

function ServiceListing() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mockServices.filter(s => s.is_active).map(service => (
          <Link
            key={service.id}
            to={`/services/${service.id}/order`}
            className="card hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-2xl">
                {service.category === 'pickup' ? '🛒' : service.category === 'delivery' ? '📦' : '💼'}
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{service.title}</h3>
                <p className="text-sm text-gray-500 mt-1 line-clamp-2">{service.description}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm text-gray-500">by Talent: {service.runner?.full_name}</span>
                  <span className="font-semibold text-primary-600">RM {service.price.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

function CreateOrder({ service }: { service: Service }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    pickupLocation: '',
    deliveryLocation: '',
    notes: '',
  })
  const [isLoading, setIsLoading] = useState(false)

  const platformFee = 0.50
  const totalAmount = service.price + platformFee

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate order creation
    setTimeout(() => {
      toast.success('Order placed successfully!')
      navigate('/orders')
    }, 1000)
  }

  return (
    <div className="space-y-4 sm:space-y-6 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 sm:gap-4">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-lg shrink-0">
          <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
        <h1 className="text-lg sm:text-2xl font-bold text-gray-900">Place Order</h1>
      </div>

      {/* Service Info */}
      <div className="card">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center text-3xl">
            {service.category === 'pickup' ? '🛒' : service.category === 'delivery' ? '📦' : '💼'}
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-900">{service.title}</h2>
            <p className="text-gray-500 mt-1">{service.description}</p>
            <div className="mt-2 flex items-center gap-2 text-sm text-gray-600">
              <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs">
                {service.runner?.full_name?.charAt(0)}
              </div>
              <span>{service.runner?.full_name}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Order Form */}
      <form onSubmit={handleSubmit} className="card space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="w-4 h-4 inline mr-1" />
            Pickup Location
          </label>
          <input
            type="text"
            value={formData.pickupLocation}
            onChange={(e) => setFormData(prev => ({ ...prev, pickupLocation: e.target.value }))}
            className="input-field"
            placeholder="e.g., Cafe FKAAB"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <MapPin className="w-4 h-4 inline mr-1 text-primary-600" />
            Delivery Location
          </label>
          <input
            type="text"
            value={formData.deliveryLocation}
            onChange={(e) => setFormData(prev => ({ ...prev, deliveryLocation: e.target.value }))}
            className="input-field"
            placeholder="e.g., KK KTDI Block A Room 205"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            <FileText className="w-4 h-4 inline mr-1" />
            Order Notes
          </label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
            className="input-field min-h-[100px]"
            placeholder="Describe what you need (e.g., food items, parcel description)..."
          />
        </div>

        {/* Price Summary */}
        <div className="bg-gray-50 rounded-xl p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Service Fee</span>
            <span>RM {service.price.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Platform Fee</span>
            <span>RM {platformFee.toFixed(2)}</span>
          </div>
          <div className="border-t border-gray-200 pt-2 flex justify-between font-semibold">
            <span>Total</span>
            <span className="text-primary-600">RM {totalAmount.toFixed(2)}</span>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800">
          <strong>Payment Protection:</strong> Your payment will be held securely until the order is completed. You can report any issues within the app.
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
              <DollarSign className="w-5 h-5" />
              Place Order - RM {totalAmount.toFixed(2)}
            </>
          )}
        </button>
      </form>
    </div>
  )
}
