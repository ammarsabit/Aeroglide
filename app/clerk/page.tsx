import { createClient } from '@/lib/supabase/server'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { 
  Calendar, 
  Car, 
  Users, 
  Clock, 
  ArrowRight,
  AlertTriangle,
  CheckCircle,
  FileText
} from 'lucide-react'

export default async function ClerkDashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) return null

  // Fetch employee info
  const { data: employee } = await supabase
    .from('employee')
    .select('*, branch:branch(*)')
    .eq('employee_id', user.id)
    .single()

  // Fetch pending reservations
  const { data: pendingReservations } = await supabase
    .from('reservation')
    .select(`
      *,
      customer:customer(first_name, last_name, email),
      car:car(brand, model, plate_number)
    `)
    .eq('reservation_status', 'Pending')
    .order('pickup_date', { ascending: true })
    .limit(10)

  // Fetch active rentals
  const { data: activeRentals } = await supabase
    .from('rental')
    .select(`
      *,
      customer:customer(first_name, last_name),
      rental_items:rental_item(car:car(brand, model, plate_number))
    `)
    .eq('rental_status', 'Active')
    .order('expected_return_date', { ascending: true })

  // Fetch overdue rentals
  const { data: overdueRentals } = await supabase
    .from('rental')
    .select('*')
    .eq('rental_status', 'Overdue')

  // Fetch today's pickups
  const today = new Date().toISOString().split('T')[0]
  const { data: todaysPickups } = await supabase
    .from('reservation')
    .select(`
      *,
      customer:customer(first_name, last_name),
      car:car(brand, model, plate_number)
    `)
    .eq('pickup_date', today)
    .eq('reservation_status', 'Confirmed')

  // Fetch available cars at branch
  const { data: availableCars } = await supabase
    .from('car')
    .select('*')
    .eq('status', 'Available')
    .eq('branch_id', employee?.branch_id || 0)

  const stats = [
    {
      label: 'Pending Reservations',
      value: pendingReservations?.length || 0,
      icon: Calendar,
      color: 'text-aero-amber',
      bgColor: 'bg-aero-amber/10'
    },
    {
      label: 'Active Rentals',
      value: activeRentals?.length || 0,
      icon: Car,
      color: 'text-aero-green',
      bgColor: 'bg-aero-green/10'
    },
    {
      label: 'Overdue Returns',
      value: overdueRentals?.length || 0,
      icon: AlertTriangle,
      color: 'text-aero-red',
      bgColor: 'bg-aero-red/10'
    },
    {
      label: 'Available Cars',
      value: availableCars?.length || 0,
      icon: CheckCircle,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Clerk <span className="text-primary">Dashboard</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          {employee?.branch?.branch_name} - {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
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

      {/* Today's Pickups Alert */}
      {todaysPickups && todaysPickups.length > 0 && (
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">{todaysPickups.length} Pickups Scheduled Today</p>
                  <p className="text-sm text-muted-foreground">Prepare vehicles for customer collection</p>
                </div>
              </div>
              <Button variant="outline" asChild>
                <Link href="/clerk/reservations?filter=today">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Reservations */}
        <Card className="bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Pending Reservations</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/clerk/reservations">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {pendingReservations && pendingReservations.length > 0 ? (
              <div className="space-y-3">
                {pendingReservations.slice(0, 5).map((reservation) => (
                  <div 
                    key={reservation.reservation_id}
                    className="flex items-center gap-4 p-3 rounded-lg bg-muted/50"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">
                        {reservation.customer?.first_name} {reservation.customer?.last_name}
                      </p>
                      <p className="text-sm text-muted-foreground truncate">
                        {reservation.car?.brand} {reservation.car?.model} ({reservation.car?.plate_number})
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">
                        {new Date(reservation.pickup_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </p>
                      <Badge variant="outline" className="bg-aero-amber/10 text-aero-amber border-aero-amber/30">
                        Pending
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No pending reservations
              </div>
            )}
          </CardContent>
        </Card>

        {/* Active Rentals */}
        <Card className="bg-card/50 border-border/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg">Active Rentals</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/clerk/rentals">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            {activeRentals && activeRentals.length > 0 ? (
              <div className="space-y-3">
                {activeRentals.slice(0, 5).map((rental) => {
                  const isOverdue = new Date(rental.expected_return_date) < new Date()
                  return (
                    <div 
                      key={rental.rental_id}
                      className="flex items-center gap-4 p-3 rounded-lg bg-muted/50"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate">
                          {rental.customer?.first_name} {rental.customer?.last_name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Due: {new Date(rental.expected_return_date).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge 
                        variant="outline" 
                        className={isOverdue 
                          ? 'bg-aero-red/10 text-aero-red border-aero-red/30'
                          : 'bg-aero-green/10 text-aero-green border-aero-green/30'
                        }
                      >
                        {isOverdue ? 'Overdue' : 'Active'}
                      </Badge>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                No active rentals
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle className="text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
              <Link href="/clerk/rentals/new">
                <Car className="h-6 w-6" />
                <span>New Rental</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
              <Link href="/clerk/rentals/return">
                <CheckCircle className="h-6 w-6" />
                <span>Process Return</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
              <Link href="/clerk/inspections/new">
                <FileText className="h-6 w-6" />
                <span>New Inspection</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2" asChild>
              <Link href="/clerk/customers">
                <Users className="h-6 w-6" />
                <span>Find Customer</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
