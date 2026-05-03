import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { EmployeeSidebar } from '@/components/dashboard/employee-sidebar'
import { 
  LayoutDashboard, 
  Calendar, 
  Car, 
  Users, 
  FileText,
  ClipboardCheck
} from 'lucide-react'

const navItems = [
  { href: '/clerk', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/clerk/reservations', label: 'Reservations', icon: Calendar },
  { href: '/clerk/rentals', label: 'Rentals', icon: Car },
  { href: '/clerk/customers', label: 'Customers', icon: Users },
  { href: '/clerk/inspections', label: 'Inspections', icon: ClipboardCheck },
  { href: '/clerk/reports', label: 'Reports', icon: FileText },
]

export default async function ClerkLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth/login')
  }

  // Verify user is a clerk
  const { data: employee } = await supabase
    .from('employee')
    .select('*, branch:branch(*)')
    .eq('employee_id', user.id)
    .single()

  if (!employee || employee.role !== 'Clerk') {
    // Redirect to appropriate dashboard or login
    if (employee) {
      switch (employee.role) {
        case 'Admin':
          redirect('/admin')
        case 'Manager':
          redirect('/manager')
        case 'Technician':
          redirect('/technician')
      }
    }
    redirect('/auth/login')
  }

  return (
    <div className="min-h-screen flex">
      <EmployeeSidebar employee={employee} navItems={navItems} basePath="/clerk" />
      <main className="flex-1 lg:ml-64">
        <div className="p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
