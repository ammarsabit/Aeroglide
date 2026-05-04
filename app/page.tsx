import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/navbar'
import { HeroSection } from '@/components/landing/hero-section'
import { FeaturedCars } from '@/components/landing/featured-cars'
import { WhyChooseUs } from '@/components/landing/why-choose-us'
import { LocationsPreview } from '@/components/landing/locations-preview'
import { Footer } from '@/components/footer'

export default async function HomePage() {
  const supabase = await createClient()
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
      <Navbar />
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
