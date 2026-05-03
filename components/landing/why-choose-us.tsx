'use client'

import { Card, CardContent } from '@/components/ui/card'
import { 
  Shield, 
  Clock, 
  CreditCard, 
  MapPin, 
  Headphones, 
  Sparkles 
} from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: 'Fully Insured Fleet',
    description: 'Every vehicle comes with comprehensive insurance coverage for your peace of mind.',
  },
  {
    icon: Clock,
    title: 'Flexible Booking',
    description: 'Book by the hour, day, or week. Free cancellation up to 24 hours before pickup.',
  },
  {
    icon: CreditCard,
    title: 'Transparent Pricing',
    description: 'No hidden fees. What you see is what you pay. All taxes and basic insurance included.',
  },
  {
    icon: MapPin,
    title: 'Convenient Locations',
    description: 'Multiple pickup points across the city including airport and downtown locations.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Round-the-clock customer support via phone, chat, or email whenever you need us.',
  },
  {
    icon: Sparkles,
    title: 'Premium Quality',
    description: 'All vehicles are meticulously maintained and cleaned to aviation-grade standards.',
  },
]

export function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            Why Choose <span className="text-primary">Aeroglide</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            We bring aviation-grade precision and service excellence to every rental experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="bg-card/50 border-border/50 hover:border-primary/30 hover:bg-card/80 transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
