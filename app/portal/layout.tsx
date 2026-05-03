import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { PortalSidebar } from '@/components/portal/portal-sidebar'

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect('/auth/login')
  }

  // Verify user is a customer
  const { data: customer } = await supabase
    .from('customer')
    .select('*')
    .eq('customer_id', user.id)
    .single()

  if (!customer) {
    // Check if employee
    const { data: employee } = await supabase
      .from('employee')
      .select('role')
      .eq('employee_id', user.id)
      .single()

    if (employee) {
      // Redirect to appropriate dashboard
      switch (employee.role) {
        case 'Admin':
          redirect('/admin')
        case 'Clerk':
          redirect('/clerk')
        case 'Technician':
          redirect('/technician')
        case 'Manager':
          redirect('/manager')
        default:
          redirect('/')
      }
    }
    
    redirect('/auth/login')
  }

  return (
    <div className="min-h-screen flex">
      <PortalSidebar customer={customer} />
      <main className="flex-1 lg:ml-64">
        <div className="p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
