import { useAuthStore } from '@/store'
import CustomerDashboard from './dashboards/CustomerDashboard'
import RunnerDashboard from './dashboards/TalentDashboard'
import AdminDashboard from './dashboards/AdminDashboard'

export default function Dashboard() {
  const { user } = useAuthStore()

  if (!user) return null

  switch (user.role) {
    case 'admin':
      return <AdminDashboard />
    case 'runner':
      return <RunnerDashboard />
    default:
      return <CustomerDashboard />
  }
}
