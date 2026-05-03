import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { CarDetails } from '@/components/cars/car-details'
import { notFound } from 'next/navigation'

interface CarPageProps {
  params: Promise<{ id: string }>
}

export default async function CarPage({ params }: CarPageProps) {
  const { id } = await params
  const supabase = await createClient()

  // Get current user
  const { data: { user } } = await supabase.auth.getUser()
  
  let userInfo = null
  let isCustomer = false
  
  if (user) {
    const { data: customer } = await supabase
      .from('customer')
      .select('*')
      .eq('customer_id', user.id)
      .single()
    
    if (customer) {
      userInfo = {
        email: user.email!,
        role: 'customer' as const,
        name: `${customer.first_name} ${customer.last_name}`
      }
      isCustomer = true
    } else {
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
      }
    }
  }

  // Fetch car details
  const { data: car } = await supabase
    .from('car')
    .select(`
      *,
      category:car_category(*),
      branch:branch(*)
    `)
    .eq('car_id', parseInt(id))
    .single()

  if (!car) {
    notFound()
  }

  // Fetch reviews for this car's category
  const { data: reviews } = await supabase
    .from('review')
    .select(`
      *,
      customer:customer(first_name, last_name)
    `)
    .order('review_date', { ascending: false })
    .limit(5)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar user={userInfo} />
      <main className="flex-1">
        <CarDetails 
          car={car} 
          reviews={reviews || []} 
          isLoggedIn={!!user}
          isCustomer={isCustomer}
        />
      </main>
      <Footer />
    </div>
  )
}
