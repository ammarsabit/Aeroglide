import { createClient } from '@/lib/supabase/server'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MapPin, Phone, Clock, Car, ChevronRight } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Locations',
  description: 'Find an Aeroglide branch near you. Premium car rentals across New York City.',
}

async function getBranches() {
  const supabase = await createClient()
  
  const { data: branches } = await supabase
    .from('branch')
    .select('*')
    .order('branch_id')

  // Get car counts per branch
  const branchesWithCounts = await Promise.all(
    (branches || []).map(async (branch) => {
      const { count } = await supabase
        .from('car')
        .select('*', { count: 'exact', head: true })
        .eq('branch_id', branch.branch_id)
        .eq('status', 'Available')
      
      return { ...branch, availableCars: count || 0 }
    })
  )

  return branchesWithCounts
}

export default async function LocationsPage() {
  const branches = await getBranches()

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 pt-24">
        {/* Hero Section */}
        <section className="py-16 px-4 border-b border-border/50">
          <div className="max-w-7xl mx-auto text-center">
            <Badge variant="outline" className="mb-4 border-accent/30 text-accent">
              <MapPin className="h-3 w-3 mr-1" />
              4 Locations
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Find Your Nearest <span className="text-accent">Aeroglide</span> Branch
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Conveniently located across New York City, our branches offer premium vehicles 
              and exceptional service whenever you need them.
            </p>
          </div>
        </section>

        {/* Branches Grid */}
        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid gap-6 md:grid-cols-2">
              {branches.map((branch, index) => (
                <Card 
                  key={branch.branch_id} 
                  className="bg-card/50 border-border/50 hover:border-accent/30 transition-all duration-300 overflow-hidden group"
                >
                  <CardContent className="p-0">
                    {/* Map placeholder - gradient background */}
                    <div className="h-48 bg-gradient-to-br from-muted/50 to-muted/30 relative overflow-hidden">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <MapPin className="h-16 w-16 text-accent/20" />
                      </div>
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-background/80 text-foreground border border-border/50">
                          Branch #{index + 1}
                        </Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-accent text-accent-foreground">
                          <Car className="h-3 w-3 mr-1" />
                          {branch.availableCars} Available
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {branch.branch_name}
                      </h3>
                      
                      <div className="space-y-3 mb-6">
                        <div className="flex items-start gap-3 text-muted-foreground">
                          <MapPin className="h-4 w-4 mt-0.5 text-accent" />
                          <span className="text-sm">{branch.address}</span>
                        </div>
                        <div className="flex items-center gap-3 text-muted-foreground">
                          <Phone className="h-4 w-4 text-accent" />
                          <span className="text-sm">{branch.phone_number}</span>
                        </div>
                        <div className="flex items-center gap-3 text-muted-foreground">
                          <Clock className="h-4 w-4 text-accent" />
                          <span className="text-sm">Open 24/7</span>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button 
                          variant="outline" 
                          className="flex-1 group-hover:border-accent/50 transition-colors"
                          asChild
                        >
                          <Link href={`/cars?branch=${branch.branch_id}`}>
                            View Fleet
                            <ChevronRight className="h-4 w-4 ml-1" />
                          </Link>
                        </Button>
                        <Button 
                          variant="outline"
                          className="group-hover:border-accent/50 transition-colors"
                        >
                          Get Directions
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 px-4 border-t border-border/50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Need Help Choosing a Location?
            </h2>
            <p className="text-muted-foreground mb-6">
              Our team is available 24/7 to help you find the perfect pickup spot for your journey.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                <Phone className="h-4 w-4 mr-2" />
                Call Us Now
              </Button>
              <Button variant="outline">
                Start Live Chat
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
