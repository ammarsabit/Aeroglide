import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ReservationForm } from '@/components/cars/reservation-form'

interface ReservePageProps {
  params: Promise<{ id: string }>
}

export default async function ReservePage({ params }: ReservePageProps) {
  const { id } = await params
  const supabase = await createClient()

  // Check authentication
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) {
    redirect(`/auth/login?redirect=/cars/${id}/reserve`)
  }

  // Verify user is a customer
  const { data: customer } = await supabase
    .from('customer')
    .select('*')
    .eq('customer_id', user.id)
    .single()

  if (!customer) {
    redirect('/portal')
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
    .eq('status', 'Available')
    .single()

  if (!car) {
    notFound()
  }

  const userInfo = {
    email: user.email!,
    role: 'customer' as const,
    name: `${customer.first_name} ${customer.last_name}`
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar user={userInfo} />
      <main className="flex-1">
        <ReservationForm car={car} customer={customer} />
      </main>
      <Footer />
    </div>
  )
}
