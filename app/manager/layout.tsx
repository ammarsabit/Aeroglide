import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { EmployeeSidebar } from '@/components/dashboard/employee-sidebar'
import { 
  LayoutDashboard, 
  Users,
  Car, 
  DollarSign,
  BarChart3,
  Calendar,
  FileText,
  Settings
} from 'lucide-react'

const navItems = [
  { href: '/manager', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/manager/fleet', label: 'Fleet Management', icon: Car },
  { href: '/manager/team', label: 'Team', icon: Users },
  { href: '/manager/reservations', label: 'Reservations', icon: Calendar },
  { href: '/manager/revenue', label: 'Revenue', icon: DollarSign },
  { href: '/manager/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/manager/reports', label: 'Reports', icon: FileText },
  { href: '/manager/settings', label: 'Branch Settings', icon: Settings },
]

export default async function ManagerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth/login')
  }

  const { data: employee } = await supabase
    .from('employee')
    .select('*, branch:branch(*)')
    .eq('employee_id', user.id)
    .single()

  if (!employee || employee.role !== 'Manager') {
    if (employee) {
      switch (employee.role) {
        case 'Admin':
          redirect('/admin')
        case 'Technician':
          redirect('/technician')
        case 'Clerk':
          redirect('/clerk')
      }
    }
    redirect('/auth/login')
  }

  return (
    <div className="min-h-screen flex">
      <EmployeeSidebar employee={employee} navItems={navItems} basePath="/manager" />
      <main className="flex-1 lg:ml-64">
        <div className="p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
