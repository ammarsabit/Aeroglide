import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/landing/hero-section'
import { FeaturedCars } from '@/components/landing/featured-cars'
import { WhyChooseUs } from '@/components/landing/why-choose-us'
import { LocationsPreview } from '@/components/landing/locations-preview'
import { Footer } from '@/components/footer'

export default async function HomePage() {
  const supabase = await createClient()
  
  // Get current user
  const { data: { user } } = await supabase.auth.getUser()
  
  let userInfo = null
  if (user) {
    // Check if customer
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
    } else {
      // Check if employee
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

  // Fetch featured cars
  const { data: cars } = await supabase
    .from('car')
    .select(`
      *,
      category:car_category(*),
      branch:branch(*)
    `)
    .eq('status', 'Available')
    .limit(6)

  // Fetch branches
  const { data: branches } = await supabase
    .from('branch')
    .select('*')
    .limit(4)

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar user={userInfo} />
      <main className="flex-1">
        <HeroSection />
        <FeaturedCars cars={cars || []} />
        <WhyChooseUs />
        <LocationsPreview branches={branches || []} />
      </main>
      <Footer />
    </div>
  )
}
