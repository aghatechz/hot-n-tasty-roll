import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/auth'
import AdminDashboard from '@/components/AdminDashboard'

export const dynamic = 'force-dynamic'

export default function AdminPage() {
  const session = getAdminSession()
  if (!session) {
    redirect('/admin/login')
  }
  return <AdminDashboard username={session.sub} />
}

