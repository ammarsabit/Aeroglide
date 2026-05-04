import { createClient } from '@/lib/supabase/server'
import { NavbarClient } from './navbar-client'

export async function Navbar() {
  const supabase = await createClient()
  
  // Get current user
  const { data: { user } } = await supabase.auth.getUser()
  
  let userInfo = null
  if (user) {
    // Check if employee first (higher privilege)
    const { data: employee } = await supabase
      .from('employee')
      .select('*')
      .eq('employee_id', user.id)
      .single()
    
    if (employee) {
      userInfo = {
        email: user.email!,
        role: employee.role,
        name: `${employee.first_name} ${employee.last_name}`
      }
    } else {
      // Check if customer
      const { data: customer } = await supabase
        .from('customer')
        .select('*')
        .eq('customer_id', user.id)
        .single()
      
      if (customer) {
        userInfo = {
          email: user.email!,
          role: 'customer',
          name: `${customer.first_name} ${customer.last_name}`
        }
      }
    }
  }

  return <NavbarClient user={userInfo} />
}
