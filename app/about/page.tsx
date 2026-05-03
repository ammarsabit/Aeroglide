import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Plane, 
  Shield, 
  Clock, 
  Award,
  Users,
  Car,
  MapPin,
  Star,
  ChevronRight
} from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'About Us',
  description: 'Learn about Aeroglide - where aviation-inspired precision meets premium car rental service.',
}

export default function AboutPage() {
  const stats = [
    { label: 'Years of Excellence', value: '15+' },
    { label: 'Happy Customers', value: '50K+' },
    { label: 'Premium Vehicles', value: '200+' },
    { label: 'Locations', value: '4' },
  ]

  const values = [
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Every vehicle undergoes rigorous 50-point inspections before each rental.',
    },
    {
      icon: Clock,
      title: 'Punctuality',
      description: 'Aviation-inspired timing ensures your vehicle is ready when you are.',
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards in vehicle quality and customer service.',
    },
    {
      icon: Users,
      title: 'Customer Focus',
      description: 'Your journey is our priority, from booking to return.',
    },
  ]

  const team = [
    { role: 'CEO', name: 'Marcus Chen', years: '15 years aviation background' },
    { role: 'COO', name: 'Sarah Williams', years: 'Former airline operations director' },
    { role: 'Fleet Director', name: 'James Rivera', years: 'Automotive industry veteran' },
    { role: 'CX Director', name: 'Emily Thompson', years: 'Hospitality expert' },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      <main className="flex-1 pt-24">
        {/* Hero Section */}
        <section className="py-16 px-4 border-b border-border/50">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge variant="outline" className="mb-4 border-accent/30 text-accent">
                  <Plane className="h-3 w-3 mr-1" />
                  Aviation-Inspired Excellence
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
                  Where Precision Meets <span className="text-accent">Premium</span> Service
                </h1>
                <p className="text-lg text-muted-foreground mb-6 text-pretty">
                  Founded by aviation professionals, Aeroglide brings the precision, safety standards, 
                  and exceptional service of the airline industry to car rentals. We believe every 
                  journey deserves first-class treatment.
                </p>
                <div className="flex gap-4">
                  <Button className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                    <Link href="/cars">
                      Explore Our Fleet
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/locations">Find a Location</Link>
                  </Button>
                </div>
              </div>
              
              {/* Visual Element */}
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-accent/10 via-muted/50 to-primary/10 border border-border/50 flex items-center justify-center">
                  <div className="text-center">
                    <Plane className="h-24 w-24 text-accent/30 mx-auto mb-4" />
                    <p className="text-sm text-muted-foreground">Since 2011</p>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-card border border-border rounded-lg p-4 shadow-lg">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-accent fill-accent" />
                    <span className="font-bold">4.9</span>
                    <span className="text-sm text-muted-foreground">Customer Rating</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4 bg-muted/30">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-4xl md:text-5xl font-bold text-accent mb-2">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-16 px-4 border-b border-border/50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-6 text-center">Our Story</h2>
            <div className="prose prose-invert mx-auto text-muted-foreground space-y-4">
              <p>
                Aeroglide was born in 2011 when a group of aviation professionals noticed a gap 
                in the car rental industry. Having spent decades ensuring passengers received 
                world-class service at 35,000 feet, they were frustrated by the inconsistent, 
                often subpar experiences on the ground.
              </p>
              <p>
                We set out to create something different: a car rental service that applies the 
                same meticulous attention to detail, safety protocols, and customer-first mentality 
                that defines the best airlines in the world.
              </p>
              <p>
                Today, Aeroglide operates four locations across New York City, serving over 50,000 
                satisfied customers annually. Our fleet of premium vehicles is maintained to the 
                highest standards, and our team is trained to deliver the exceptional service our 
                customers have come to expect.
              </p>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="py-16 px-4 border-b border-border/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-4 text-center">Our Values</h2>
            <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              Aviation-inspired principles that guide everything we do
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <Card key={value.title} className="bg-card/50 border-border/50 hover:border-accent/30 transition-colors">
                  <CardContent className="pt-6">
                    <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                      <value.icon className="h-6 w-6 text-accent" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership Team */}
        <section className="py-16 px-4 border-b border-border/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-4 text-center">Leadership Team</h2>
            <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
              Industry veterans bringing aviation excellence to ground transportation
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member) => (
                <Card key={member.name} className="bg-card/50 border-border/50 text-center">
                  <CardContent className="pt-6">
                    <div className="h-20 w-20 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 mx-auto mb-4 flex items-center justify-center border border-border">
                      <span className="text-2xl font-bold text-accent">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <p className="text-xs text-accent uppercase tracking-wider mb-1">{member.role}</p>
                    <h3 className="text-lg font-semibold text-foreground mb-1">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.years}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Experience the Aeroglide Difference?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who have discovered what premium car rental truly means.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90" size="lg" asChild>
                <Link href="/cars">
                  <Car className="h-4 w-4 mr-2" />
                  Browse Our Fleet
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/locations">
                  <MapPin className="h-4 w-4 mr-2" />
                  Find a Location
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
