import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle, EmptyDescription, EmptyContent } from '@/components/ui/empty'
import Link from 'next/link'
import { Calendar, MapPin, Clock, ArrowRight } from 'lucide-react'

export default async function ReservationsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  const { data: reservations } = await supabase
    .from('reservation')
    .select(`
      *,
      car:car(*, category:car_category(*), branch:branch(*))
    `)
    .eq('customer_id', user.id)
    .order('pickup_date', { ascending: false })

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-aero-green/10 text-aero-green border-aero-green/30'
      case 'Pending':
        return 'bg-aero-amber/10 text-aero-amber border-aero-amber/30'
      case 'Cancelled':
        return 'bg-destructive/10 text-destructive border-destructive/30'
      default:
        return ''
    }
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
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Reservations</h1>
          <p className="text-muted-foreground mt-1">
            Manage your upcoming and past reservations
          </p>
        </div>
        <Button asChild>
          <Link href="/cars">
            New Reservation
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>

      {reservations && reservations.length > 0 ? (
        <div className="grid gap-4">
          {reservations.map((reservation) => (
            <Card key={reservation.reservation_id} className="bg-card/50 border-border/50">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  {/* Car image placeholder */}
                  <div className="w-full lg:w-32 aspect-video lg:aspect-square rounded-lg bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center flex-shrink-0">
                    <span className="text-4xl">
                      {getCategoryIcon(reservation.car?.category?.category_name)}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="flex-1 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-lg">
                          {reservation.car?.brand} {reservation.car?.model}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {reservation.car?.manufacturing_year} · {reservation.car?.color}
                        </p>
                      </div>
                      <Badge variant="outline" className={getStatusColor(reservation.reservation_status)}>
                        {reservation.reservation_status}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>
                          {new Date(reservation.pickup_date).toLocaleDateString('en-US', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                          {' - '}
                          {new Date(reservation.return_date).toLocaleDateString('en-US', { 
                            weekday: 'short', 
                            month: 'short', 
                            day: 'numeric' 
                          })}
                        </span>
                      </div>
                      {reservation.car?.branch && (
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="h-4 w-4" />
                          <span>{reservation.car.branch.branch_name}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>
                          {Math.ceil((new Date(reservation.return_date).getTime() - new Date(reservation.pickup_date).getTime()) / (1000 * 60 * 60 * 24))} days
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div>
                        <span className="text-2xl font-bold text-primary">
                          ${(reservation.car?.daily_rate || 0) * Math.ceil((new Date(reservation.return_date).getTime() - new Date(reservation.pickup_date).getTime()) / (1000 * 60 * 60 * 24))}
                        </span>
                        <span className="text-muted-foreground text-sm ml-1">total</span>
                      </div>
                      
                      {reservation.reservation_status === 'Pending' && (
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            Cancel
                          </Button>
                          <Button size="sm">
                            Confirm
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="bg-card/50 border-border/50">
          <CardContent className="py-16">
            <Empty>
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Calendar className="h-6 w-6" />
                </EmptyMedia>
                <EmptyTitle>No reservations yet</EmptyTitle>
                <EmptyDescription>Browse our fleet and make your first reservation</EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button asChild>
                  <Link href="/cars">Browse Fleet</Link>
                </Button>
              </EmptyContent>
            </Empty>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
