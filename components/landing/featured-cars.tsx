'use client'

import { Car, CarCategory } from '@/lib/types/database'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { ArrowRight, Fuel, Gauge, Users } from 'lucide-react'

interface FeaturedCarsProps {
  cars: (Car & { category?: CarCategory })[]
}

export function FeaturedCars({ cars }: FeaturedCarsProps) {
  const getCategoryIcon = (categoryName: string | undefined) => {
    switch (categoryName?.toLowerCase()) {
      case 'electric':
        return '⚡'
      case 'sports':
        return '🏎️'
      case 'suv':
        return '🚙'
      case 'premium':
        return '✨'
      default:
        return '🚗'
    }
  }

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Featured <span className="text-primary">Vehicles</span>
            </h2>
            <p className="mt-2 text-muted-foreground">
              Handpicked selection from our premium fleet
            </p>
          </div>
          <Button variant="ghost" className="gap-2 self-start sm:self-auto" asChild>
            <Link href="/cars">
              View All Cars
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => (
            <Card 
              key={car.car_id} 
              className="group overflow-hidden bg-card/50 border-border/50 hover:border-primary/30 transition-all duration-300"
            >
              {/* Car Image Placeholder */}
              <div className="relative aspect-[16/10] bg-gradient-to-br from-muted to-muted/50 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl opacity-50 group-hover:scale-110 transition-transform duration-500">
                    {getCategoryIcon(car.category?.category_name)}
                  </div>
                </div>
                {/* Status badge */}
                <Badge 
                  variant="secondary" 
                  className="absolute top-3 right-3 bg-aero-green/20 text-aero-green border-aero-green/30"
                >
                  Available
                </Badge>
                {/* Category badge */}
                {car.category && (
                  <Badge 
                    variant="outline" 
                    className="absolute top-3 left-3 bg-background/80 backdrop-blur-sm"
                  >
                    {car.category.category_name}
                  </Badge>
                )}
              </div>

              <CardContent className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-lg">
                      {car.brand} {car.model}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {car.manufacturing_year} · {car.color}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      ${car.daily_rate}
                    </div>
                    <div className="text-xs text-muted-foreground">/day</div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Gauge className="h-4 w-4" />
                    <span>{car.mileage.toLocaleString()} mi</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Fuel className="h-4 w-4" />
                    <span>{car.category?.category_name === 'Electric' ? 'Electric' : 'Gasoline'}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{car.category?.category_name === 'SUV' ? '7' : '5'} seats</span>
                  </div>
                </div>

                <div className="mt-5 flex gap-2">
                  <Button className="flex-1" asChild>
                    <Link href={`/cars/${car.car_id}`}>
                      Reserve Now
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href={`/cars/${car.car_id}`}>
                      Details
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
