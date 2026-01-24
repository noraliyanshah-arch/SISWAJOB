import { useState } from 'react'
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Clock, 
  User,
  Mail,
  Phone,
  CreditCard,
  FileImage,
  Eye
} from 'lucide-react'
import { mockRunners } from '@/data/mockData'
import toast from 'react-hot-toast'
import type { Profile, VerificationStatus } from '@/types'

export default function AdminVerifications() {
  const [statusFilter, setStatusFilter] = useState<VerificationStatus | 'all'>('all')
  const [selectedRunner, setSelectedRunner] = useState<Profile | null>(null)

  const filteredRunners = mockRunners.filter(r => 
    statusFilter === 'all' || r.verification_status === statusFilter
  )

  const handleVerify = (_runnerId: string) => {
    toast.success('Talent verified successfully!')
    setSelectedRunner(null)
  }

  const handleReject = (_runnerId: string) => {
    toast.success('Talent verification rejected')
    setSelectedRunner(null)
  }

  const getStatusBadge = (status: VerificationStatus) => {
    switch (status) {
      case 'verified':
        return (
          <span className="badge badge-success flex items-center gap-1">
            <CheckCircle className="w-3 h-3" />
            Verified
          </span>
        )
      case 'pending':
        return (
          <span className="badge badge-pending flex items-center gap-1">
            <Clock className="w-3 h-3" />
            Pending
          </span>
        )
      case 'rejected':
        return (
          <span className="badge badge-danger flex items-center gap-1">
            <XCircle className="w-3 h-3" />
            Rejected
          </span>
        )
      default:
        return (
          <span className="badge bg-gray-100 text-gray-600">
            Unverified
          </span>
        )
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Talent Verifications</h1>
        <p className="text-gray-600 mt-1">Review and verify talent applications</p>
      </div>

      {/* Filter */}
      <div className="flex items-center gap-2">
        {(['all', 'pending', 'verified', 'rejected'] as const).map(status => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              statusFilter === status
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Runners List */}
      {filteredRunners.length === 0 ? (
        <div className="text-center py-12 card">
          <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900">No talents found</h3>
          <p className="text-gray-500 mt-1">
            {statusFilter === 'pending' 
              ? 'No pending verification requests' 
              : 'No talents match the selected filter'}
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredRunners.map(runner => (
            <div key={runner.id} className="card">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center">
                  <span className="text-xl font-bold text-primary-600">
                    {runner.full_name.charAt(0)}
                  </span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold text-gray-900">{runner.full_name}</h3>
                    {getStatusBadge(runner.verification_status)}
                  </div>
                  
                  <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-gray-400" />
                      {runner.matric_number}
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-gray-400" />
                      {runner.email}
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-gray-400" />
                      {runner.phone_number}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      Joined {new Date(runner.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setSelectedRunner(runner)}
                    className="btn-secondary flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    Review
                  </button>
                  {runner.verification_status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleVerify(runner.id)}
                        className="btn-success flex items-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Verify
                      </button>
                      <button
                        onClick={() => handleReject(runner.id)}
                        className="btn-danger flex items-center gap-2"
                      >
                        <XCircle className="w-4 h-4" />
                        Reject
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Review Modal */}
      {selectedRunner && (
        <ReviewModal 
          runner={selectedRunner}
          onClose={() => setSelectedRunner(null)}
          onVerify={() => handleVerify(selectedRunner.id)}
          onReject={() => handleReject(selectedRunner.id)}
        />
      )}
    </div>
  )
}

function ReviewModal({ 
  runner, 
  onClose, 
  onVerify, 
  onReject 
}: { 
  runner: Profile
  onClose: () => void
  onVerify: () => void
  onReject: () => void
}) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-3 sm:p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto my-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Review Application</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <XCircle className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Profile Info */}
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
            <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center">
              <User className="w-8 h-8 text-primary-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{runner.full_name}</h3>
              <p className="text-gray-500">{runner.matric_number}</p>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-500">Email</label>
              <div className="font-medium text-gray-900">{runner.email}</div>
            </div>
            <div>
              <label className="text-sm text-gray-500">Phone Number</label>
              <div className="font-medium text-gray-900">{runner.phone_number}</div>
            </div>
            <div>
              <label className="text-sm text-gray-500">Registration Date</label>
              <div className="font-medium text-gray-900">
                {new Date(runner.created_at).toLocaleDateString()}
              </div>
            </div>
            <div>
              <label className="text-sm text-gray-500">Current Status</label>
              <div className="font-medium text-gray-900 capitalize">
                {runner.verification_status}
              </div>
            </div>
          </div>

          {/* Documents */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3">Uploaded Documents</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center">
                <FileImage className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Matric Card (Front)</p>
                <button className="text-primary-600 text-sm font-medium mt-2">
                  View Document
                </button>
              </div>
              <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center">
                <FileImage className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Matric Card (Back)</p>
                <button className="text-primary-600 text-sm font-medium mt-2">
                  View Document
                </button>
              </div>
            </div>
          </div>

          {/* Actions */}
          {runner.verification_status === 'pending' && (
            <div className="flex gap-3 pt-4 border-t">
              <button onClick={onClose} className="btn-secondary flex-1">
                Cancel
              </button>
              <button onClick={onReject} className="btn-danger flex-1">
                Reject Application
              </button>
              <button onClick={onVerify} className="btn-success flex-1">
                Verify Talent
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
