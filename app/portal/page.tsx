import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { 
  Calendar, 
  Car, 
  CreditCard, 
  Clock, 
  ArrowRight,
  TrendingUp
} from 'lucide-react'

export default async function PortalDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  // Fetch customer profile
  const { data: customer } = await supabase
    .from('customer')
    .select('*')
    .eq('customer_id', user.id)
    .single()

  // Fetch reservations
  const { data: reservations } = await supabase
    .from('reservation')
    .select(`
      *,
      car:car(*, category:car_category(*))
    `)
    .eq('customer_id', user.id)
    .order('pickup_date', { ascending: true })

  // Fetch rentals
  const { data: rentals } = await supabase
    .from('rental')
    .select(`
      *,
      rental_items:rental_item(*, car:car(*))
    `)
    .eq('customer_id', user.id)
    .order('pickup_date', { ascending: false })

  // Fetch payments
  const { data: payments } = await supabase
    .from('payment')
    .select('*')
    .eq('payment_status', 'Paid')

  const activeReservations = reservations?.filter(r => r.reservation_status !== 'Cancelled') || []
  const pendingReservations = reservations?.filter(r => r.reservation_status === 'Pending') || []
  const activeRentals = rentals?.filter(r => r.rental_status === 'Active') || []
  const completedRentals = rentals?.filter(r => r.rental_status === 'Completed') || []
  const totalSpent = payments?.reduce((sum, p) => sum + (p.amount || 0), 0) || 0

  const stats = [
    {
      label: 'Active Reservations',
      value: activeReservations.length,
      icon: Calendar,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Active Rentals',
      value: activeRentals.length,
      icon: Car,
      color: 'text-aero-green',
      bgColor: 'bg-aero-green/10'
    },
    {
      label: 'Completed Trips',
      value: completedRentals.length,
      icon: TrendingUp,
      color: 'text-aero-amber',
      bgColor: 'bg-aero-amber/10'
    },
    {
      label: 'Total Spent',
      value: `$${totalSpent.toFixed(0)}`,
      icon: CreditCard,
      color: 'text-foreground',
      bgColor: 'bg-muted'
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, <span className="text-primary">{customer?.first_name}</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          {"Here's an overview of your rental activity"}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index} className="bg-card/50 border-border/50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick actions */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold text-lg">Ready for your next adventure?</h3>
              <p className="text-muted-foreground">Browse our fleet and reserve your perfect vehicle.</p>
            </div>
            <Button asChild>
              <Link href="/cars">
                Browse Fleet
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Reservations */}
        <Card className="bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Upcoming Reservations</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/portal/reservations">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {pendingReservations.length > 0 ? (
              <div className="space-y-4">
                {pendingReservations.slice(0, 3).map((reservation) => (
                  <div 
                    key={reservation.reservation_id}
                    className="flex items-center gap-4 p-3 rounded-lg bg-muted/50"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-2xl">
                      {reservation.car?.category?.category_name === 'Electric' ? '⚡' :
                       reservation.car?.category?.category_name === 'Sports' ? '🏎️' :
                       reservation.car?.category?.category_name === 'SUV' ? '🚙' : '🚗'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">
                        {reservation.car?.brand} {reservation.car?.model}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>
                          {new Date(reservation.pickup_date).toLocaleDateString()} - {new Date(reservation.return_date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <Badge 
                      variant="outline"
                      className={
                        reservation.reservation_status === 'Confirmed' 
                          ? 'bg-aero-green/10 text-aero-green border-aero-green/30'
                          : 'bg-aero-amber/10 text-aero-amber border-aero-amber/30'
                      }
                    >
                      {reservation.reservation_status}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="h-12 w-12 mx-auto text-muted-foreground/40 mb-3" />
                <p className="text-muted-foreground">No upcoming reservations</p>
                <Button variant="link" asChild className="mt-2">
                  <Link href="/cars">Book a car</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Rentals */}
        <Card className="bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Recent Rentals</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/portal/rentals">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {rentals && rentals.length > 0 ? (
              <div className="space-y-4">
                {rentals.slice(0, 3).map((rental) => (
                  <div 
                    key={rental.rental_id}
                    className="flex items-center gap-4 p-3 rounded-lg bg-muted/50"
                  >
                    <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
                      <Car className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium">
                        Rental #{rental.rental_id}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{new Date(rental.pickup_date).toLocaleDateString()}</span>
                        {rental.total_cost && (
                          <>
                            <span>·</span>
                            <span>${rental.total_cost}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <Badge 
                      variant="outline"
                      className={
                        rental.rental_status === 'Active' 
                          ? 'bg-aero-green/10 text-aero-green border-aero-green/30'
                          : rental.rental_status === 'Completed'
                          ? 'bg-muted text-muted-foreground'
                          : 'bg-aero-amber/10 text-aero-amber border-aero-amber/30'
                      }
                    >
                      {rental.rental_status}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Car className="h-12 w-12 mx-auto text-muted-foreground/40 mb-3" />
                <p className="text-muted-foreground">No rental history yet</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
