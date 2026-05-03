'use client'

import { Car, CarCategory, Branch, Review, Customer } from '@/lib/types/database'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { 
  ArrowLeft, 
  Fuel, 
  Gauge, 
  Users, 
  MapPin, 
  Calendar,
  Star,
  Shield,
  Check,
  Zap
} from 'lucide-react'

interface CarDetailsProps {
  car: Car & { category?: CarCategory; branch?: Branch }
  reviews: (Review & { customer?: Pick<Customer, 'first_name' | 'last_name'> })[]
  isLoggedIn: boolean
  isCustomer: boolean
}

export function CarDetails({ car, reviews, isLoggedIn, isCustomer }: CarDetailsProps) {
  const getCategoryIcon = (categoryName: string | undefined) => {
    switch (categoryName?.toLowerCase()) {
      case 'electric': return '⚡'
      case 'sports': return '🏎️'
      case 'suv': return '🚙'
      case 'premium': return '✨'
      default: return '🚗'
    }
  }

  const features = [
    'Bluetooth Audio',
    'Backup Camera',
    'GPS Navigation',
    'USB Charging',
    'Climate Control',
    car.category?.category_name === 'Electric' ? 'Zero Emissions' : 'Fuel Efficient',
    'Cruise Control',
    'Keyless Entry'
  ]

  const avgRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : null

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Back button */}
      <Link 
        href="/cars"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Fleet
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hero image */}
          <Card className="overflow-hidden bg-card/50 border-border/50">
            <div className="relative aspect-video bg-gradient-to-br from-muted to-muted/50">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-9xl opacity-40">
                  {getCategoryIcon(car.category?.category_name)}
                </div>
              </div>
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                {car.category && (
                  <Badge className="bg-background/80 backdrop-blur-sm text-foreground">
                    {car.category.category_name}
                  </Badge>
                )}
                <Badge 
                  variant="secondary" 
                  className="bg-aero-green/20 text-aero-green border-aero-green/30"
                >
                  {car.status}
                </Badge>
              </div>
            </div>
          </Card>

          {/* Details */}
          <Card className="bg-card/50 border-border/50">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl">
                    {car.brand} {car.model}
                  </CardTitle>
                  <p className="text-muted-foreground mt-1">
                    {car.manufacturing_year} · {car.color} · {car.plate_number}
                  </p>
                </div>
                {avgRating && (
                  <div className="flex items-center gap-1 bg-aero-amber/10 px-3 py-1 rounded-full">
                    <Star className="h-4 w-4 fill-aero-amber text-aero-amber" />
                    <span className="font-semibold">{avgRating}</span>
                    <span className="text-sm text-muted-foreground">({reviews.length})</span>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Quick specs */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <Gauge className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Mileage</p>
                    <p className="font-medium">{car.mileage.toLocaleString()} mi</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <Fuel className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Fuel</p>
                    <p className="font-medium">
                      {car.category?.category_name === 'Electric' ? 'Electric' : 'Gasoline'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <Users className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Capacity</p>
                    <p className="font-medium">{car.category?.category_name === 'SUV' ? '7' : '5'} seats</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">{car.branch?.branch_name.replace('Aeroglide ', '')}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="font-semibold mb-2">About this vehicle</h3>
                <p className="text-muted-foreground">
                  {car.category?.description || 
                    `Experience the ${car.brand} ${car.model}, a premium ${car.category?.category_name?.toLowerCase() || ''} vehicle perfect for your next adventure. This ${car.manufacturing_year} model comes fully equipped with modern amenities and is maintained to our aviation-grade standards.`
                  }
                </p>
              </div>

              {/* Features */}
              <div>
                <h3 className="font-semibold mb-3">Features</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-aero-green" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Insurance */}
              <div className="flex items-start gap-3 p-4 rounded-lg bg-primary/5 border border-primary/20">
                <Shield className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold">Insurance Included</h4>
                  <p className="text-sm text-muted-foreground">
                    Basic liability insurance is included. Additional coverage options available at checkout.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Reviews */}
          {reviews.length > 0 && (
            <Card className="bg-card/50 border-border/50">
              <CardHeader>
                <CardTitle>Customer Reviews</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.review_id} className="border-b border-border pb-4 last:border-0 last:pb-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary text-sm font-medium">
                          {review.customer?.first_name?.[0]}{review.customer?.last_name?.[0]}
                        </div>
                        <span className="font-medium">
                          {review.customer?.first_name} {review.customer?.last_name}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-4 w-4 ${i < review.rating ? 'fill-aero-amber text-aero-amber' : 'text-muted'}`} 
                          />
                        ))}
                      </div>
                    </div>
                    {review.comment && (
                      <p className="text-sm text-muted-foreground">{review.comment}</p>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        {/* Booking sidebar */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24 bg-card/80 backdrop-blur-sm border-border/50">
            <CardContent className="pt-6">
              <div className="text-center mb-6">
                <div className="text-4xl font-bold text-primary">
                  ${car.daily_rate}
                </div>
                <div className="text-muted-foreground">per day</div>
              </div>

              {car.status === 'Available' ? (
                <>
                  {isLoggedIn && isCustomer ? (
                    <Button className="w-full mb-3" size="lg" asChild>
                      <Link href={`/cars/${car.car_id}/reserve`}>
                        <Calendar className="h-4 w-4 mr-2" />
                        Reserve Now
                      </Link>
                    </Button>
                  ) : isLoggedIn ? (
                    <div className="text-center text-sm text-muted-foreground mb-4">
                      Employee accounts cannot make reservations.
                    </div>
                  ) : (
                    <>
                      <Button className="w-full mb-3" size="lg" asChild>
                        <Link href={`/auth/login?redirect=/cars/${car.car_id}/reserve`}>
                          <Calendar className="h-4 w-4 mr-2" />
                          Sign In to Reserve
                        </Link>
                      </Button>
                      <p className="text-center text-sm text-muted-foreground">
                        {"Don't have an account?"}{' '}
                        <Link href="/auth/register" className="text-primary hover:underline">
                          Sign up
                        </Link>
                      </p>
                    </>
                  )}
                </>
              ) : (
                <div className="text-center py-4">
                  <Badge variant="secondary" className="bg-aero-amber/20 text-aero-amber border-aero-amber/30">
                    Currently Unavailable
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-2">
                    This vehicle is not available for booking at the moment.
                  </p>
                </div>
              )}

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Zap className="h-4 w-4 text-aero-green" />
                  <span>Instant confirmation</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Shield className="h-4 w-4 text-aero-green" />
                  <span>Free cancellation up to 24h</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4 text-aero-green" />
                  <span>Pick up at {car.branch?.branch_name}</span>
                </div>
              </div>

              {/* Branch info */}
              {car.branch && (
                <div className="mt-6 pt-6 border-t border-border">
                  <h4 className="font-semibold text-sm mb-2">Pickup Location</h4>
                  <p className="text-sm text-muted-foreground">{car.branch.address}</p>
                  {car.branch.phone_number && (
                    <p className="text-sm text-primary mt-1">{car.branch.phone_number}</p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
