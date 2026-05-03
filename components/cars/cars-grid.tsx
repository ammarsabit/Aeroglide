'use client'

import { Car, CarCategory, Branch } from '@/lib/types/database'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Empty } from '@/components/ui/empty'
import Link from 'next/link'
import { Fuel, Gauge, Users, MapPin, Car as CarIcon } from 'lucide-react'

interface CarsGridProps {
  cars: (Car & { category?: CarCategory; branch?: Branch })[]
}

export function CarsGrid({ cars }: CarsGridProps) {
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

  if (cars.length === 0) {
    return (
      <Empty
        icon={CarIcon}
        title="No cars found"
        description="Try adjusting your filters or search criteria"
      />
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground">{cars.length}</span> vehicles
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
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
              {/* Category badge */}
              {car.category && (
                <Badge 
                  variant="outline" 
                  className="absolute top-3 left-3 bg-background/80 backdrop-blur-sm"
                >
                  {car.category.category_name}
                </Badge>
              )}
              {/* Branch badge */}
              {car.branch && (
                <Badge 
                  variant="secondary" 
                  className="absolute top-3 right-3 bg-background/80 backdrop-blur-sm"
                >
                  <MapPin className="h-3 w-3 mr-1" />
                  {car.branch.branch_name.replace('Aeroglide ', '')}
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

              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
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
                  <Link href={`/cars/${car.car_id}/reserve`}>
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
  )
}
