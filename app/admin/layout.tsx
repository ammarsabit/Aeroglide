import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { EmployeeSidebar } from '@/components/dashboard/employee-sidebar'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth/login')
  }
  
  // Check if user is an admin
  const { data: employee } = await supabase
    .from('employee')
    .select('*')
    .eq('employee_id', user.id)
    .single()
  
  if (!employee || employee.role !== 'Admin') {
    redirect('/auth/login')
  }

  const adminNavItems = [
    { href: '/admin', label: 'Dashboard', icon: 'LayoutDashboard' },
    { href: '/admin/users', label: 'User Management', icon: 'Users' },
    { href: '/admin/employees', label: 'Employee Management', icon: 'UserCog' },
    { href: '/admin/fleet', label: 'Fleet Management', icon: 'Car' },
    { href: '/admin/branches', label: 'Branches', icon: 'Building2' },
    { href: '/admin/rentals', label: 'All Rentals', icon: 'FileText' },
    { href: '/admin/payments', label: 'Payments', icon: 'CreditCard' },
    { href: '/admin/reports', label: 'Reports & Analytics', icon: 'BarChart3' },
    { href: '/admin/logs', label: 'Activity Logs', icon: 'ScrollText' },
    { href: '/admin/settings', label: 'System Settings', icon: 'Settings' },
  ]

  return (
    <div className="flex min-h-screen bg-background">
      <EmployeeSidebar 
        employee={employee} 
        navItems={adminNavItems}
        role="Admin"
      />
      <main className="flex-1 ml-64 p-8">
        {children}
      </main>
    </div>
  )
}
