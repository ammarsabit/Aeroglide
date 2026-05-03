'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Car, CarCategory, Branch, Customer } from '@/lib/types/database'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import Link from 'next/link'
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  Shield, 
  Check, 
  Loader2,
  AlertCircle
} from 'lucide-react'

interface ReservationFormProps {
  car: Car & { category?: CarCategory; branch?: Branch }
  customer: Customer
}

export function ReservationForm({ car, customer }: ReservationFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [pickupDate, setPickupDate] = useState('')
  const [returnDate, setReturnDate] = useState('')

  const today = new Date().toISOString().split('T')[0]
  
  const calculateDays = () => {
    if (!pickupDate || !returnDate) return 0
    const pickup = new Date(pickupDate)
    const returnD = new Date(returnDate)
    const diff = returnD.getTime() - pickup.getTime()
    return Math.ceil(diff / (1000 * 60 * 60 * 24))
  }

  const days = calculateDays()
  const subtotal = days * car.daily_rate
  const insurance = days > 0 ? days * 15 : 0
  const total = subtotal + insurance

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (days <= 0) {
      toast.error('Return date must be after pickup date')
      return
    }

    if (days > 30) {
      toast.error('Maximum rental period is 30 days')
      return
    }

    setLoading(true)
    const supabase = createClient()

    const { data, error } = await supabase
      .from('reservation')
      .insert({
        customer_id: customer.customer_id,
        car_id: car.car_id,
        pickup_date: pickupDate,
        return_date: returnDate,
        reservation_status: 'Pending'
      })
      .select()
      .single()

    if (error) {
      toast.error('Failed to create reservation. Please try again.')
      console.error('Reservation error:', error)
      setLoading(false)
      return
    }

    toast.success('Reservation created successfully!')
    router.push('/portal/reservations')
  }

  const getCategoryIcon = (categoryName: string | undefined) => {
    switch (categoryName?.toLowerCase()) {
      case 'electric': return '⚡'
      case 'sports': return '🏎️'
      case 'suv': return '🚙'
      case 'premium': return '✨'
      default: return '🚗'
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
      {/* Back button */}
      <Link 
        href={`/cars/${car.car_id}`}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Car Details
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Form */}
        <div className="lg:col-span-3">
          <Card className="bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle>Reserve Your Vehicle</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Customer info (read-only) */}
                <div className="p-4 rounded-lg bg-muted/50 space-y-2">
                  <p className="text-sm text-muted-foreground">Booking as</p>
                  <p className="font-medium">{customer.first_name} {customer.last_name}</p>
                  <p className="text-sm text-muted-foreground">{customer.email}</p>
                </div>

                <FieldGroup>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Field>
                      <FieldLabel htmlFor="pickupDate">Pickup Date</FieldLabel>
                      <Input
                        id="pickupDate"
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        min={today}
                        required
                        className="bg-input/50"
                      />
                    </Field>
                    
                    <Field>
                      <FieldLabel htmlFor="returnDate">Return Date</FieldLabel>
                      <Input
                        id="returnDate"
                        type="date"
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        min={pickupDate || today}
                        required
                        className="bg-input/50"
                      />
                    </Field>
                  </div>
                </FieldGroup>

                {/* Pickup location */}
                <div className="p-4 rounded-lg border border-border">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Pickup Location</p>
                      <p className="text-sm text-muted-foreground">{car.branch?.branch_name}</p>
                      <p className="text-sm text-muted-foreground">{car.branch?.address}</p>
                    </div>
                  </div>
                </div>

                {/* Insurance note */}
                <div className="p-4 rounded-lg bg-primary/5 border border-primary/20">
                  <div className="flex items-start gap-3">
                    <Shield className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-medium">Basic Insurance Included</p>
                      <p className="text-sm text-muted-foreground">
                        $15/day basic liability coverage. Additional coverage options available at pickup.
                      </p>
                    </div>
                  </div>
                </div>

                {days > 0 && days > 30 && (
                  <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/30">
                    <div className="flex items-center gap-2 text-destructive">
                      <AlertCircle className="h-5 w-5" />
                      <p className="text-sm font-medium">Maximum rental period is 30 days</p>
                    </div>
                  </div>
                )}

                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg"
                  disabled={loading || days <= 0 || days > 30}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating Reservation...
                    </>
                  ) : (
                    <>
                      <Calendar className="mr-2 h-4 w-4" />
                      Confirm Reservation
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  Free cancellation up to 24 hours before pickup
                </p>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Summary */}
        <div className="lg:col-span-2">
          <Card className="sticky top-24 bg-card/80 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">Booking Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Car preview */}
              <div className="flex gap-4">
                <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl">{getCategoryIcon(car.category?.category_name)}</span>
                </div>
                <div>
                  <h3 className="font-semibold">{car.brand} {car.model}</h3>
                  <p className="text-sm text-muted-foreground">{car.manufacturing_year} · {car.color}</p>
                  <Badge variant="outline" className="mt-1">{car.category?.category_name}</Badge>
                </div>
              </div>

              {/* Price breakdown */}
              <div className="space-y-3 pt-4 border-t border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Daily rate</span>
                  <span>${car.daily_rate}/day</span>
                </div>
                
                {days > 0 && (
                  <>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Rental ({days} days)</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Basic insurance</span>
                      <span>${insurance.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-semibold pt-3 border-t border-border">
                      <span>Total</span>
                      <span className="text-primary text-xl">${total.toFixed(2)}</span>
                    </div>
                  </>
                )}

                {days === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    Select dates to see total price
                  </p>
                )}
              </div>

              {/* Features */}
              <div className="space-y-2 pt-4 border-t border-border">
                <p className="text-sm font-medium">Included</p>
                <div className="space-y-1">
                  {['Basic insurance', 'Roadside assistance', 'Free cancellation'].map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-aero-green" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
