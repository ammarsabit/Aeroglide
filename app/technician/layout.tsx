import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { EmployeeSidebar } from '@/components/dashboard/employee-sidebar'
import { 
  LayoutDashboard, 
  Wrench,
  Car, 
  AlertTriangle,
  ClipboardList,
  CheckCircle
} from 'lucide-react'

const navItems = [
  { href: '/technician', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/technician/maintenance', label: 'Maintenance', icon: Wrench },
  { href: '/technician/vehicles', label: 'Vehicles', icon: Car },
  { href: '/technician/damage-reports', label: 'Damage Reports', icon: AlertTriangle },
  { href: '/technician/inspections', label: 'Inspections', icon: ClipboardList },
  { href: '/technician/completed', label: 'Completed Jobs', icon: CheckCircle },
]

export default async function TechnicianLayout({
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

  if (!employee || employee.role !== 'Technician') {
    if (employee) {
      switch (employee.role) {
        case 'Admin':
          redirect('/admin')
        case 'Manager':
          redirect('/manager')
        case 'Clerk':
          redirect('/clerk')
      }
    }
    redirect('/auth/login')
  }

  return (
    <div className="min-h-screen flex">
      <EmployeeSidebar employee={employee} navItems={navItems} basePath="/technician" />
      <main className="flex-1 lg:ml-64">
        <div className="p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
